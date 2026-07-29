import { notFound } from 'next/navigation';
import { Check, MapPin } from 'lucide-react';
import { ORDERS, PRODUCTS } from '@/lib/data';
import { formatNaira } from '@/lib/format';
import { PageHeader } from '@/components/ui/PageHeader';
import { ProductImage } from '@/components/product/ProductImage';
import { ButtonLink } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const STEPS = [
  { label: 'Order placed', detail: 'We received your order and payment.' },
  { label: 'Processing', detail: 'Your items are being picked and packed.' },
  { label: 'Shipped', detail: 'Handed to our logistics partner.' },
  { label: 'Out for delivery', detail: 'The courier is on the way to you.' },
  { label: 'Delivered', detail: 'Signed for at the delivery address.' },
];

const STATUS_INDEX: Record<string, number> = {
  placed: 0,
  processing: 1,
  shipped: 2,
  out_for_delivery: 3,
  delivered: 4,
};

export function generateStaticParams() {
  return ORDERS.map((o) => ({ orderId: o.id }));
}

export default async function OrderTrackingPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = await params;
  const order = ORDERS.find((o) => o.id === orderId);
  if (!order) notFound();

  // NOTE: per the architecture blueprint, this screen is the one exception
  // that should use a realtime Firestore onSnapshot listener in production
  // (status can change while the screen is open) rather than a cached fetch.
  const doneCount = STATUS_INDEX[order.status] + 1;
  const currentStep = STEPS[doneCount - 1];

  return (
    <>
      <PageHeader
        eyebrow={`Order #${order.id}`}
        title={currentStep.label}
        description={currentStep.detail}
        crumbs={[{ label: 'Account', href: '/account' }, { label: `Order ${order.id}` }]}
      />

      <div className="shell py-12 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="mb-8 font-display text-title text-ink-900">Delivery progress</h2>

            <ol className="relative">
              {STEPS.map((step, i) => {
                const done = i < doneCount;
                const isCurrent = i === doneCount - 1;
                const hasLine = i < STEPS.length - 1;

                return (
                  <li key={step.label} className="flex gap-5">
                    <div className="flex flex-col items-center">
                      <span
                        className={cn(
                          'flex h-9 w-9 flex-none items-center justify-center rounded-full transition-colors',
                          done ? 'bg-sage-500 text-invert-fg' : 'bg-ink-100 text-ink-400',
                          isCurrent && 'ring-4 ring-sage-100'
                        )}
                      >
                        {done ? (
                          <Check size={17} strokeWidth={3} />
                        ) : (
                          <span className="h-2 w-2 rounded-full bg-current" />
                        )}
                      </span>
                      {hasLine && (
                        <span
                          className={cn(
                            'w-0.5 flex-1 rounded-pill',
                            i < doneCount - 1 ? 'bg-sage-500' : 'bg-ink-100'
                          )}
                        />
                      )}
                    </div>

                    <div className={cn('pb-10', !hasLine && 'pb-0')}>
                      <p
                        className={cn(
                          'font-semibold',
                          done ? 'text-ink-900' : 'text-ink-400'
                        )}
                      >
                        {step.label}
                      </p>
                      <p className="mt-1 text-[0.9375rem] text-ink-500">{step.detail}</p>
                      {done && <p className="mt-1.5 text-sm text-ink-400">{order.date}</p>}
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="mt-4 flex items-start gap-3 rounded-card bg-surface p-6 shadow-card">
              <MapPin size={18} strokeWidth={1.9} className="mt-0.5 flex-none text-terracotta-600" />
              <div>
                <p className="font-semibold text-ink-900">Delivering to</p>
                <p className="mt-1 text-[0.9375rem] leading-relaxed text-ink-600">
                  Amaka Obi
                  <br />
                  12 Admiralty Way, Lekki Phase 1
                  <br />
                  Lagos, Nigeria
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-panel bg-surface p-7 shadow-card lg:sticky lg:top-28">
              <h2 className="font-display text-2xl text-ink-900">Items in this order</h2>

              <ul className="mt-6 divide-y divide-line">
                {order.lines.map((line) => {
                  const product = PRODUCTS.find((p) => p.id === line.productId);
                  return (
                    <li key={line.productId} className="flex gap-4 py-5 first:pt-0">
                      {product && (
                        <ProductImage
                          product={product}
                          motifScale={0.85}
                          className="h-20 w-16 flex-none rounded-xl"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="font-medium leading-snug text-ink-900">{line.name}</p>
                        <p className="mt-1 text-sm text-ink-500">{line.variantLabel}</p>
                        <p className="mt-1 text-sm text-ink-500">Qty {line.qty}</p>
                      </div>
                      <p className="flex-none font-semibold text-ink-900">
                        {formatNaira(line.priceAtPurchase * line.qty)}
                      </p>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 flex items-baseline justify-between border-t border-line-strong pt-5">
                <span className="font-semibold text-ink-900">Order total</span>
                <span className="font-display text-2xl text-ink-900">
                  {formatNaira(order.total)}
                </span>
              </div>

              <ButtonLink href="/contact" variant="outline" fullWidth className="mt-7">
                Need help with this order?
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
