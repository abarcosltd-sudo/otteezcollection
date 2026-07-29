import { cn } from '@/lib/utils';

export function FormField({
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  hint,
  className,
}: {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  hint?: string;
  className?: string;
}) {
  return (
    <label className={cn('block', className)}>
      <span className="mb-2 block text-sm font-medium text-ink-700">{label}</span>
      <input
        type={type}
        required
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="block w-full rounded-xl border border-line-strong bg-surface px-4 py-3.5 outline-none transition-colors placeholder:text-ink-400 hover:border-ink-900/30 focus:border-ink-900"
      />
      {hint && <span className="mt-1.5 block text-sm text-ink-500">{hint}</span>}
    </label>
  );
}

export function TextAreaField({
  label,
  value,
  onChange,
  rows = 5,
  placeholder,
  className,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
  placeholder?: string;
  className?: string;
}) {
  return (
    <label className={cn('block', className)}>
      <span className="mb-2 block text-sm font-medium text-ink-700">{label}</span>
      <textarea
        required
        rows={rows}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="block w-full resize-none rounded-xl border border-line-strong bg-surface px-4 py-3.5 leading-relaxed outline-none transition-colors placeholder:text-ink-400 hover:border-ink-900/30 focus:border-ink-900"
      />
    </label>
  );
}
