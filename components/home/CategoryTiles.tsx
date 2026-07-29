import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES, CATEGORY_BLURBS, PRODUCTS } from '@/lib/data';
import { ProductImage } from '@/components/product/ProductImage';
import { cn } from '@/lib/utils';

export function CategoryTiles() {
  return (
    // Fixed row heights keep the double-wide lead tile flush with its
    // neighbours instead of each tile resolving its own aspect ratio.
    <div className="grid auto-rows-[13rem] grid-cols-2 gap-4 sm:auto-rows-[16rem] lg:auto-rows-[20rem] lg:grid-cols-3 lg:gap-6">
      {CATEGORIES.map((category, i) => {
        // Borrow a real item from the category so each tile's art plate is
        // tinted by something actually in it.
        const sample = PRODUCTS.find((p) => p.category === category);
        const count = PRODUCTS.filter((p) => p.category === category).length;

        return (
          <Link
            key={category}
            href={`/catalogue?category=${category}`}
            className={cn(
              'group relative overflow-hidden rounded-panel shadow-card transition-shadow duration-300 ease-smooth hover:shadow-lift',
              i === 0 && 'col-span-2'
            )}
          >
            {sample && (
              <ProductImage
                product={sample}
                motifScale={i === 0 ? 1.2 : 0.9}
                className="h-full w-full transition-transform duration-700 ease-smooth group-hover:scale-105"
              />
            )}

            {/* Scrim, not the ink ramp — ink-900 inverts to near-white and
                would wash the tile out in dark mode. */}
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-scrim/70 via-scrim/15 to-transparent"
            />

            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 lg:p-6">
              <div className="text-invert-fg">
                <h3 className="font-display text-xl lg:text-2xl">{category}</h3>
                <p className="mt-1 hidden text-sm text-invert-fg/75 sm:block">
                  {CATEGORY_BLURBS[category]}
                </p>
                <p className="mt-1 text-xs text-invert-fg/65 sm:hidden">{count} items</p>
              </div>
              <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full border border-invert-fg/25 bg-invert-fg/15 text-invert-fg backdrop-blur-md transition-all duration-300 ease-smooth group-hover:bg-invert-fg group-hover:text-invert">
                <ArrowUpRight size={17} strokeWidth={2.25} />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
