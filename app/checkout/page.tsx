'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check } from 'lucide-react';
import { BackBar } from '@/components/navigation/BackBar';
import { StepIndicator } from '@/components/checkout/StepIndicator';
import { PaymentMethodOption } from '@/components/checkout/PaymentMethodOption';
import { FormField } from '@/components/checkout/FormField';
import { useCartStore } from '@/store/cart.store';
import { PRODUCTS } from '@/lib/data';
import { formatNaira } from '@/lib/format';

const STEPS = ['Address', 'Payment', 'Confirm'];
const PAYMENT_METHODS = [
  { id: 'card', label: 'Card / Bank Transfer' },
  { id: 'cod', label: 'Pay on Delivery' },
  { id: 'ussd', label: 'Wallet / USSD' },
];

export default function CheckoutPage() {
  const router = useRouter();
  const lines = useCartStore((s) => s.lines);
  const couponApplied = useCartStore((s) => s.couponApplied);
  const clearCart = useCartStore((s) => s.clearCart);

  const [step, setStep] = useState(0);
  const [placed, setPlaced] = useState(false);
  const [payment, setPayment] = useState('card');
  const [address, setAddress] = useState({ name: '', city: '', state: '', line1: '', phone: '' });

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

  const paymentLabel = PAYMENT_METHODS.find((p) => p.id === payment)?.label ?? '';
  const addressComplete = Object.values(address).every((v) => v.trim().length > 0);

  function placeOrder() {
    // In production: POST once with an idempotency key, write a single
    // `orders` doc server-side, never trust client-submitted totals.
    setPlaced(true);
    clearCart();
  }

  if (placed) {
    return (
      <div>
        <BackBar title="Checkout" fallbackHref="/" />
        <div className="px-8 py-16 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-sage">
            <Check size={26} strokeWidth={3} className="text-surface" />
          </div>
          <p className="mb-2 font-display text-[18px]">Order placed!</p>
          <p className="mb-5 text-[12px] text-muted">
            Confirmation sent to your email. We&apos;ll notify you the moment it ships.
          </p>
          <button
            type="button"
            onClick={() => router.push('/account')}
            className="rounded-pill bg-ink px-[22px] py-3 text-[11.5px] font-bold text-surface"
          >
            Track my order
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <BackBar title="Checkout" fallbackHref="/cart" />
      <StepIndicator steps={STEPS} currentStep={step} />

      {step === 0 && (
        <div className="px-[18px] pt-3">
          <FormField label="Full name" placeholder="Amaka Obi" value={address.name} onChange={(v) => setAddress({ ...address, name: v })} />
          <div className="flex gap-2.5">
            <div className="flex-1">
              <FormField label="City" placeholder="Lagos" value={address.city} onChange={(v) => setAddress({ ...address, city: v })} />
            </div>
            <div className="flex-1">
              <FormField label="State" placeholder="Lagos" value={address.state} onChange={(v) => setAddress({ ...address, state: v })} />
            </div>
          </div>
          <FormField label="Delivery address" placeholder="12 Admiralty Way" value={address.line1} onChange={(v) => setAddress({ ...address, line1: v })} />
          <FormField label="Phone number" placeholder="+234 800 000 0000" value={address.phone} onChange={(v) => setAddress({ ...address, phone: v })} />
        </div>
      )}

      {step === 1 && (
        <div className="px-[18px] pt-3.5">
          {PAYMENT_METHODS.map((pm) => (
            <PaymentMethodOption
              key={pm.id}
              label={pm.label}
              selected={payment === pm.id}
              onSelect={() => setPayment(pm.id)}
            />
          ))}
        </div>
      )}

      {step === 2 && (
        <div className="px-[18px] pt-3.5">
          <p className="mb-2 text-[11px] font-semibold text-muted">Order summary</p>
          {resolvedLines.map(({ line, product }) => (
            <div key={product.id} className="flex justify-between py-1.5 text-[11.5px]">
              <span>
                {product.name} × {line.qty}
              </span>
              <span>{formatNaira(product.price * line.qty)}</span>
            </div>
          ))}
          <div className="mt-2 flex justify-between border-t border-ink pt-2.5 text-[13px] font-bold">
            <span>Order total</span>
            <span>{formatNaira(total)}</span>
          </div>
          <p className="mt-2.5 text-[11px] text-muted">Paying with {paymentLabel}</p>
        </div>
      )}

      <div className="mx-[18px] mb-2 mt-5 flex gap-2.5">
        {step > 0 && (
          <button
            type="button"
            onClick={() => setStep(step - 1)}
            className="flex-1 rounded-pill border border-ink py-3 text-[11.5px] font-semibold uppercase"
          >
            Back
          </button>
        )}
        {step < 2 && (
          <button
            type="button"
            disabled={step === 0 && !addressComplete}
            onClick={() => setStep(step + 1)}
            className="flex-1 rounded-pill bg-ink py-3 text-[11.5px] font-bold uppercase text-surface disabled:opacity-40"
          >
            Next
          </button>
        )}
        {step === 2 && (
          <button
            type="button"
            onClick={placeOrder}
            className="flex-1 rounded-pill bg-terracotta py-3 text-[11.5px] font-bold uppercase text-surface"
          >
            Place Order
          </button>
        )}
      </div>
    </div>
  );
}
