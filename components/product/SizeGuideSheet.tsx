'use client';

import { useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useFocusTrap } from '@/lib/useFocusTrap';

const ROWS = [
  { size: 'XS', bust: '82', waist: '64', hip: '88' },
  { size: 'S', bust: '86', waist: '68', hip: '92' },
  { size: 'M', bust: '90', waist: '72', hip: '96' },
  { size: 'L', bust: '96', waist: '78', hip: '102' },
  { size: 'XL', bust: '102', waist: '84', hip: '108' },
  { size: 'XXL', bust: '108', waist: '90', hip: '114' },
];

/** Bottom sheet on mobile, centred dialog from `sm` up. */
export function SizeGuideSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useFocusTrap<HTMLDivElement>(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <button
        type="button"
        aria-label="Close size guide"
        onClick={onClose}
        className="absolute inset-0 animate-fade-in bg-scrim/50 backdrop-blur-sm"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="size-guide-title"
        tabIndex={-1}
        className="glass-strong relative w-full max-w-lg animate-sheet-up rounded-t-panel p-7 outline-none sm:animate-scale-in sm:rounded-panel sm:p-9"
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2 id="size-guide-title" className="font-display text-2xl text-ink-900">
              Size guide
            </h2>
            <p className="mt-1.5 text-sm text-ink-500">
              All measurements in centimetres. Between sizes? Size up for a relaxed fit.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-mr-2 -mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-full transition-colors hover:bg-ink-900/[0.06]"
          >
            <X size={20} strokeWidth={2} />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-[0.9375rem]">
            <thead>
              <tr className="border-b border-line-strong text-left">
                {['Size', 'Bust', 'Waist', 'Hip'].map((h) => (
                  <th key={h} className="pb-3 text-xs font-bold uppercase tracking-wider text-ink-400">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {ROWS.map((r) => (
                <tr key={r.size}>
                  <td className="py-3 font-semibold text-ink-900">{r.size}</td>
                  <td className="py-3 text-ink-600">{r.bust}</td>
                  <td className="py-3 text-ink-600">{r.waist}</td>
                  <td className="py-3 text-ink-600">{r.hip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Button onClick={onClose} fullWidth className="mt-8">
          Got it
        </Button>
      </div>
    </div>
  );
}
