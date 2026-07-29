'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, CATEGORY_BLURBS, PRODUCTS } from '@/lib/data';
import type { Product } from '@/types/product';
import { ProductGrid } from '@/components/product/ProductGrid';
import { PageHeader } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

type SortMode = 'featured' | 'price-asc' | 'price-desc' | 'rating';

const SORT_OPTIONS: { value: SortMode; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'rating', label: 'Top rated' },
];

const PRICE_BANDS = [
  { id: 'under-25', label: 'Under ₦25,000', test: (p: Product) => p.price < 25000 },
  { id: '25-50', label: '₦25,000 – ₦50,000', test: (p: Product) => p.price >= 25000 && p.price < 50000 },
  { id: '50-75', label: '₦50,000 – ₦75,000', test: (p: Product) => p.price >= 50000 && p.price < 75000 },
  { id: 'over-75', label: 'Over ₦75,000', test: (p: Product) => p.price >= 75000 },
];

const COLLECTIONS = [
  { id: 'new', label: 'New arrivals', test: (p: Product) => p.badge === 'New' },
  { id: 'featured', label: 'Featured', test: (p: Product) => p.badge === 'Featured' },
  { id: 'sale', label: 'On sale', test: (p: Product) => Boolean(p.compareAtPrice) },
];

export function CatalogueClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get('category') ?? 'All';

  const [sort, setSort] = useState<SortMode>('featured');
  const [bands, setBands] = useState<string[]>([]);
  const [collections, setCollections] = useState<string[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = filtersOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [filtersOpen]);

  const products = useMemo(() => {
    let list = PRODUCTS.filter((p) => activeCategory === 'All' || p.category === activeCategory);

    if (bands.length) {
      const tests = PRICE_BANDS.filter((b) => bands.includes(b.id)).map((b) => b.test);
      list = list.filter((p) => tests.some((t) => t(p)));
    }
    if (collections.length) {
      const tests = COLLECTIONS.filter((c) => collections.includes(c.id)).map((c) => c.test);
      list = list.filter((p) => tests.some((t) => t(p)));
    }

    const sorted = [...list];
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sort === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  }, [activeCategory, bands, collections, sort]);

  function selectCategory(cat: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (cat === 'All') params.delete('category');
    else params.set('category', cat);
    const qs = params.toString();
    router.push(qs ? `/catalogue?${qs}` : '/catalogue', { scroll: false });
  }

  function toggle(list: string[], setList: (v: string[]) => void, id: string) {
    setList(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  }

  function clearAll() {
    setBands([]);
    setCollections([]);
    selectCategory('All');
  }

  const activeCount = bands.length + collections.length + (activeCategory === 'All' ? 0 : 1);

  const filterPanel = (
    <FilterPanel
      activeCategory={activeCategory}
      onSelectCategory={selectCategory}
      bands={bands}
      onToggleBand={(id) => toggle(bands, setBands, id)}
      collections={collections}
      onToggleCollection={(id) => toggle(collections, setCollections, id)}
    />
  );

  return (
    <>
      <PageHeader
        eyebrow="Catalogue"
        title={activeCategory === 'All' ? 'Everything in store' : `${activeCategory}`}
        description={
          activeCategory === 'All'
            ? 'Every piece in the Otteez catalogue — occasion wear, corporate tailoring, bags, footwear and watches.'
            : CATEGORY_BLURBS[activeCategory as keyof typeof CATEGORY_BLURBS]
        }
        crumbs={[
          { label: 'Shop', href: '/catalogue' },
          ...(activeCategory === 'All' ? [] : [{ label: activeCategory }]),
        ]}
      />

      <div className="shell py-10 lg:py-14">
        <div className="lg:grid lg:grid-cols-[15rem_1fr] lg:gap-14 xl:grid-cols-[17rem_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-28">{filterPanel}</div>
          </aside>

          <div>
            <div className="mb-8 flex items-center justify-between gap-4 border-b border-line pb-5">
              <p className="text-sm text-ink-500">
                <b className="font-semibold text-ink-900">{products.length}</b>{' '}
                {products.length === 1 ? 'product' : 'products'}
                {activeCount > 0 && (
                  <>
                    {' · '}
                    <button
                      type="button"
                      onClick={clearAll}
                      className="font-semibold text-terracotta-700 underline-offset-4 hover:underline"
                    >
                      Clear filters
                    </button>
                  </>
                )}
              </p>

              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setFiltersOpen(true)}
                  className="lg:hidden"
                >
                  <SlidersHorizontal size={15} strokeWidth={2.25} />
                  Filters
                  {activeCount > 0 && (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-pill bg-terracotta-500 px-1.5 text-[11px] font-bold text-invert-fg">
                      {activeCount}
                    </span>
                  )}
                </Button>

                <label className="flex items-center gap-2 text-sm">
                  <span className="hidden text-ink-500 sm:inline">Sort</span>
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value as SortMode)}
                    className="cursor-pointer rounded-pill border border-line bg-surface px-4 py-2 text-sm font-medium outline-none transition-colors hover:border-ink-900/25 focus:border-ink-900/40"
                  >
                    {SORT_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            <ProductGrid
              products={products}
              columns={3}
              emptyTitle="No products match these filters"
              emptyDescription="Try widening your price range or clearing a filter."
            />
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <div
        data-open={filtersOpen}
        className={cn(
          'collapsible fixed inset-0 z-50 lg:hidden',
          filtersOpen ? '' : 'pointer-events-none'
        )}
        aria-hidden={!filtersOpen}
      >
        <button
          type="button"
          aria-label="Close filters"
          onClick={() => setFiltersOpen(false)}
          className={cn(
            'absolute inset-0 bg-scrim/40 backdrop-blur-sm transition-opacity duration-300',
            filtersOpen ? 'opacity-100' : 'opacity-0'
          )}
        />
        <div
          role="dialog"
          aria-label="Filters"
          aria-modal={filtersOpen}
          className={cn(
            'glass-strong absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-panel rounded-b-none border-x-0 border-b-0 pb-8 transition-transform duration-300 ease-smooth',
            filtersOpen ? 'translate-y-0' : 'translate-y-full'
          )}
        >
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-surface/80 px-6 py-5 backdrop-blur-xl">
            <h2 className="font-display text-xl">Filters</h2>
            <button
              type="button"
              onClick={() => setFiltersOpen(false)}
              aria-label="Close filters"
              className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-ink-900/[0.06]"
            >
              <X size={20} strokeWidth={2} />
            </button>
          </div>
          <div className="px-6 pt-6">{filterPanel}</div>
          <div className="mt-8 flex gap-3 px-6">
            <Button variant="outline" fullWidth onClick={clearAll}>
              Clear all
            </Button>
            <Button fullWidth onClick={() => setFiltersOpen(false)}>
              Show {products.length} results
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}

