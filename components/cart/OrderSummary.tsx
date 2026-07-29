'use client';

import { Truck } from 'lucide-react';
import { formatNaira } from '@/lib/format';
import { FREE_SHIPPING_THRESHOLD } from '@/lib/cart';
import { cn } from '@/lib/utils';

/** Totals panel shared by the cart page and checkout. */
export function OrderSummary({
  subtotal,
  discount,
  shipping,
  total,
  freeShippingGap,
  children,
}: {
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  freeShippingGap: number;
  children?: React.ReactNode;
}) {
  const progress = Math.min(100, ((FREE_SHIPPING_THRESHOLD - freeShippingGap) / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className="rounded-panel bg-surface p-7 shadow-card lg:p-8">
      <h2 className="font-display text-2xl text-ink-900">Order summary</h2>

      <dl className="mt-6 space-y-3.5 text-[0.9375rem]">
        <Row label="Subtotal" value={formatNaira(subtotal)} />
        {discount > 0 && (
          <Row label="Discount" value={`−${formatNaira(discount)}`} tone="positive" />
        )}
        <Row
          label="Delivery"
          value={shipping === 0 ? 'Free' : formatNaira(shipping)}
          tone={shipping === 0 ? 'positive' : undefined}
        />
      </dl>

      <div className="mt-6 flex items-baseline justify-between border-t border-line-strong pt-5">
        <span className="font-semibold text-ink-900">Total</span>
        <span className="font-display text-2xl text-ink-900">{formatNaira(total)}</span>
      </div>

      {freeShippingGap > 0 ? (
        <div className="mt-6 rounded-card bg-canvas p-4">
          <p className="flex items-start gap-2.5 text-sm text-ink-700">
            <Truck size={17} strokeWidth={2} className="mt-0.5 flex-none text-terracotta-600" />
            <span>
              Spend <b className="font-semibold">{formatNaira(freeShippingGap)}</b> more for free
              Lagos delivery.
            </span>
          </p>
          <div className="mt-3 h-1.5 overflow-hidden rounded-pill bg-ink-100">
            <div
              className="h-full rounded-pill bg-terracotta-500 transition-[width] duration-500 ease-smooth"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      ) : (
        <p className="mt-6 flex items-center gap-2.5 rounded-card bg-sage-50 p-4 text-sm font-medium text-sage-700">
          <Truck size={17} strokeWidth={2} className="flex-none" />
          Free delivery unlocked on this order.
        </p>
      )}

      {children}
    </div>
  );
}

function Row({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: 'positive';
}) {
  return (
    <div className="flex justify-between">
      <dt className="text-ink-600">{label}</dt>
      <dd className={cn('font-medium', tone === 'positive' ? 'text-sage-600' : 'text-ink-900')}>
        {value}
      </dd>
    </div>
  );
}
