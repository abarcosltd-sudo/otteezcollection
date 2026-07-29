'use client';

import { useCartStore } from '@/store/cart.store';
import { COUPON } from '@/lib/data';

export function CouponInput() {
  const couponApplied = useCartStore((s) => s.couponApplied);
  const applyCoupon = useCartStore((s) => s.applyCoupon);

  return (
    <div className="mx-[18px] mt-3.5 flex rounded-2xl border border-dashed border-terracotta">
      <span className="flex-1 px-3 py-2.5 text-[11px] text-muted">
        {couponApplied ? `${COUPON.code} applied` : 'Enter coupon code'}
      </span>
      <button
        type="button"
        onClick={applyCoupon}
        disabled={couponApplied}
        className="px-3.5 py-2.5 text-[10.5px] font-bold text-terracotta-dark disabled:opacity-50"
      >
        Apply
      </button>
    </div>
  );
}
