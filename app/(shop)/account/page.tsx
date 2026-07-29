import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { ORDERS } from '@/lib/data';
import { OrderRow } from '@/components/account/OrderRow';

const LINKS = [
  { label: 'My Wishlist', href: '/wishlist' },
  { label: 'Saved Addresses', href: '/account' },
  { label: 'Payment Methods', href: '/account' },
  { label: 'FAQs', href: '/faq' },
  { label: 'Policies', href: '/policies' },
];

export default function AccountPage() {
  return (
    <div>
      <div className="flex items-center gap-3 px-[18px] py-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface font-display text-base text-terracotta">
          A
        </div>
        <div>
          <div className="text-[14px] font-bold">Amaka Obi</div>
          <div className="text-[10.5px] text-muted">amaka.obi@email.com</div>
        </div>
      </div>

      <p className="px-[18px] pb-2 text-[11px] font-semibold tracking-wide text-muted">
        Recent orders
      </p>
      {ORDERS.map((o) => (
        <OrderRow key={o.id} order={o} />
      ))}

      <div className="mt-1.5">
        {LINKS.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="flex justify-between border-b border-line/70 px-[18px] py-3.5 text-[12.5px]"
          >
            {link.label}
            <ChevronRight size={15} className="text-ink/40" />
          </Link>
        ))}
        <button className="flex w-full justify-between px-[18px] py-3.5 text-left text-[12.5px]">
          Log Out
          <ChevronRight size={15} className="text-ink/40" />
        </button>
      </div>
    </div>
  );
}
