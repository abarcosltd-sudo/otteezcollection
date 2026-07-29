import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Order } from '@/types/order';
import { PRODUCTS } from '@/lib/data';
import { formatNaira } from '@/lib/format';
import { ProductImage } from '@/components/product/ProductImage';
import { cn } from '@/lib/utils';

const STATUS_LABEL: Record<Order['status'], string> = {
  placed: 'Placed',
  processing: 'Processing',
  shipped: 'In transit',
  out_for_delivery: 'Out for delivery',
  delivered: 'Delivered',
};

export function OrderRow({ order }: { order: Order }) {
  const isDelivered = order.status === 'delivered';

  return (
    <article className="rounded-card bg-surface p-6 shadow-card transition-shadow duration-300 ease-smooth hover:shadow-lift">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-semibold text-ink-900">Order #{order.id}</p>
          <p className="mt-0.5 text-sm text-ink-500">
            Placed {order.date} · {order.lines.length} {order.lines.length === 1 ? 'item' : 'items'}
          </p>
        </div>
        <span
          className={cn(
            'rounded-pill px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider',
            isDelivered ? 'bg-sage-100 text-sage-700' : 'bg-terracotta-100 text-terracotta-700'
          )}
        >
          {STATUS_LABEL[order.status]}
        </span>
      </div>

      <div className="mt-5 flex items-center justify-between gap-4 border-t border-line pt-5">
        <div className="flex -space-x-3">
          {order.lines.map((line) => {
            const product = PRODUCTS.find((p) => p.id === line.productId);
            if (!product) return null;
            return (
              <ProductImage
                key={line.productId}
                product={product}
                motifScale={0.8}
                className="h-14 w-14 rounded-xl ring-2 ring-surface"
              />
            );
          })}
        </div>

        <div className="flex items-center gap-6">
          <p className="font-bold text-ink-900">{formatNaira(order.total)}</p>
          <Link
            href={`/account/orders/${order.id}`}
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta-700 transition-colors hover:text-terracotta-500"
          >
            Track
            <ArrowRight
              size={15}
              strokeWidth={2.5}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