function FilterPanel({
  activeCategory,
  onSelectCategory,
  bands,
  onToggleBand,
  collections,
  onToggleCollection,
}: {
  activeCategory: string;
  onSelectCategory: (c: string) => void;
  bands: string[];
  onToggleBand: (id: string) => void;
  collections: string[];
  onToggleCollection: (id: string) => void;
}) {
  return (
    <div className="space-y-8">
      <FilterGroup title="Category">
        <ul className="space-y-0.5">
          {['All', ...CATEGORIES].map((cat) => {
            const active = cat === activeCategory;
            const count =
              cat === 'All' ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === cat).length;
            return (
              <li key={cat}>
                <button
                  type="button"
                  onClick={() => onSelectCategory(cat)}
                  aria-pressed={active}
                  className={cn(
                    'flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[0.9375rem] transition-colors',
                    active
                      ? 'bg-ink-900 font-semibold text-surface'
                      : 'text-ink-700 hover:bg-ink-900/[0.05]'
                  )}
                >
                  {cat === 'All' ? 'All products' : cat}
                  <span className={cn('text-xs', active ? 'text-surface/60' : 'text-ink-400')}>
                    {count}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </FilterGroup>

      <FilterGroup title="Price">
        <ul className="space-y-1">
          {PRICE_BANDS.map((band) => (
            <li key={band.id}>
              <Checkbox
                label={band.label}
                checked={bands.includes(band.id)}
                onChange={() => onToggleBand(band.id)}
              />
            </li>
          ))}
        </ul>
      </FilterGroup>

      <FilterGroup title="Collection">
        <ul className="space-y-1">
          {COLLECTIONS.map((c) => (
            <li key={c.id}>
              <Checkbox
                label={c.label}
                checked={collections.includes(c.id)}
                onChange={() => onToggleCollection(c.id)}
              />
            </li>
          ))}
        </ul>
      </FilterGroup>
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="eyebrow mb-4 text-ink-400">{title}</h3>
      {children}
    </div>
  );
}

function Checkbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-[0.9375rem] text-ink-700 transition-colors hover:bg-ink-900/[0.05]">
      <input type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        aria-hidden
        className={cn(
          'flex h-[18px] w-[18px] flex-none items-center justify-center rounded border transition-all duration-150',
          checked ? 'border-ink-900 bg-ink-900 text-surface' : 'border-ink-300 bg-surface'
        )}
      >
        {checked && (
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        )}
      </span>
      {label}
    </label>
  );
}
