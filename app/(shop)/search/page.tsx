'use client';

import { useState } from 'react';
import { Search as SearchIcon } from 'lucide-react';
import { BackBar } from '@/components/navigation/BackBar';
import { ProductGrid } from '@/components/product/ProductGrid';
import { searchProducts, RECENT_SEARCHES, TRENDING_SEARCHES } from '@/lib/data';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const results = searchProducts(query);

  return (
    <div>
      <BackBar title="Search" />
      <div className="mx-[18px] mb-4 flex items-center gap-2 rounded-pill border border-ink px-4 py-2.5">
        <SearchIcon size={15} strokeWidth={2.75} className="text-terracotta-darker" />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products, brands…"
          className="flex-1 bg-transparent text-[12px] outline-none placeholder:text-ink/40"
        />
      </div>

      {query ? (
        <ProductGrid
          products={results}
          emptyTitle="No matches"
          emptyDescription={`Nothing found for "${query}" — try a different term.`}
        />
      ) : (
        <div className="px-[18px]">
          <p className="pb-2 text-[11px] font-semibold text-muted">Recent</p>
          <ChipRow items={RECENT_SEARCHES} onPick={setQuery} />
          <p className="pb-2 pt-3 text-[11px] font-semibold text-muted">Trending</p>
          <ChipRow items={TRENDING_SEARCHES} onPick={setQuery} />
        </div>
      )}
    </div>
  );
}

function ChipRow({ items, onPick }: { items: string[]; onPick: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => onPick(item)}
          className="rounded-pill border border-line px-3 py-1.5 text-[10.5px]"
        >
          {item}
        </button>
      ))}
    </div>
  );
}
