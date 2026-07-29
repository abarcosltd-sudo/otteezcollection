import { notFound } from 'next/navigation';
import { BackBar } from '@/components/navigation/BackBar';
import { ORDERS } from '@/lib/data';
import { formatNaira } from '@/lib/format';

const STEP_LABELS = ['Order placed', 'Processing', 'Shipped', 'Out for delivery', 'Delivered'];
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

  return (
    <div>
      <BackBar title="Track Order" fallbackHref="/account" />
      <div className="px-[18px] pb-1 pt-1">
        <p className="text-[11px] text-muted">
          Order #{order.id} · {order.date}
        </p>
        <p className="my-1.5 font-display text-[17px]">{formatNaira(order.total)}</p>
      </div>

      <div className="px-[18px] pb-5 pt-2.5">
        {STEP_LABELS.map((label, i) => {
          const done = i < doneCount;
          const hasLine = i < STEP_LABELS.length - 1;
          return (
            <div key={label} className="flex gap-3">
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-[22px] w-[22px] items-center justify-center rounded-full ${
                    done ? 'bg-sage' : 'bg-[#e8dfc8]'
                  }`}
                >
                  {done && (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff8ec" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  )}
                </div>
                {hasLine && (
                  <div className={`min-h-[26px] w-0.5 flex-1 ${i < doneCount - 1 ? 'bg-sage' : 'bg-[#e8dfc8]'}`} />
                )}
              </div>
              <div className="pb-[22px]">
                <div className={`text-[12.5px] ${done ? 'font-bold' : 'font-normal text-ink/45'}`}>
                  {label}
                </div>
                {done && <div className="mt-0.5 text-[10.5px] text-muted">{order.date}</div>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
