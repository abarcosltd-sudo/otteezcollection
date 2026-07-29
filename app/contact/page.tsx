'use client';

import { useState } from 'react';
import { Check, Clock, Mail, MapPin, MessageCircle } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { FormField, TextAreaField } from '@/components/checkout/FormField';
import { Button } from '@/components/ui/Button';

const CHANNELS = [
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+234 800 000 0000',
    note: 'Fastest reply, 9am–6pm WAT',
  },
  { icon: Mail, label: 'Email', value: 'hello@otteezcollections.com', note: 'Within one business day' },
  { icon: MapPin, label: 'Studio', value: 'Lagos, Nigeria', note: 'Visits by appointment' },
  { icon: Clock, label: 'Opening hours', value: 'Mon–Sat, 9am–6pm', note: 'Closed on public holidays' },
];

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="We'd love to hear from you"
        description="Questions about sizing, an order, or a bulk enquiry? Reach us however suits you."
        crumbs={[{ label: 'Contact' }]}
      />

      <div className="shell py-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <ul className="space-y-4">
              {CHANNELS.map(({ icon: Icon, label, value, note }) => (
                <li key={label} className="flex gap-4 rounded-card bg-surface p-6 shadow-card">
                  <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-terracotta-50 text-terracotta-600">
                    <Icon size={19} strokeWidth={1.9} />
                  </span>
                  <div className="min-w-0">
                    <p className="eyebrow text-ink-400">{label}</p>
                    <p className="mt-1.5 break-words font-medium text-ink-900">{value}</p>
                    <p className="mt-0.5 text-sm text-ink-500">{note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-panel bg-surface p-8 shadow-card lg:p-10">
              <h2 className="font-display text-title text-ink-900">Send us a message</h2>
              <p className="mt-2 text-ink-600">
                Fill this in and we&apos;ll reply within one business day.
              </p>

              {sent ? (
                <div className="mt-8 flex items-start gap-3 rounded-card bg-sage-50 p-6">
                  <Check size={20} strokeWidth={2.5} className="mt-0.5 flex-none text-sage-600" />
                  <div>
                    <p className="font-semibold text-sage-700">Message sent</p>
                    <p className="mt-1 text-[0.9375rem] text-ink-600">
                      Thanks {name.split(' ')[0] || 'for reaching out'} — we&apos;ll be in touch at{' '}
                      {email} shortly.
                    </p>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                  className="mt-8 grid gap-5 sm:grid-cols-2"
                >
                  <FormField label="Name" placeholder="Amaka Obi" value={name} onChange={setName} />
                  <FormField
                    label="Email"
                    type="email"
                    placeholder="you@email.com"
                    value={email}
                    onChange={setEmail}
                  />
                  <TextAreaField
                    label="Message"
                    placeholder="Tell us what you need help with…"
                    value={message}
                    onChange={setMessage}
                    className="sm:col-span-2"
                  />
                  <Button type="submit" size="lg" className="sm:col-span-2 sm:justify-self-start sm:px-12">
                    Send message
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
