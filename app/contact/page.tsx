'use client';

import { useState } from 'react';
import { MessageCircle, Mail, MapPin } from 'lucide-react';
import { BackBar } from '@/components/navigation/BackBar';
import { FormField } from '@/components/checkout/FormField';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <div>
      <BackBar title="Contact Us" />

      <ContactRow icon={MessageCircle}>+234 800 000 0000 (WhatsApp)</ContactRow>
      <ContactRow icon={Mail}>hello@otteezcollections.com</ContactRow>
      <ContactRow icon={MapPin}>Lagos, Nigeria</ContactRow>

      <p className="px-[18px] pb-2 pt-[18px] text-[11px] font-semibold text-muted">Send a message</p>
      <div className="px-[18px]">
        {sent ? (
          <p className="rounded-2xl bg-surface p-4 text-center text-[12px] font-semibold text-terracotta-dark">
            Message sent — we&apos;ll reply within one business day.
          </p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <FormField label="Name" value={name} onChange={setName} />
            <FormField label="Email" type="email" value={email} onChange={setEmail} />
            <label className="mb-3 block">
              <span className="text-[10px] font-semibold uppercase tracking-wide text-muted">
                Message
              </span>
              <textarea
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                className="mt-1.5 block w-full resize-none rounded-[20px] border border-line px-4 py-2.5 text-[12px] outline-none focus:border-ink"
              />
            </label>
            <button
              type="submit"
              className="mb-5 mt-1.5 w-full rounded-pill bg-ink py-3 text-[12px] font-bold uppercase tracking-wide text-surface"
            >
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function ContactRow({ icon: Icon, children }: { icon: typeof MessageCircle; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2.5 border-b border-line/70 px-[18px] py-3 text-[12px]">
      <Icon size={17} strokeWidth={2.5} className="text-terracotta flex-none" />
      {children}
    </div>
  );
}
