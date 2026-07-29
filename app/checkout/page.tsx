'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Check,
  CreditCard,
  Lock,
  Smartphone,
} from 'lucide-react';
import { StepIndicator } from '@/components/checkout/StepIndicator';
import { PaymentMethodOption } from '@/components/checkout/PaymentMethodOption';
import { FormField } from '@/components/checkout/FormField';
import { OrderSummary } from '@/components/cart/OrderSummary';
import { Button, ButtonLink } from '@/components/ui/Button';
import { ProductImage } from '@/components/product/ProductImage';
import { EmptyState } from '@/components/ui/EmptyState';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { useCartTotals } from '@/lib/cart';
import { useCartStore } from '@/store/cart.store';
import { formatNaira } from '@/lib/format';

const STEPS = ['Address', 'Payment', 'Confirm'];

const PAYMENT_METHODS = [
  {
    id: 'card',
    label: 'Card or bank transfer',
    description: 'Visa, Mastercard, Verve, or direct transfer',
    icon: CreditCard,
  },
  {
    id: 'cod',
    label: 'Pay on delivery',
    description: 'Cash or transfer when it arrives — Lagos only',
    icon: Banknote,
  },
  { id: 'ussd', label: 'Wallet / USSD', description: 'Pay from your bank app or USSD code', icon: Smartphone },
];

