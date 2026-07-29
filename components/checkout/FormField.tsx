export function FormField({
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
}: {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <label className="mb-3 block">
      <span className="text-[10px] font-semibold uppercase tracking-wide text-muted">{label}</span>
      <input
        type={type}
        required
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 block w-full rounded-pill border border-line px-4 py-2.5 text-[12px] outline-none placeholder:text-ink/40 focus:border-ink"
      />
    </label>
  );
}
