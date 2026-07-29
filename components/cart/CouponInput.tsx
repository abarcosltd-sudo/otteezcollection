'use client';

import { useState } from 'react';
import { BadgePercent, Check } from 'lucide-react';
import { useCartStore } from '@/store/cart.store';
import { COUPON } from '@/lib/data';

export function CouponInput() {
  const couponApplied = useCartStore((s) => s.couponApplied);
  const applyCoupon = useCartStore((s) => s.applyCoupon);
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  if (couponApplied) {
    return (
      <div className="flex items-center gap-2.5 rounded-card border border-sage-200 bg-sage-50 px-5 py-4 text-[0.9375rem] font-semibold text-sage-700">
        <Check size={17} strokeWidth={2.5} />
        {COUPON.code} applied — {COUPON.percent}% off
      </div>
    );
  }

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (code.trim().toUpperCase() === COUPON.code) {
            setError('');
            applyCoupon();
          } else {
            setError('That code isn’t valid. Try OTTEEZ15.');
          }
        }}
        className="flex items-center gap-2 rounded-pill border border-dashed border-terracotta-300 bg-terracotta-50/60 p-1.5 pl-5"
      >
        <BadgePercent size={17} strokeWidth={2} className="flex-none text-terracotta-600" />
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Coupon code"
          aria-label="Coupon code"
          className="min-w-0 flex-1 bg-transparent text-[0.9375rem] uppercase outline-none placeholder:normal-case placeholder:text-ink-400"
        />
        <button
          type="submit"
          className="flex-none rounded-pill bg-terracotta-500 px-5 py-2.5 text-sm font-semibold text-invert-fg transition-colors hover:bg-terracotta-600"
        >
          Apply
        </button>
      </form>
      {error && <p className="mt-2 pl-5 text-sm text-terracotta-700">{error}</p>}
    </div>
  );
}
