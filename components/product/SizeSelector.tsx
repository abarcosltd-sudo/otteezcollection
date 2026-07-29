'use client';

import { Ruler } from 'lucide-react';
import { cn } from '@/lib/utils';

export function SizeSelector({
  sizes,
  selected,
  onSelect,
  onOpenGuide,
}: {
  sizes: string[];
  selected: string;
  onSelect: (size: string) => void;
  onOpenGuide: () => void;
}) {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <span className="eyebrow text-ink-400">Size</span>
        <button
          type="button"
          onClick={onOpenGuide}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta-700 underline-offset-4 transition-colors hover:text-terracotta-500 hover:underline"
        >
          <Ruler size={14} strokeWidth={2.25} />
          Size guide
        </button>
      </div>
      <div className="flex flex-wrap gap-2.5">
        {sizes.map((sz) => (
          <button
            key={sz}
            type="button"
            onClick={() => onSelect(sz)}
            aria-pressed={sz === selected}
            className={cn(
              'min-w-[3.25rem] rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all duration-200 ease-smooth',
              sz === selected
                ? 'border-ink-900 bg-ink-900 text-surface'
                : 'border-line-strong text-ink-700 hover:border-ink-900'
            )}
          >
            {sz}
          </button>
        ))}
      </div>
    </div>
  );
}
