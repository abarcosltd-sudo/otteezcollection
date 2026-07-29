import Link from 'next/link';
import { Facebook, Instagram, Mail, MapPin, MessageCircle, Twitter } from 'lucide-react';
import { CATEGORIES } from '@/lib/data';
import { NewsletterForm } from '@/components/shared/NewsletterForm';

const COLUMNS = [
  {
    title: 'Shop',
    links: [
      { label: 'All products', href: '/catalogue' },
      ...CATEGORIES.map((c) => ({ label: c, href: `/catalogue?category=${c}` })),
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Otteez', href: '/about' },
      { label: 'Journal', href: '/blog' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'FAQs', href: '/faq' },
      { label: 'Shipping & returns', href: '/policies' },
      { label: 'Track your order', href: '/account' },
      { label: 'Wishlist', href: '/wishlist' },
    ],
  },
];

const SOCIALS = [
  { label: 'Instagram', icon: Instagram },
  { label: 'Facebook', icon: Facebook },
  { label: 'Twitter', icon: Twitter },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-invert text-invert-fg">
      <div className="shell py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <span className="font-display text-3xl text-invert-accent">Otteez</span>
            <p className="mt-4 max-w-sm text-[0.9375rem] leading-relaxed text-invert-fg/65">
              A modern Nigerian fashion and lifestyle brand — style, comfort and
              affordable elegance for everyday life and special occasions.
            </p>

            <ul className="mt-7 space-y-3 text-[0.9375rem] text-invert-fg/70">
              <li className="flex items-center gap-3">
                <MessageCircle size={17} strokeWidth={2} className="flex-none text-invert-accent" />
                +234 800 000 0000
              </li>
              <li className="flex items-center gap-3">
                <Mail size={17} strokeWidth={2} className="flex-none text-invert-accent" />
                hello@otteezcollections.com
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={17} strokeWidth={2} className="flex-none text-invert-accent" />
                Lagos, Nigeria
              </li>
            </ul>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title} className="lg:col-span-2">
              <h3 className="eyebrow mb-5 text-invert-fg/45">{col.title}</h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[0.9375rem] text-invert-fg/70 transition-colors hover:text-invert-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="lg:col-span-2">
            <h3 className="eyebrow mb-5 text-invert-fg/45">Newsletter</h3>
            <p className="mb-5 text-[0.9375rem] leading-relaxed text-invert-fg/65">
              Early access to drops, styling notes, and members-only offers.
            </p>
            <NewsletterForm tone="dark" />
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-invert-fg/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-invert-fg/50">
            © {new Date().getFullYear()} Otteez Collections. All rights reserved.
          </p>

          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2">
              {SOCIALS.map(({ label, icon: Icon }) => (
                <span
                  key={label}
                  aria-label={label}
                  title={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-invert-fg/15 text-invert-fg/60 transition-colors hover:border-invert-accent hover:text-invert-accent"
                >
                  <Icon size={16} strokeWidth={2} />
                </span>
              ))}
            </div>
            <span aria-hidden className="hidden h-5 w-px bg-invert-fg/15 sm:block" />
            <div className="flex flex-wrap items-center gap-2 text-[0.6875rem] font-semibold uppercase tracking-wider text-invert-fg/45">
              {['Card', 'Transfer', 'USSD', 'Pay on delivery'].map((m) => (
                <span key={m} className="rounded border border-invert-fg/15 px-2 py-1">
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
