import Link from 'next/link';
import { ArrowUpRight, Quote, Sparkles, Truck } from 'lucide-react';
import type { Product } from '@/types/product';
import { BLOG_POSTS, COUPON, HERO_STATS } from '@/lib/data';
import { formatNaira } from '@/lib/format';
import { ProductImage, EditorialImage } from '@/components/product/ProductImage';
import { RatingStars } from '@/components/ui/RatingStars';
import { cn } from '@/lib/utils';

/**
 * Mixed-span bento. Row heights are fixed per breakpoint so tiles of
 * different content share a common grid rhythm; below `md` it degrades to a
 * simple two-column stack with the hero tile spanning both.
 */
export function BentoGrid({ hero, secondary }: { hero: Product; secondary: Product }) {
  const post = BLOG_POSTS[0];
  const review = hero.reviews[0];

  return (
    <div className="grid auto-rows-[11rem] grid-cols-2 gap-4 md:auto-rows-[12rem] md:grid-cols-4 lg:auto-rows-[13rem] lg:gap-5">
      {/* Lead product — 2x2 */}
      <Tile
        href={`/product/${hero.slug}`}
        className="col-span-2 row-span-2 overflow-hidden p-0"
        interactive
      >
        <ProductImage
          product={hero}
          motifScale={1.1}
          className="absolute inset-0 h-full w-full transition-transform duration-700 ease-smooth group-hover:scale-105"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-scrim/70 via-scrim/10 to-transparent"
        />
        <div className="relative flex h-full flex-col justify-end p-6 text-invert-fg lg:p-7">
          <span className="eyebrow text-invert-fg/70">Editor&apos;s pick</span>
          <h3 className="mt-2 font-display text-2xl lg:text-3xl">{hero.name}</h3>
          <p className="mt-2 text-lg font-semibold">{formatNaira(hero.price)}</p>
        </div>
        <Corner />
      </Tile>

      {/* Rating stat */}
      <Tile className="col-span-1 flex-col justify-between bg-surface">
        <Sparkles size={20} strokeWidth={1.9} className="text-terracotta-600" />
        <div>
          <p className="font-display text-4xl text-ink-900">{HERO_STATS[1].value}</p>
          <p className="mt-1 text-sm text-ink-500">{HERO_STATS[1].label}</p>
        </div>
      </Tile>

      {/* Coupon */}
      <Tile
        href="/catalogue?category=Bags"
        className="col-span-1 flex-col justify-between bg-terracotta-500 text-invert-fg"
        interactive
      >
        <span className="eyebrow text-invert-fg/70">Save {COUPON.percent}%</span>
        <div>
          <p className="font-display text-2xl leading-tight">{COUPON.code}</p>
          <p className="mt-1 text-sm text-invert-fg/80">{COUPON.note}</p>
        </div>
        <Corner tone="light" />
      </Tile>

      {/* Review quote — 2 wide */}
      <Tile className="col-span-2 flex-col justify-between bg-sage-50">
        <Quote size={22} strokeWidth={1.9} className="text-sage-600" />
        <div>
          <p className="line-clamp-2 text-[0.9375rem] leading-relaxed text-ink-700">
            &ldquo;{review?.text}&rdquo;
          </p>
          <div className="mt-3 flex items-center gap-3">
            <RatingStars rating={review?.rating ?? 5} size="sm" />
            <span className="text-sm text-ink-500">{review?.who}</span>
          </div>
        </div>
      </Tile>

      {/* Second product */}
      <Tile
        href={`/product/${secondary.slug}`}
        className="col-span-1 row-span-2 overflow-hidden p-0 md:row-span-1"
        interactive
      >
        <ProductImage
          product={secondary}
          motifScale={0.95}
          className="absolute inset-0 h-full w-full transition-transform duration-700 ease-smooth group-hover:scale-105"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-scrim/60 to-transparent" />
        <div className="relative flex h-full flex-col justify-end p-5 text-invert-fg">
          <h3 className="font-display text-lg leading-tight">{secondary.name}</h3>
          <p className="mt-1 text-sm font-semibold">{formatNaira(secondary.price)}</p>
        </div>
        <Corner />
      </Tile>

      {/* Delivery */}
      <Tile className="col-span-1 flex-col justify-between bg-surface">
        <Truck size={20} strokeWidth={1.9} className="text-terracotta-600" />
        <div>
          <p className="font-semibold text-ink-900">Free Lagos delivery</p>
          <p className="mt-1 text-sm text-ink-500">On orders over ₦50,000</p>
        </div>
      </Tile>

      {/* Journal — 2 wide */}
      <Tile
        href={`/blog/${post.slug}`}
        className="col-span-2 overflow-hidden p-0"
        interactive
      >
        <EditorialImage
          seed={post.slug}
          tone="#7a8a5e"
          className="absolute inset-0 h-full w-full transition-transform duration-700 ease-smooth group-hover:scale-105"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-scrim/75 to-scrim/20" />
        <div className="relative flex h-full flex-col justify-end p-6 text-invert-fg">
          <span className="eyebrow text-invert-fg/70">{post.tag}</span>
          <h3 className="mt-2 line-clamp-2 font-display text-xl leading-tight lg:text-2xl">
            {post.title}
          </h3>
        </div>
        <Corner />
      </Tile>
    </div>
  );
}

function Tile({
  href,
  className,
  interactive,
  children,
}: {
  href?: string;
  className?: string;
  interactive?: boolean;
  children: React.ReactNode;
}) {
  const classes = cn(
    'group relative flex rounded-panel p-6 shadow-card transition-all duration-300 ease-smooth',
    interactive && 'hover:-translate-y-1 hover:shadow-lift',
    className
  );

  return href ? (
    <Link href={href} className={classes}>
      {children}
    </Link>
  ) : (
    <div className={classes}>{children}</div>
  );
}

/** Hover affordance shared by the linked tiles. */
function Corner({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  return (
    <span
      aria-hidden
      className={cn(
        'absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full opacity-0 transition-all duration-300 ease-smooth group-hover:opacity-100',
        tone === 'light'
          ? 'bg-invert-fg text-terracotta-600'
          : 'border border-invert-fg/25 bg-invert-fg/15 text-invert-fg backdrop-blur-md'
      )}
    >
      <ArrowUpRight size={16} strokeWidth={2.25} />
    </span>
  );
}
