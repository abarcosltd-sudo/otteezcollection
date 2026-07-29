import Link from 'next/link';
import type { Order } from '@/types/order';
import { cn } from '@/lib/utils';

const STATUS_LABEL: Record<Order['status'], string> = {
  placed: 'Placed',
  processing: 'Processing',
  shipped: 'In Transit',
  out_for_delivery: 'Out for Delivery',
  delivered: 'Delivered',
};

export function OrderRow({ order }: { order: Order }) {
  const isDelivered = order.status === 'delivered';
  return (
    <Link
      href={`/account/orders/${order.id}`}
      className="flex justify-between border-b border-line/70 px-[18px] py-2.75 text-[11.5px]"
    >
      <span>#{order.id}</span>
      <span
        className={cn(
          'rounded-pill px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-wide',
          isDelivered ? 'bg-[#eaf0e3] text-sage' : 'bg-[#f6e9d7] text-terracotta-dark'
        )}
      >
        {STATUS_LABEL[order.status]}
      </span>
    </Link>
  );
}
