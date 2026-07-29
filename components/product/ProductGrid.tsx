import type { Product } from '@/types/product';
import { ProductCard } from './ProductCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { cn } from '@/lib/utils';

export function ProductGrid({
  products,
  columns = 4,
  emptyTitle = 'No products found',
  emptyDescription = 'Try a different filter or check back soon.',
  className,
}: {
  products: Product[];
  /** Column count at the largest breakpoint; steps down responsively. */
  columns?: 3 | 4;
  emptyTitle?: string;
  emptyDescription?: string;
  className?: string;
}) {
  if (products.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <div
      className={cn(
        'grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-6 lg:gap-x-8 lg:gap-y-14',
        columns === 4 ? 'md:grid-cols-3 xl:grid-cols-4' : 'md:grid-cols-3',
        className
      )}
    >
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
