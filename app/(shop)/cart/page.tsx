'use client';

import { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cart.store';
import { PRODUCTS } from '@/lib/data';
import { formatNaira } from '@/lib/format';
import { CartLineItem } from '@/components/cart/CartLineItem';
import { CouponInput } from '@/components/cart/CouponInput';
import { EmptyState } from '@/components/ui/EmptyState';
import { ShoppingBag } from 'lucide-react';

export default function CartPage() {
  const router = useRouter();
  const lines = useCartStore((s) => s.lines);
  const couponApplied = useCartStore((s) => s.couponApplied);
  const cartCount = lines.reduce((n, l) => n + l.qty, 0);

  const resolvedLines = useMemo(
    () =>
      lines
        .map((line) => ({ line, product: PRODUCTS.find((p) => p.id === line.productId) }))
        .filter((l): l is { line: typeof lines[number]; product: NonNullable<typeof l.product> } =>
          Boolean(l.product)
        ),
    [lines]
  );

  const subtotal = resolvedLines.reduce((sum, { line, product }) => sum + product.price * line.qty, 0);
  const discount = couponApplied ? Math.round(subtotal * 0.15) : 0;
  const total = subtotal - discount;

  return (
    <div>
      <h1 className="px-[18px] pb-1 pt-1 font-display text-base">Your Cart ({cartCount})</h1>

      {resolvedLines.length === 0 ? (
        <EmptyState
          icon={ShoppingBag}
          title="Your cart is empty"
          description="Add something you'll love and it'll show up here."
          ctaLabel="Start Shopping"
          ctaHref="/catalogue"
        />
      ) : (
        <>
          {resolvedLines.map(({ line, product }) => (
            <CartLineItem
              key={product.id}
              product={product}
              qty={line.qty}
              size={line.size}
              color={line.color}
            />
          ))}

          <CouponInput />

          <div className="mt-3.5 space-y-1 px-[18px]">
            <SummaryRow label="Subtotal" value={formatNaira(subtotal)} />
            {couponApplied && (
              <SummaryRow label="Discount (OTTEEZ15)" value={`−${formatNaira(discount)}`} accent />
            )}
            <SummaryRow label="Shipping" value="Calculated at checkout" />
            <div className="mt-1.5 flex justify-between border-t border-ink pt-2.5 text-[13px] font-bold">
              <span>Total</span>
              <span>{formatNaira(total)}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => router.push('/checkout')}
            className="mx-[18px] mt-4 block w-[calc(100%-36px)] rounded-pill bg-ink py-3.5 text-center text-[12px] font-bold uppercase tracking-wide text-surface"
          >
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
}

function SummaryRow({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className={`flex justify-between py-0.5 text-[12px] ${accent ? 'text-sage' : ''}`}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}