export default function CheckoutPage() {
  const router = useRouter();
  const clearCart = useCartStore((s) => s.clearCart);
  const { resolved, subtotal, discount, shipping, total, freeShippingGap, hydrated } =
    useCartTotals();

  const [step, setStep] = useState(0);
  const [placed, setPlaced] = useState(false);
  const [payment, setPayment] = useState('card');
  const [address, setAddress] = useState({ name: '', city: '', state: '', line1: '', phone: '' });

  const paymentLabel = PAYMENT_METHODS.find((p) => p.id === payment)?.label ?? '';
  const addressComplete = Object.values(address).every((v) => v.trim().length > 0);

  function placeOrder() {
    // In production: POST once with an idempotency key, write a single
    // `orders` doc server-side, never trust client-submitted totals.
    setPlaced(true);
    clearCart();
  }

  if (placed) {
    return <OrderPlaced onTrack={() => router.push('/account')} />;
  }

  // Hold back the empty state until the persisted cart has rehydrated,
  // otherwise a customer with items sees "nothing to check out" first.
  if (!hydrated) {
    return (
      <div className="shell py-20">
        <div className="skeleton mx-auto h-64 max-w-3xl rounded-panel" />
      </div>
    );
  }

  if (resolved.length === 0) {
    return (
      <div className="shell py-20">
        <EmptyState
          title="Nothing to check out"
          description="Your cart is empty — add a few pieces and come back."
          ctaLabel="Browse the catalogue"
          ctaHref="/catalogue"
        />
      </div>
    );
  }

  return (
    <>
      <div className="border-b border-line">
        <div className="shell py-5">
          <Breadcrumbs items={[{ label: 'Cart', href: '/cart' }, { label: 'Checkout' }]} />
        </div>
      </div>

      <div className="shell py-12 lg:py-16">
        <h1 className="font-display text-headline text-ink-900">Checkout</h1>

        <div className="mt-10 max-w-2xl">
          <StepIndicator steps={STEPS} currentStep={step} />
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            {step === 0 && (
              <section aria-label="Delivery address">
                <h2 className="font-display text-title text-ink-900">Delivery address</h2>
                <p className="mt-2 text-ink-600">Where should we send this order?</p>

                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  <FormField
                    label="Full name"
                    placeholder="Amaka Obi"
                    value={address.name}
                    onChange={(v) => setAddress({ ...address, name: v })}
                    className="sm:col-span-2"
                  />
                  <FormField
                    label="Delivery address"
                    placeholder="12 Admiralty Way, Lekki Phase 1"
                    value={address.line1}
                    onChange={(v) => setAddress({ ...address, line1: v })}
                    className="sm:col-span-2"
                  />
                  <FormField
                    label="City"
                    placeholder="Lagos"
                    value={address.city}
                    onChange={(v) => setAddress({ ...address, city: v })}
                  />
                  <FormField
                    label="State"
                    placeholder="Lagos"
                    value={address.state}
                    onChange={(v) => setAddress({ ...address, state: v })}
                  />
                  <FormField
                    label="Phone number"
                    type="tel"
                    placeholder="+234 800 000 0000"
                    value={address.phone}
                    onChange={(v) => setAddress({ ...address, phone: v })}
                    hint="We'll only use this for delivery updates."
                    className="sm:col-span-2"
                  />
                </div>
              </section>
            )}

            {step === 1 && (
              <section aria-label="Payment method">
                <h2 className="font-display text-title text-ink-900">Payment method</h2>
                <p className="mt-2 text-ink-600">Choose how you&apos;d like to pay.</p>

                <div className="mt-8 space-y-3">
                  {PAYMENT_METHODS.map((pm) => (
                    <PaymentMethodOption
                      key={pm.id}
                      label={pm.label}
                      description={pm.description}
                      icon={pm.icon}
                      selected={payment === pm.id}
                      onSelect={() => setPayment(pm.id)}
                    />
                  ))}
                </div>

                <p className="mt-6 flex items-center gap-2 text-sm text-ink-500">
                  <Lock size={15} strokeWidth={2} />
                  Payment details are handled by our payment provider — we never store your card.
                </p>
              </section>
            )}

            {step === 2 && (
              <section aria-label="Review order">
                <h2 className="font-display text-title text-ink-900">Review your order</h2>
                <p className="mt-2 text-ink-600">Check everything looks right before you place it.</p>

                <ul className="mt-8 divide-y divide-line rounded-panel bg-surface p-7 shadow-card">
                  {resolved.map(({ line, product }) => (
                    <li key={product.id} className="flex gap-4 py-5 first:pt-0 last:pb-0">
                      <ProductImage
                        product={product}
                        motifScale={0.85}
                        className="h-20 w-16 flex-none rounded-xl"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-medium leading-snug text-ink-900">{product.name}</p>
                        <p className="mt-1 text-sm text-ink-500">
                          {[line.size, line.color].filter(Boolean).join(' · ')}
                        </p>
                        <p className="mt-1 text-sm text-ink-500">Qty {line.qty}</p>
                      </div>
                      <p className="flex-none font-semibold text-ink-900">
                        {formatNaira(product.price * line.qty)}
                      </p>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <ReviewBlock title="Delivering to" onEdit={() => setStep(0)}>
                    {address.name}
                    <br />
                    {address.line1}
                    <br />
                    {address.city}, {address.state}
                    <br />
                    {address.phone}
                  </ReviewBlock>
                  <ReviewBlock title="Paying with" onEdit={() => setStep(1)}>
                    {paymentLabel}
                  </ReviewBlock>
                </div>
              </section>
            )}

            <div className="mt-10 flex flex-wrap gap-3">
              {step > 0 && (
                <Button variant="outline" size="lg" onClick={() => setStep(step - 1)}>
                  <ArrowLeft size={17} strokeWidth={2.25} />
                  Back
                </Button>
              )}
              {step < 2 ? (
                <Button
                  size="lg"
                  disabled={step === 0 && !addressComplete}
                  onClick={() => setStep(step + 1)}
                  className="flex-1 sm:flex-none sm:min-w-[14rem]"
                >
                  Continue
                  <ArrowRight size={17} strokeWidth={2.25} />
                </Button>
              ) : (
                <Button
                  variant="accent"
                  size="lg"
                  onClick={placeOrder}
                  className="flex-1 sm:flex-none sm:min-w-[16rem]"
                >
                  Place order · {formatNaira(total)}
                </Button>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <OrderSummary
                subtotal={subtotal}
                discount={discount}
                shipping={shipping}
                total={total}
                freeShippingGap={freeShippingGap}
              >
                <Link
                  href="/cart"
                  className="mt-6 block text-center text-sm font-semibold text-terracotta-700 underline-offset-4 hover:underline"
                >
                  Edit your cart
                </Link>
              </OrderSummary>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function ReviewBlock({
  title,
  onEdit,
  children,
}: {
  title: string;
  onEdit: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-card bg-surface p-6 shadow-card">
      <div className="flex items-center justify-between gap-4">
        <h3 className="eyebrow text-ink-400">{title}</h3>
        <button
          type="button"
          onClick={onEdit}
          className="text-sm font-semibold text-terracotta-700 underline-offset-4 hover:underline"
        >
          Edit
        </button>
      </div>
      <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-700">{children}</p>
    </div>
  );
}

function OrderPlaced({ onTrack }: { onTrack: () => void }) {
  return (
    <div className="shell py-24 text-center lg:py-32">
      <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-sage-500 text-invert-fg">
        <Check size={36} strokeWidth={3} />
      </span>
      <h1 className="mt-8 font-display text-headline text-ink-900">Order placed</h1>
      <p className="mx-auto mt-4 max-w-md text-lg text-ink-600">
        A confirmation is on its way to your email. We&apos;ll notify you the moment it ships.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Button size="lg" onClick={onTrack}>
          Track my order
        </Button>
        <ButtonLink href="/catalogue" size="lg" variant="outline">
          Keep shopping
        </ButtonLink>
      </div>
    </div>
  );
}
