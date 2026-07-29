import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export function PaymentMethodOption({
  label,
  description,
  icon: Icon,
  selected,
  onSelect,
}: {
  label: string;
  description: string;
  icon: LucideIcon;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        'flex w-full items-center gap-4 rounded-xl border bg-surface px-5 py-4 text-left transition-all duration-200 ease-smooth',
        selected
          ? 'border-ink-900 shadow-card'
          : 'border-line-strong hover:border-ink-900/40'
      )}
    >
      <span
        aria-hidden
        className={cn(
          'flex h-5 w-5 flex-none items-center justify-center rounded-full border-2 transition-colors',
          selected ? 'border-ink-900' : 'border-ink-300'
        )}
      >
        {selected && <span className="h-2.5 w-2.5 rounded-full bg-terracotta-500" />}
      </span>

      <Icon size={20} strokeWidth={1.9} className="flex-none text-terracotta-600" />

      <span className="min-w-0 flex-1">
        <span className="block font-medium text-ink-900">{label}</span>
        <span className="block text-sm text-ink-500">{description}</span>
      </span>
    </button>
  );
}
