import type { Metadata, Viewport } from 'next';
import { Caprasimo, Figtree } from 'next/font/google';
import { SiteHeader } from '@/components/navigation/SiteHeader';
import { SiteFooter } from '@/components/navigation/SiteFooter';
import { ThemeProvider, THEME_BOOT_SCRIPT } from '@/components/theme/ThemeProvider';
import { ToastProvider } from '@/components/ui/Toast';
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
  metadataBase: new URL('https://otteezcollections.com'),
  title: {
    default: 'Otteez Collections — Nigerian Fashion & Lifestyle',
    template: '%s · Otteez Collections',
  },
  description:
    'Stylish, high-quality, affordable Nigerian fashion — occasion wear, corporate wear, bags, footwear, and watches. Delivered nationwide.',
  openGraph: {
    type: 'website',
    siteName: 'Otteez Collections',
    title: 'Otteez Collections — Nigerian Fashion & Lifestyle',
    description:
      'Stylish, high-quality, affordable Nigerian fashion — occasion wear, corporate wear, bags, footwear, and watches.',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f4ead9' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1714' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${caprasimo.variable} ${figtree.variable}`} suppressHydrationWarning>
      <head>
        {/* Runs before paint so the stored theme is applied without a flash. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
      </head>
      <body className="flex min-h-dvh flex-col bg-canvas font-body text-ink-900">
        <ThemeProvider>
          <ToastProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-pill focus:bg-invert focus:px-5 focus:py-3 focus:text-invert-fg"
            >
              Skip to content
            </a>
            <SiteHeader />
            <main id="main" className="flex-1">
              {children}
            </main>
            <SiteFooter />
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
