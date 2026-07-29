'use client';

import { useState } from 'react';

export function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  return (
    <div className="mx-4 rounded-card bg-surface p-[18px] text-center">
      <div className="mb-1 font-display text-[15px]">Join the Otteez list</div>
      <p className="mb-3 text-[11px] text-muted">
        Early access to drops, styling notes, and members-only offers.
      </p>
      {joined ? (
        <p className="text-[11.5px] font-semibold text-terracotta-dark">You&apos;re on the list.</p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (email.includes('@')) setJoined(true);
          }}
          className="flex overflow-hidden rounded-pill border border-line"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="flex-1 bg-transparent px-3.5 py-2.5 text-[11px] text-ink outline-none placeholder:text-ink/40"
          />
          <button type="submit" className="bg-ink px-4 py-2.5 text-[10.5px] font-semibold text-surface">
            Join
          </button>
        </form>
      )}
    </div>
  );
}
