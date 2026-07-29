'use client';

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
    <div className="mb-4">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-[11px] text-muted">Size</span>
        <button type="button" onClick={onOpenGuide} className="text-[11px] font-semibold text-terracotta">
          Size guide
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {sizes.map((sz) => (
          <button
            key={sz}
            type="button"
            onClick={() => onSelect(sz)}
            className={cn(
              'rounded-pill border px-3.5 py-1.5 text-[11px] font-semibold',
              sz === selected ? 'border-ink bg-ink text-surface' : 'border-line'
            )}
          >
            {sz}
          </button>
        ))}
      </div>
    </div>
  );
}
