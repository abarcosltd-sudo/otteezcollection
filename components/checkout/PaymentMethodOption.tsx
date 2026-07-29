import { cn } from '@/lib/utils';

export function PaymentMethodOption({
  label,
  selected,
  onSelect,
}: {
  label: string;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        'mb-2 flex w-full items-center gap-2.5 rounded-2xl border border-line px-3.5 py-3 text-left text-[11.5px]',
        selected && 'bg-surface'
      )}
    >
      <span
        className={cn(
          'h-4 w-4 flex-none rounded-full border-[1.5px] border-ink',
          selected && 'bg-terracotta'
        )}
      />
      {label}
    </button>
  );
}
