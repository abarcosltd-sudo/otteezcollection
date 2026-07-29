'use client';

import Link from 'next/link';
import { ArrowRight, ShieldCheck, ShoppingBag } from 'lucide-react';
import { useCartTotals } from '@/lib/cart';
import { CartLineItem } from '@/components/cart/CartLineItem';
import { CouponInput } from '@/components/cart/CouponInput';
import { OrderSummary } from '@/components/cart/OrderSummary';
import { CartSkeleton } from '@/components/cart/CartSkeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { PageHeader } from '@/components/ui/PageHeader';
import { ButtonLink } from '@/components/ui/Button';

export default function CartPage() {
  const { resolved, itemCount, subtotal, discount, shipping, total, freeShippingGap, hydrated } =
    useCartTotals();

  return (
    <>
      <PageHeader
        eyebrow="Your bag"
        title={
          !hydrated || itemCount === 0
            ? 'Your cart'
            : `Your cart · ${itemCount} item${itemCount === 1 ? '' : 's'}`
        }
        crumbs={[{ label: 'Cart' }]}
      />

      <div className="shell py-12 lg:py-16">
        {!hydrated ? (
          <CartSkeleton />
        ) : resolved.length === 0 ? (
          <EmptyState
            icon={ShoppingBag}
            title="Your cart is empty"
            description="Nothing here yet. Browse the catalogue and add something you'll actually wear."
            ctaLabel="Start shopping"
            ctaHref="/catalogue"
          />
        ) : (
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7 xl:col-span-8">
              <div className="divide-y divide-line rounded-panel bg-surface/60 p-7 lg:p-8">
                {resolved.map(({ line, product }) => (
                  <CartLineItem
                    key={product.id}
                    product={product}
                    qty={line.qty}
                    size={line.size}
                    color={line.color}
                  />
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <Link
                  href="/catalogue"
                  className="text-[0.9375rem] font-semibold text-terracotta-700 underline-offset-4 hover:underline"
                >
                  ← Continue shopping
                </Link>
                <div className="sm:w-80">
                  <CouponInput />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 xl:col-span-4">
              <div className="lg:sticky lg:top-28">
                <OrderSummary
                  subtotal={subtotal}
                  discount={discount}
                  shipping={shipping}
                  total={total}
                  freeShippingGap={freeShippingGap}
                >
                  <ButtonLink href="/checkout" size="lg" fullWidth className="mt-7">
                    Proceed to checkout
                    <ArrowRight size={18} strokeWidth={2.25} />
                  </ButtonLink>
                  <p className="mt-4 flex items-center justify-center gap-2 text-sm text-ink-500">
                    <ShieldCheck size={15} strokeWidth={2} />
                    Secure checkout — card, transfer, USSD or pay on delivery
                  </p>
                </OrderSummary>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
