import Link from 'next/link';
import {
  ChevronRight,
  CreditCard,
  Heart,
  HelpCircle,
  LogOut,
  MapPin,
  Package,
  Scale,
} from 'lucide-react';
import { ORDERS } from '@/lib/data';
import { formatNaira } from '@/lib/format';
import { OrderRow } from '@/components/account/OrderRow';
import { PageHeader } from '@/components/ui/PageHeader';

export const metadata = { title: 'My account' };

const ACCOUNT_LINKS = [
  { label: 'Saved addresses', description: '2 delivery addresses', href: '/account', icon: MapPin },
  { label: 'Payment methods', description: 'Card, transfer, USSD', href: '/account', icon: CreditCard },
  { label: 'My wishlist', description: 'Pieces you saved', href: '/wishlist', icon: Heart },
  { label: 'FAQs', description: 'Delivery, sizing, returns', href: '/faq', icon: HelpCircle },
  { label: 'Policies', description: 'Privacy, terms, returns', href: '/policies', icon: Scale },
];

export default function AccountPage() {
  const lifetimeSpend = ORDERS.reduce((sum, o) => sum + o.total, 0);

  return (
    <>
      <PageHeader eyebrow="Account" title="Hello, Amaka" crumbs={[{ label: 'Account' }]} />

      <div className="shell py-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="lg:sticky lg:top-28">
              <div className="rounded-panel bg-surface p-7 shadow-card">
                <div className="flex items-center gap-4">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-terracotta-100 font-display text-2xl text-terracotta-700">
                    A
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-ink-900">Amaka Obi</p>
                    <p className="truncate text-sm text-ink-500">amaka.obi@email.com</p>
                  </div>
                </div>

                <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-line pt-6">
                  <div>
                    <dt className="text-sm text-ink-500">Orders</dt>
                    <dd className="mt-1 font-display text-2xl text-ink-900">{ORDERS.length}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-ink-500">Spent</dt>
                    <dd className="mt-1 font-display text-2xl text-ink-900">
                      {formatNaira(lifetimeSpend)}
                    </dd>
                  </div>
                </dl>
              </div>

              <nav aria-label="Account" className="mt-6 overflow-hidden rounded-card bg-surface shadow-card">
                <ul className="divide-y divide-line">
                  {ACCOUNT_LINKS.map(({ label, description, href, icon: Icon }) => (
                    <li key={label}>
                      <Link
                        href={href}
                        className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-terracotta-50/60"
                      >
                        <Icon size={18} strokeWidth={1.9} className="flex-none text-terracotta-600" />
                        <span className="min-w-0 flex-1">
                          <span className="block text-[0.9375rem] font-medium text-ink-900">
                            {label}
                          </span>
                          <span className="block text-sm text-ink-500">{description}</span>
                        </span>
                        <ChevronRight size={16} strokeWidth={2} className="flex-none text-ink-300" />
                      </Link>
                    </li>
                  ))}
                  <li>
                    <button
                      type="button"
                      className="flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-terracotta-50/60"
                    >
                      <LogOut size={18} strokeWidth={1.9} className="flex-none text-ink-400" />
                      <span className="flex-1 text-[0.9375rem] font-medium text-ink-700">Log out</span>
                    </button>
                  </li>
                </ul>
              </nav>
            </div>
          </aside>

          <div className="lg:col-span-8 xl:col-span-9">
            <div className="mb-8 flex items-center gap-3">
              <Package size={20} strokeWidth={1.9} className="text-terracotta-600" />
              <h2 className="font-display text-title text-ink-900">Recent orders</h2>
            </div>

            <div className="space-y-5">
              {ORDERS.map((order) => (
                <OrderRow key={order.id} order={order} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
