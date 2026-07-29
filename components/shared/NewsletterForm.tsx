'use client';

import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Shared signup form. `tone` flips it between the light page sections and the
 * dark footer, so both stay in sync as one component.
 */
export function NewsletterForm({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);
  const dark = tone === 'dark';

  if (joined) {
    return (
      <p
        className={cn(
          'flex items-center gap-2 text-[0.9375rem] font-semibold',
          dark ? 'text-invert-accent' : 'text-sage-600'
        )}
      >
        <Check size={18} strokeWidth={2.5} />
        You&apos;re on the list — welcome to Otteez.
      </p>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (email.includes('@')) setJoined(true);
      }}
      className={cn(
        'flex items-center gap-2 rounded-pill border p-1.5 pl-5 transition-colors',
        dark
          ? 'border-invert-fg/20 bg-invert-fg/5 focus-within:border-invert-fg/40'
          : 'border-line bg-surface focus-within:border-ink-900/30'
      )}
    >
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email address"
        aria-label="Email address"
        className={cn(
          'min-w-0 flex-1 bg-transparent text-[0.9375rem] outline-none',
          dark ? 'text-invert-fg placeholder:text-invert-fg/45' : 'placeholder:text-ink-400'
        )}
      />
      <button
        type="submit"
        aria-label="Subscribe"
        className={cn(
          'flex h-11 flex-none items-center gap-2 rounded-pill px-5 text-[0.9375rem] font-semibold transition-all duration-200 ease-smooth active:scale-[0.98]',
          dark
            ? 'bg-invert-fg text-invert hover:bg-invert-accent hover:text-invert'
            : 'bg-ink-900 text-surface hover:bg-ink-800'
        )}
      >
        <span className="hidden sm:inline">Subscribe</span>
        <ArrowRight size={17} strokeWidth={2.5} />
      </button>
    </form>
  );
}
