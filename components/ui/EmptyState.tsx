import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';

export function EmptyState({
  icon: Icon,
  title,
  description,
  ctaLabel,
  ctaHref,
}: {
  icon?: LucideIcon;
  title: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <div className="flex flex-col items-center gap-2 px-8 py-14 text-center">
      {Icon && <Icon size={28} strokeWidth={1.5} className="mb-1 text-ink/30" />}
      <p className="text-[13px] font-semibold">{title}</p>
      <p className="text-[12px] text-muted">{description}</p>
      {ctaLabel && ctaHref && (
        <Link
          href={ctaHref}
          className="mt-3 rounded-pill bg-ink px-5 py-2.5 text-[11.5px] font-bold uppercase text-surface"
        >
          {ctaLabel}
        </Link>
      )}
    </div>
  );
}
