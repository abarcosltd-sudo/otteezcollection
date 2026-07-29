import Link from 'next/link';
import { Check } from 'lucide-react';

// Reachable directly (e.g. from an email link); the primary flow renders
// this state inline at the end of /checkout so the user never loses cart
// context mid-flow.
export default function CheckoutConfirmationPage() {
  return (
    <div className="px-8 py-16 text-center">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-sage">
        <Check size={26} strokeWidth={3} className="text-surface" />
      </div>
      <p className="mb-2 font-display text-[18px]">Order placed!</p>
      <p className="mb-5 text-[12px] text-muted">
        Confirmation sent to your email. We&apos;ll notify you the moment it ships.
      </p>
      <Link
        href="/account"
        className="inline-block rounded-pill bg-ink px-[22px] py-3 text-[11.5px] font-bold text-surface"
      >
        Track my order
      </Link>
    </div>
  );
}
