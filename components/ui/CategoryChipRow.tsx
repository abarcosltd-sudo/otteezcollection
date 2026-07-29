'use client';

import { cn } from '@/lib/utils';

interface CategoryChipRowProps {
  categories: string[];
  active: string;
  onSelect: (category: string) => void;
}

export function CategoryChipRow({ categories, active, onSelect }: CategoryChipRowProps) {
  return (
    <div className="scrollbar-none flex gap-2 overflow-x-auto px-[18px] pb-1">
      {categories.map((cat) => {
        const isActive = cat === active;
        return (
          <button
            key={cat}
            type="button"
            onClick={() => onSelect(cat)}
            className={cn(
              'flex-none whitespace-nowrap rounded-pill border px-3.5 py-1.5 text-[11px] font-semibold transition-colors',
              isActive
                ? 'border-ink bg-ink text-surface'
                : 'border-line bg-transparent text-ink/80'
            )}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
