// No product photography exists for this catalogue yet. Rather than render
// "image goes here" placeholders, every product gets a generated art plate
// derived from its own colourway — a tonal gradient, organic shapes, and a
// line-art motif for its category. It is deterministic (same product always
// renders the same plate) and swaps out cleanly for real photography later:
// replace <ProductImage> internals with next/image and this module goes away.

import type { Category, Product } from '@/types/product';

export type Motif = 'dress' | 'kaftan' | 'shoe' | 'bag' | 'watch';

const CATEGORY_MOTIF: Record<Category, Motif> = {
  Women: 'dress',
  Men: 'kaftan',
  Footwear: 'shoe',
  Bags: 'bag',
  Watches: 'watch',
};

export interface ProductPalette {
  /** The product's own source colour, handed to CSS as `--tone`. */
  tone: string;
  /** Lightest tone — the top of the background gradient. */
  base: string;
  /** Mid tone — the bottom of the background gradient. */
  mid: string;
  /** Saturated tone for the decorative shapes. */
  accent: string;
  /** Darkest tone — the motif line work. */
  deep: string;
  /** Stable 0–999 seed used to vary the composition per product. */
  seed: number;
}

/**
 * Mix ratios shared between the JS fallback below and the `color-mix()` rules
 * in globals.css, so both paths produce the same plate.
 */
export const PLATE_MIX = {
  base: 0.14,
  mid: 0.34,
  accent: 0.66,
  deep: 0.55,
} as const;

interface Rgb {
  r: number;
  g: number;
  b: number;
}

function hexToRgb(hex: string): Rgb {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  };
}

function rgbToHex({ r, g, b }: Rgb): string {
  const to = (n: number) =>
    Math.max(0, Math.min(255, Math.round(n)))
      .toString(16)
      .padStart(2, '0');
  return `#${to(r)}${to(g)}${to(b)}`;
}

/** Blend two colours; `amount` 0 returns `a`, 1 returns `b`. */
function mix(a: string, b: string, amount: number): string {
  const ca = hexToRgb(a);
  const cb = hexToRgb(b);
  return rgbToHex({
    r: ca.r + (cb.r - ca.r) * amount,
    g: ca.g + (cb.g - ca.g) * amount,
    b: ca.b + (cb.b - ca.b) * amount,
  });
}

const PAPER = '#fffaf2';
const CHAR = '#241f1a';

/** Stable string hash so a product's plate never changes between renders. */
function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function productPalette(product: Pick<Product, 'slug' | 'colors' | 'category'>): ProductPalette {
  // Anchor on the product's own first colourway so the plate always relates
  // to what the customer is actually buying.
  const source = product.colors[0]?.hex ?? '#c67139';

  // These are the light-theme fallbacks, emitted as SVG presentation
  // attributes. Where `color-mix()` is supported, CSS overrides them with
  // theme-aware equivalents so plates darken along with the page.
  return {
    tone: source,
    base: mix(PAPER, source, PLATE_MIX.base),
    mid: mix(PAPER, source, PLATE_MIX.mid),
    accent: mix(PAPER, source, PLATE_MIX.accent),
    deep: mix(CHAR, source, PLATE_MIX.deep),
    seed: hashString(product.slug) % 1000,
  };
}

export function productMotif(category: Category): Motif {
  return CATEGORY_MOTIF[category];
}

/**
 * Decorative shape placement, varied per product so a grid of cards reads as
 * a considered set rather than ten copies of one template.
 */
export function plateComposition(seed: number) {
  return {
    orbX: 26 + (seed % 5) * 12,
    orbY: 18 + ((seed >> 3) % 4) * 10,
    orbR: 30 + ((seed >> 5) % 4) * 6,
    arcRotation: (seed % 8) * 45,
    arcOffset: 12 + ((seed >> 2) % 5) * 7,
  };
}
