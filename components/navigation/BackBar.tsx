'use client';

import { useRouter } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';

export function BackBar({ title, fallbackHref = '/' }: { title: string; fallbackHref?: string }) {
  const router = useRouter();

  return (
    <div className="sticky top-0 z-20 flex items-center gap-2.5 bg-cream/95 px-4 py-3 backdrop-blur">
      <button
        type="button"
        aria-label="Go back"
        onClick={() => {
          if (window.history.length > 1) router.back();
          else router.push(fallbackHref);
        }}
        className="flex text-ink"
      >
        <ChevronLeft size={22} strokeWidth={2.5} />
      </button>
      <h1 className="flex-1 truncate font-display text-[15px]">{title}</h1>
    </div>
  );
}
