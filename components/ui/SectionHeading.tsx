import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Section header used across the storefront: small tracked eyebrow, display
 * title, optional supporting line, and an optional "view all" link that sits
 * on the baseline at desktop and wraps underneath on mobile.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  linkHref,
  linkLabel = 'View all',
  align = 'left',
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  linkHref?: string;
  linkLabel?: string;
  align?: 'left' | 'center';
  className?: string;
}) {
  const centered = align === 'center';

  return (
    <div
      className={cn(
        'flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between',
        centered && 'sm:flex-col sm:items-center sm:text-center',
        className
      )}
    >
      <div className={cn('max-w-xl', centered && 'mx-auto text-center')}>
        {eyebrow && <p className="eyebrow mb-3 text-terracotta-600">{eyebrow}</p>}
        <h2 className="font-display text-headline text-ink-900">{title}</h2>
        {description && <p className="mt-3 text-ink-600">{description}</p>}
      </div>

      {linkHref && (
        <Link
          href={linkHref}
          className="group inline-flex flex-none items-center gap-1.5 text-sm font-semibold text-terracotta-700 transition-colors hover:text-terracotta-500"
        >
          {linkLabel}
          <ArrowRight
            size={16}
            strokeWidth={2.5}
            className="transition-transform duration-200 ease-smooth group-hover:translate-x-1"
          />
        </Link>
      )}
    </div>
  );
}
