'use client';

import type { ColorOption } from '@/types/product';
import { cn } from '@/lib/utils';

export function ColorSwatchPicker({
  colors,
  selected,
  onSelect,
}: {
  colors: ColorOption[];
  selected: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="flex flex-wrap gap-3">
      {colors.map((c, i) => (
        <button
          key={c.name}
          type="button"
          title={c.name}
          aria-label={c.name}
          aria-pressed={i === selected}
          onClick={() => onSelect(i)}
          className={cn(
            'h-10 w-10 rounded-full border transition-all duration-200 ease-smooth hover:scale-105',
            i === selected
              ? 'border-transparent ring-2 ring-ink-900 ring-offset-2 ring-offset-canvas'
              : 'border-line-strong'
          )}
          style={{ background: c.hex }}
        />
      ))}
    </div>
  );
}
