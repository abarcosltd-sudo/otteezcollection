'use client';

import { useMemo } from 'react';
import { PRODUCTS, COUPON } from '@/lib/data';
import type { Product } from '@/types/product';
import type { CartLine } from '@/types/order';
import { useCartStore } from '@/store/cart.store';
import { useCartHydrated } from '@/lib/hydration';

export const FREE_SHIPPING_THRESHOLD = 50000;
export const FLAT_SHIPPING_FEE = 2500;

export interface ResolvedLine {
  line: CartLine;
  product: Product;
}

/**
 * Single source of truth for cart maths, shared by the cart page, the
 * checkout summary, and anything else that needs totals. In production the
 * server recomputes all of this — never trust a client-submitted total.
 */
export function useCartTotals() {
  const lines = useCartStore((s) => s.lines);
  const couponApplied = useCartStore((s) => s.couponApplied);
  // The cart lives in localStorage, so it's empty until rehydration. Callers
  // use this to hold back the empty state rather than flashing it.
  const hydrated = useCartHydrated();

  const totals = useMemo(() => {
    const resolved = lines.flatMap<ResolvedLine>((line) => {
      const product = PRODUCTS.find((p) => p.id === line.productId);
      return product ? [{ line, product }] : [];
    });

    const itemCount = resolved.reduce((n, { line }) => n + line.qty, 0);
    const subtotal = resolved.reduce((sum, { line, product }) => sum + product.price * line.qty, 0);
    const discount = couponApplied ? Math.round(subtotal * (COUPON.percent / 100)) : 0;
    const afterDiscount = subtotal - discount;
    const shipping =
      itemCount === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE;

    return {
      resolved,
      itemCount,
      subtotal,
      discount,
      shipping,
      total: afterDiscount + shipping,
      couponApplied,
      /** How much more the customer needs to spend for free delivery. */
      freeShippingGap: Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount),
    };
  }, [lines, couponApplied]);

  return { ...totals, hydrated };
}
