'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search as SearchIcon, TrendingUp, X } from 'lucide-react';
import { RECENT_SEARCHES, TRENDING_SEARCHES, searchProducts } from '@/lib/data';
import { ProductGrid } from '@/components/product/ProductGrid';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';

export function SearchClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initial = searchParams.get('q') ?? '';

  const [query, setQuery] = useState(initial);
  const results = searchProducts(query);

  // Keep the URL in step with typing so results stay shareable and the back
  // button works, without a navigation per keystroke.
  useEffect(() => {
    const id = setTimeout(() => {
      const q = query.trim();
      const next = q ? `/search?q=${encodeURIComponent(q)}` : '/search';
      router.replace(next, { scroll: false });
    }, 300);
    return () => clearTimeout(id);
  }, [query, router]);

  return (
    <>
      <div className="border-b border-line bg-canvas">
        <div className="shell py-10 lg:py-14">
          <Breadcrumbs items={[{ label: 'Search' }]} className="mb-6" />
          <h1 className="font-display text-headline text-ink-900">Search the catalogue</h1>

          <div className="mt-8 flex max-w-2xl items-center gap-3 rounded-pill border border-line-strong bg-surface px-6 py-4 transition-colors focus-within:border-ink-900/40">
            <SearchIcon size={20} strokeWidth={2.25} className="flex-none text-ink-500" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try “agbada”, “tote”, or “corporate”"
              aria-label="Search products"
              className="min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-ink-400"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="flex h-8 w-8 flex-none items-center justify-center rounded-full text-ink-500 transition-colors hover:bg-ink-900/[0.06]"
              >
                <X size={17} strokeWidth={2.25} />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="shell py-12 lg:py-16">
        {query.trim() ? (
          <>
            <p className="mb-8 text-ink-500">
              <b className="font-semibold text-ink-900">{results.length}</b>{' '}
              {results.length === 1 ? 'result' : 'results'} for “{query.trim()}”
            </p>
            <ProductGrid
              products={results}
              emptyTitle="No matches"
              emptyDescription={`Nothing found for “${query.trim()}”. Try a broader term or browse the full catalogue.`}
            />
          </>
        ) : (
          <div className="grid gap-12 sm:grid-cols-2 lg:max-w-3xl">
            <SuggestionGroup
              title="Recent searches"
              items={RECENT_SEARCHES}
              onPick={setQuery}
            />
            <SuggestionGroup
              title="Trending now"
              icon={<TrendingUp size={14} strokeWidth={2.25} />}
              items={TRENDING_SEARCHES}
              onPick={setQuery}
            />
          </div>
        )}
      </div>
    </>
  );
}

function SuggestionGroup({
  title,
  items,
  icon,
  onPick,
}: {
  title: string;
  items: string[];
  icon?: React.ReactNode;
  onPick: (v: string) => void;
}) {
  return (
    <div>
      <h2 className="eyebrow mb-4 flex items-center gap-2 text-ink-400">
        {icon}
        {title}
      </h2>
      <ul className="flex flex-wrap gap-2.5">
        {items.map((item) => (
          <li key={item}>
            <button
              type="button"
              onClick={() => onPick(item)}
              className="rounded-pill border border-line bg-surface px-5 py-2.5 text-[0.9375rem] transition-all duration-200 ease-smooth hover:border-ink-900/25 hover:shadow-card"
            >
              {item}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
