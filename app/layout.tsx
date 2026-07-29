import type { Metadata } from 'next';
import { Caprasimo, Figtree } from 'next/font/google';
import './globals.css';

const caprasimo = Caprasimo({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-caprasimo',
  display: 'swap',
});

const figtree = Figtree({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-figtree',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Otteez Collections — Nigerian Fashion & Lifestyle',
    template: '%s · Otteez Collections',
  },
  description:
    'Stylish, high-quality, affordable Nigerian fashion — occasion wear, corporate wear, bags, footwear, and watches.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${caprasimo.variable} ${figtree.variable}`}>
      <body className="font-body">
        <div className="app-frame flex flex-col">{children}</div>
      </body>
    </html>
  );
}
