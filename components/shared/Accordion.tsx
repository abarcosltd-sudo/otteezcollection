'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div>
      {items.map((item, i) => {
        const open = i === openIndex;
        return (
          <div key={item.q} className="border-b border-line/70">
            <button
              type="button"
              onClick={() => setOpenIndex(open ? -1 : i)}
              aria-expanded={open}
              className="flex w-full items-center justify-between px-[18px] py-3.5 text-left text-[12px] font-bold"
            >
              {item.q}
              <ChevronDown
                size={15}
                className={`flex-none transition-transform ${open ? 'rotate-180' : ''}`}
              />
            </button>
            {open && (
              <p className="px-[18px] pb-3.5 text-[11.5px] leading-relaxed text-muted">{item.a}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
