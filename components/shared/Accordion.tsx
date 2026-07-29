'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="divide-y divide-line overflow-hidden rounded-card bg-surface shadow-card">
      {items.map((item, i) => {
        const open = i === openIndex;
        return (
          <div key={item.q}>
            <h3>
              <button
                type="button"
                onClick={() => setOpenIndex(open ? -1 : i)}
                aria-expanded={open}
                className="flex w-full items-center justify-between gap-6 px-6 py-6 text-left transition-colors hover:bg-terracotta-50/50 lg:px-8"
              >
                <span className="text-[1.0625rem] font-semibold text-ink-900">{item.q}</span>
                <span
                  className={cn(
                    'flex h-8 w-8 flex-none items-center justify-center rounded-full transition-all duration-300 ease-smooth',
                    open ? 'rotate-45 bg-ink-900 text-surface' : 'bg-terracotta-50 text-terracotta-700'
                  )}
                >
                  <Plus size={17} strokeWidth={2.25} />
                </span>
              </button>
            </h3>
            {/* Grid-rows trick animates to the content's natural height. */}
            <div
              className={cn(
                'grid transition-all duration-300 ease-smooth',
                open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              )}
            >
              <div className="overflow-hidden">
                <p className="max-w-prose px-6 pb-6 leading-relaxed text-ink-600 lg:px-8">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
