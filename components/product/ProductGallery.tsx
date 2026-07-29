'use client';

import { useState } from 'react';
import type { Product } from '@/types/product';
import { ProductImage } from '@/components/product/ProductImage';
import { cn } from '@/lib/utils';

const VIEWS = ['Front', 'Detail', 'Back', 'Styled'];

export function ProductGallery({ product }: { product: Product }) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col-reverse gap-4 lg:flex-row lg:gap-5">
      <div
        role="tablist"
        aria-label="Product views"
        className="scrollbar-none flex gap-3 overflow-x-auto lg:flex-col lg:overflow-visible"
      >
        {VIEWS.map((view, i) => (
          <button
            key={view}
            type="button"
            role="tab"
            aria-selected={active === i}
            aria-label={`${view} view`}
            onClick={() => setActive(i)}
            className={cn(
              'relative h-20 w-20 flex-none overflow-hidden rounded-xl transition-all duration-200 ease-smooth lg:h-24 lg:w-24',
              active === i
                ? 'ring-2 ring-ink-900 ring-offset-2 ring-offset-canvas'
                : 'opacity-70 hover:opacity-100'
            )}
          >
            <ProductImage product={product} variant={i} motifScale={0.8} className="h-full w-full" />
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-hidden rounded-panel shadow-card">
        <ProductImage
          key={active}
          product={product}
          variant={active}
          className="aspect-[4/5] animate-fade-in"
        />
      </div>
    </div>
  );
}
