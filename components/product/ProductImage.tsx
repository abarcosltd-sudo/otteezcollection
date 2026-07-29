import type { CSSProperties } from 'react';
import type { Product } from '@/types/product';
import { plateComposition, productMotif, productPalette, type Motif } from '@/lib/imagery';
import { cn } from '@/lib/utils';

// Line-art silhouettes drawn on a 100 x 125 canvas. Stroke-only so they read
// as fashion illustration rather than icons.
const MOTIF_PATHS: Record<Motif, { fill: string; lines: string[] }> = {
  dress: {
    fill: 'M 37 30 L 50 36 L 63 30 L 71 39 L 65 47 L 61 60 L 76 100 L 24 100 L 39 60 L 35 47 L 29 39 Z',
    lines: [
      'M 43 32 L 50 44 L 57 32',
      'M 50 44 L 63 56',
      'M 36 60 L 64 60',
      'M 50 62 L 50 100',
      'M 45 63 L 39 100',
      'M 55 63 L 61 100',
    ],
  },
  kaftan: {
    fill: 'M 36 32 L 50 38 L 64 32 L 80 42 L 74 55 L 69 50 L 69 100 L 31 100 L 31 50 L 26 55 L 20 42 Z',
    lines: [
      'M 44 33 Q 50 44 56 33',
      'M 50 44 L 50 70',
      'M 45 52 L 55 52',
      'M 45 60 L 55 60',
      'M 31 78 L 69 78',
    ],
  },
  shoe: {
    fill: 'M 18 84 Q 18 76 28 75 L 72 70 Q 84 69 84 78 Q 84 86 74 87 L 28 92 Q 18 92 18 84 Z',
    lines: ['M 30 77 Q 46 52 66 71', 'M 38 80 Q 50 62 64 76', 'M 22 86 L 80 80'],
  },
  bag: {
    fill: 'M 27 48 L 73 48 L 79 100 L 21 100 Z',
    lines: [
      'M 40 48 Q 39 28 50 28 Q 61 28 60 48',
      'M 46 48 L 46 58',
      'M 54 48 L 54 58',
      'M 24 74 L 76 74',
    ],
  },
  watch: {
    fill: 'M 32 62 A 18 18 0 1 1 68 62 A 18 18 0 1 1 32 62 Z',
    lines: [
      'M 40 47 L 40 28 Q 40 24 44 24 L 56 24 Q 60 24 60 28 L 60 47',
      'M 40 77 L 40 96 Q 40 100 44 100 L 56 100 Q 60 100 60 96 L 60 77',
      'M 36 62 A 14 14 0 1 1 64 62 A 14 14 0 1 1 36 62 Z',
      'M 50 62 L 50 53',
      'M 50 62 L 57 66',
      'M 68 59 L 72 59 L 72 65 L 68 65',
    ],
  },
};

/**
 * Generated art plate for a product. Fills its parent, so the caller sets the
 * aspect ratio (e.g. `aspect-[4/5]`) and any rounding on the wrapper.
 *
 * Colours are emitted twice: as SVG presentation attributes (light-theme
 * fallback) and, via the `.plate` class in globals.css, as `color-mix()`
 * against the live theme tokens — so plates darken with the page.
 */
export function ProductImage({
  product,
  className,
  motifScale = 1,
  variant = 0,
}: {
  product: Product;
  className?: string;
  /** Shrink the motif on small surfaces like cart thumbnails. */
  motifScale?: number;
  /** Shifts the decorative composition — used for gallery "angles". */
  variant?: number;
}) {
  const palette = productPalette(product);
  const motif = productMotif(product.category);
  const { orbX, orbY, orbR, arcRotation, arcOffset } = plateComposition(palette.seed + variant * 137);
  const { fill, lines } = MOTIF_PATHS[motif];
  // Gradient stops depend only on the product, so variants can share an id.
  const id = `plate-${product.id}`;

  return (
    <div
      className={cn('plate grain relative overflow-hidden bg-sand', className)}
      style={{ '--tone': palette.tone } as CSSProperties}
    >
      <svg
        viewBox="0 0 100 125"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0.6" y2="1">
            <stop data-plate="base" offset="0%" stopColor={palette.base} />
            <stop data-plate="mid" offset="100%" stopColor={palette.mid} />
          </linearGradient>
          <radialGradient id={`${id}-glow`} cx="0.3" cy="0.2" r="0.8">
            <stop data-plate="glow" offset="0%" stopColor="#fffaf2" stopOpacity="0.75" />
            <stop data-plate="glow" offset="100%" stopColor="#fffaf2" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="100" height="125" fill={`url(#${id}-bg)`} />
        <circle data-plate="accent" cx={orbX} cy={orbY} r={orbR} fill={palette.accent} opacity="0.18" />
        <g transform={`rotate(${arcRotation} 50 62)`}>
          <circle
            data-plate="accent-stroke"
            cx="50"
            cy={62 + arcOffset}
            r="42"
            fill="none"
            stroke={palette.accent}
            strokeWidth="0.6"
            opacity="0.4"
          />
        </g>
        <rect width="100" height="125" fill={`url(#${id}-glow)`} />

        <g transform={`translate(50 62) scale(${motifScale}) translate(-50 -62)`}>
          <path data-plate="deep-fill" d={fill} fill={palette.deep} opacity="0.13" />
          <g
            data-plate="deep-stroke"
            fill="none"
            stroke={palette.deep}
            strokeWidth="0.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.5"
          >
            <path d={fill} />
            {lines.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
}

/**
 * Same treatment without a motif — for editorial surfaces (blog headers, the
 * about page, review thumbnails) where a garment outline would be wrong.
 */
export function EditorialImage({
  seed,
  tone = '#c67139',
  className,
}: {
  seed: string;
  tone?: string;
  className?: string;
}) {
  const palette = productPalette({ slug: seed, colors: [{ name: 'tone', hex: tone }], category: 'Women' });
  const { orbX, orbY, orbR, arcRotation, arcOffset } = plateComposition(palette.seed);
  const id = `ed-${seed.replace(/[^a-z0-9]/gi, '')}`;

  return (
    <div
      className={cn('plate grain relative overflow-hidden bg-sand', className)}
      style={{ '--tone': tone } as CSSProperties}
    >
      <svg
        viewBox="0 0 100 125"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0.7" y2="1">
            <stop data-plate="base" offset="0%" stopColor={palette.base} />
            <stop data-plate="mid" offset="100%" stopColor={palette.mid} />
          </linearGradient>
        </defs>
        <rect width="100" height="125" fill={`url(#${id}-bg)`} />
        <circle data-plate="accent" cx={orbX} cy={orbY} r={orbR} fill={palette.accent} opacity="0.22" />
        <circle
          data-plate="deep-fill"
          cx={100 - orbX}
          cy={125 - orbY}
          r={orbR * 0.7}
          fill={palette.deep}
          opacity="0.1"
        />
        <g data-plate="accent-stroke" transform={`rotate(${arcRotation} 50 62)`} opacity="0.45">
          <circle cx="50" cy={62 + arcOffset} r="40" fill="none" stroke={palette.accent} strokeWidth="0.7" />
          <circle cx="50" cy={62 + arcOffset} r="30" fill="none" stroke={palette.accent} strokeWidth="0.5" />
        </g>
      </svg>
    </div>
  );
}
