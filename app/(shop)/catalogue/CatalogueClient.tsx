'use client';

import { useMemo, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { CategoryChipRow } from '@/components/ui/CategoryChipRow';
import { ProductGrid } from '@/components/product/ProductGrid';
import { CATEGORIES, getProductsByCategory } from '@/lib/data';

type SortMode = 'featured' | 'price-asc' | 'price-desc';
const SORT_LABELS: Record<SortMode, string> = {
  featured: 'Featured',
  'price-asc': 'Price ↑',
  'price-desc': 'Price ↓',
};
const SORT_CYCLE: SortMode[] = ['featured', 'price-asc', 'price-desc'];

export function CatalogueClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get('category') || 'All';
  const [sort, setSort] = useState<SortMode>('featured');

  const products = useMemo(() => {
    const base = getProductsByCategory(activeCategory as never);
    if (sort === 'price-asc') return [...base].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') return [...base].sort((a, b) => b.price - a.price);
    return base;
  }, [activeCategory, sort]);

  function selectCategory(cat: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (cat === 'All') params.delete('category');
    else params.set('category', cat);
    router.push(`/catalogue?${params.toString()}`);
  }

  function cycleSortMode() {
    const idx = SORT_CYCLE.indexOf(sort);
    setSort(SORT_CYCLE[(idx + 1) % SORT_CYCLE.length]);
  }

  return (
    <div className="space-y-3">
      <h1 className="px-[18px] pt-1 font-display text-base">
        {activeCategory === 'All' ? "Women's Fashion" : activeCategory}
      </h1>

      <div className="flex items-center gap-2 px-[18px]">
        <ChipButton label="Filter" />
        <ChipButton label="Size" />
        <ChipButton label="Price" />
        <button
          type="button"
          onClick={cycleSortMode}
          className="flex-1 rounded-pill bg-ink px-2 py-2 text-center text-[10.5px] font-semibold text-surface"
        >
          {SORT_LABELS[sort]}
        </button>
      </div>

      <CategoryChipRow
        categories={['All', ...CATEGORIES]}
        active={activeCategory}
        onSelect={selectCategory}
      />

      <ProductGrid
        products={products}
        emptyTitle="No products match these filters"
        emptyDescription="Try a different category or clear your filters."
      />
    </div>
  );
}

function ChipButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="flex-1 rounded-pill border border-line px-1.5 py-2 text-center text-[10.5px] font-semibold"
    >
      {label}
    </button>
  );
}
