import { Breadcrumbs, type Crumb } from '@/components/navigation/Breadcrumbs';
import { cn } from '@/lib/utils';

/**
 * Standard top-of-page block for every non-home route: breadcrumbs, an
 * optional eyebrow, the page title, and supporting copy. Gives interior pages
 * the same opening rhythm instead of each one starting differently.
 */
export function PageHeader({
  eyebrow,
  title,
  description,
  crumbs,
  align = 'left',
  children,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
  align?: 'left' | 'center';
  children?: React.ReactNode;
  className?: string;
}) {
  const centered = align === 'center';

  return (
    <div className={cn('border-b border-line bg-canvas', className)}>
      <div className="shell py-10 lg:py-14">
        {crumbs && <Breadcrumbs items={crumbs} className={cn('mb-6', centered && 'flex justify-center')} />}
        <div className={cn('max-w-2xl', centered && 'mx-auto text-center')}>
          {eyebrow && <p className="eyebrow mb-3 text-terracotta-600">{eyebrow}</p>}
          <h1 className="font-display text-headline text-ink-900">{title}</h1>
          {description && <p className="mt-4 text-lg leading-relaxed text-ink-600">{description}</p>}
        </div>
        {children}
      </div>
    </div>
  );
}
