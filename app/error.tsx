'use client';

import { AlertTriangle } from 'lucide-react';
import { Button, ButtonLink } from '@/components/ui/Button';

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="shell flex flex-col items-center py-28 text-center lg:py-40">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-terracotta-50 text-terracotta-600">
        <AlertTriangle size={28} strokeWidth={1.75} />
      </span>
      <h1 className="mt-8 font-display text-headline text-ink-900">Something went wrong</h1>
      <p className="mt-4 max-w-md text-lg text-ink-600">
        That didn&apos;t load correctly. Give it another try — if it keeps happening, let us know.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Button size="lg" onClick={reset}>
          Try again
        </Button>
        <ButtonLink href="/contact" size="lg" variant="outline">
          Contact support
        </ButtonLink>
      </div>
    </div>
  );
}
