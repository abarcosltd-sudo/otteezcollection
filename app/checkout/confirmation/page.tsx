import { Check } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';

export const metadata = { title: 'Order confirmed' };

// Reachable directly (e.g. from an email link); the primary flow renders
// this state inline at the end of /checkout so the user never loses cart
// context mid-flow.
export default function CheckoutConfirmationPage() {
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
        <ButtonLink href="/account" size="lg">
          Track my order
        </ButtonLink>
        <ButtonLink href="/catalogue" size="lg" variant="outline">
          Keep shopping
        </ButtonLink>
      </div>
    </div>
  );
}
