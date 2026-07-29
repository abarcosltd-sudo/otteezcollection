import type { LucideIcon } from 'lucide-react';
import { PackageOpen } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

export function EmptyState({
  icon: Icon = PackageOpen,
  title,
  description,
  ctaLabel,
  ctaHref,
  className,
}: {
  icon?: LucideIcon;
  title: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'col-span-full flex flex-col items-center justify-center rounded-panel border border-dashed border-line-strong bg-surface/50 px-8 py-20 text-center',
        className
      )}
    >
      <span className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-terracotta-50 text-terracotta-500">
        <Icon size={26} strokeWidth={1.75} />
      </span>
      <h2 className="font-display text-title text-ink-900">{title}</h2>
      <p className="mt-3 max-w-sm text-ink-600">{description}</p>
      {ctaLabel && ctaHref && (
        <ButtonLink href={ctaHref} className="mt-8">
          {ctaLabel}
        </ButtonLink>
      )}
    </div>
  );
}
