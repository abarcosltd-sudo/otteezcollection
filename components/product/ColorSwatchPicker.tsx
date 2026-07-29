'use client';

import type { ColorOption } from '@/types/product';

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
    <div className="mb-4 flex gap-2.5">
      {colors.map((c, i) => (
        <button
          key={c.name}
          type="button"
          aria-label={c.name}
          aria-pressed={i === selected}
          onClick={() => onSelect(i)}
          style={{ background: c.hex }}
          className="h-[26px] w-[26px] rounded-full"
          data-selected={i === selected}
        >
          <span
            className={
              i === selected
                ? 'block h-full w-full rounded-full ring-2 ring-offset-2 ring-ink'
                : ''
            }
          />
        </button>
      ))}
    </div>
  );
}
