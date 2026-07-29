'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ChevronDown, Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
import { useCartHydrated, useWishlistHydrated } from '@/lib/hydration';
import { CATEGORIES } from '@/lib/data';
import { useCartStore } from '@/store/cart.store';
import { useWishlistStore } from '@/store/wishlist.store';
import { cn } from '@/lib/utils';

const PRIMARY_NAV = [
  { label: 'Shop', href: '/catalogue', hasMenu: true },
  { label: 'Journal', href: '/blog', hasMenu: false },
  { label: 'About', href: '/about', hasMenu: false },
  { label: 'Contact', href: '/contact', hasMenu: false },
] as const;

const CATEGORY_BLURB: Record<string, string> = {
  Women: 'Occasion wear, sets & tailoring',
  Men: 'Kaftans, agbada & corporate',
  Footwear: 'Sandals, slides & everyday flats',
  Bags: 'Totes, leather & carry',
  Watches: 'Minimal dials & leather straps',
};

const SUPPORT_LINKS = [
  { label: 'FAQs', href: '/faq' },
  { label: 'Policies', href: '/policies' },
  { label: 'Track an order', href: '/account' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [query, setQuery] = useState('');
  const shopTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cartCount = useCartStore((s) => s.lines.reduce((n, l) => n + l.qty, 0));
  const wishlistCount = useWishlistStore((s) => s.productIds.length);
  const cartReady = useCartHydrated();
  const wishlistReady = useWishlistHydrated();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Any navigation closes whatever was open.
  useEffect(() => {
    setMenuOpen(false);
    setShopOpen(false);
  }, [pathname]);

  // Lock background scroll while the mobile drawer is up.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setMenuOpen(false);
      setShopOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
  }

  // Small delay on close so the pointer can travel from trigger to panel.
  function openShop() {
    if (shopTimer.current) clearTimeout(shopTimer.current);
    setShopOpen(true);
  }

  function closeShop() {
    if (shopTimer.current) clearTimeout(shopTimer.current);
    shopTimer.current = setTimeout(() => setShopOpen(false), 120);
  }

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href.split('?')[0]);

  return (
    <>
      <AnnouncementBar />

      <header
        className={cn(
          'sticky top-0 z-40 transition-all duration-300 ease-smooth',
          scrolled
            ? 'glass rounded-none border-x-0 border-t-0 shadow-header'
            : 'border-b border-transparent bg-canvas'
        )}
      >
        <div className="shell flex h-header items-center gap-4">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className="-ml-2 flex h-10 w-10 items-center justify-center rounded-full text-ink-800 transition-colors hover:bg-ink-900/[0.06] lg:hidden"
          >
            <Menu size={20} strokeWidth={2} />
          </button>

          <Link
            href="/"
            className="font-display text-2xl leading-none text-terracotta-600 transition-opacity hover:opacity-80 lg:text-[1.75rem]"
          >
            Otteez
          </Link>

          <nav aria-label="Primary" className="ml-8 hidden items-center gap-1 lg:flex">
            {PRIMARY_NAV.map((item) =>
              item.hasMenu ? (
                <div key={item.label} onMouseEnter={openShop} onMouseLeave={closeShop} className="relative">
                  <Link
                    href={item.href}
                    onFocus={openShop}
                    aria-expanded={shopOpen}
                    className={cn(
                      'flex items-center gap-1 rounded-pill px-3.5 py-2 text-[0.9375rem] font-medium transition-colors',
                      isActive(item.href)
                        ? 'text-terracotta-700'
                        : 'text-ink-800 hover:text-terracotta-700'
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      size={15}
                      strokeWidth={2.25}
                      className={cn('transition-transform duration-200', shopOpen && 'rotate-180')}
                    />
                  </Link>
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    'rounded-pill px-3.5 py-2 text-[0.9375rem] font-medium transition-colors',
                    isActive(item.href) ? 'text-terracotta-700' : 'text-ink-800 hover:text-terracotta-700'
                  )}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <form
            onSubmit={submitSearch}
            role="search"
            className="ml-auto hidden max-w-xs flex-1 items-center gap-2 rounded-pill border border-line bg-surface/70 px-4 py-2.5 transition-colors focus-within:border-ink-900/30 focus-within:bg-surface md:flex"
          >
            <Search size={16} strokeWidth={2.25} className="flex-none text-ink-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products"
              aria-label="Search products"
              className="w-full bg-transparent text-sm outline-none placeholder:text-ink-400"
            />
          </form>

          <div className="ml-auto flex items-center gap-1 md:ml-0">
            <Link
              href="/search"
              aria-label="Search"
              className="flex h-10 w-10 items-center justify-center rounded-full text-ink-800 transition-colors hover:bg-ink-900/[0.06] md:hidden"
            >
              <Search size={19} strokeWidth={2} />
            </Link>
            <IconLink href="/wishlist" label="Wishlist" count={wishlistCount} ready={wishlistReady}>
              <Heart size={19} strokeWidth={2} />
            </IconLink>
            <IconLink href="/cart" label="Cart" count={cartCount} ready={cartReady}>
              <ShoppingBag size={19} strokeWidth={2} />
            </IconLink>
            <IconLink href="/account" label="Account" className="hidden sm:flex">
              <User size={19} strokeWidth={2} />
            </IconLink>
            <ThemeToggle className="ml-2 hidden lg:inline-flex" />
          </div>
        </div>

        {/* Desktop shop dropdown */}
        <div
          onMouseEnter={openShop}
          onMouseLeave={closeShop}
          data-open={shopOpen}
          className={cn(
            'collapsible glass absolute inset-x-0 top-full hidden origin-top rounded-none border-x-0 border-t-0 [--collapse-duration:200ms] lg:block',
            shopOpen
              ? 'pointer-events-auto translate-y-0 opacity-100 shadow-panel'
              : 'pointer-events-none -translate-y-2 opacity-0'
          )}
        >
          <div className="shell grid grid-cols-12 gap-10 py-10">
            <div className="col-span-7">
              <p className="eyebrow mb-5 text-ink-500">Shop by category</p>
              <ul className="grid grid-cols-2 gap-x-8 gap-y-1">
                {CATEGORIES.map((cat) => (
                  <li key={cat}>
                    <Link
                      href={`/catalogue?category=${cat}`}
                      className="group block rounded-xl px-3 py-2.5 transition-colors hover:bg-terracotta-50"
                    >
                      <span className="block font-display text-lg text-ink-900 transition-colors group-hover:text-terracotta-700">
                        {cat}
                      </span>
                      <span className="text-sm text-ink-500">{CATEGORY_BLURB[cat]}</span>
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/catalogue"
                    className="group block rounded-xl px-3 py-2.5 transition-colors hover:bg-terracotta-50"
                  >
                    <span className="block font-display text-lg text-ink-900 transition-colors group-hover:text-terracotta-700">
                      Everything
                    </span>
                    <span className="text-sm text-ink-500">The full catalogue</span>
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2">
              <p className="eyebrow mb-5 text-ink-500">Support</p>
              <ul className="space-y-1">
                {SUPPORT_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="block py-1.5 text-[0.9375rem] text-ink-700 transition-colors hover:text-terracotta-700"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/catalogue"
              className="group relative col-span-3 overflow-hidden rounded-panel bg-gradient-to-br from-terracotta-200 to-terracotta-400 p-6 text-ink-900"
            >
              <span className="eyebrow text-terracotta-800">New season</span>
              <span className="mt-2 block font-display text-2xl leading-tight">Harmattan Edit</span>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">
                Shop the drop
                <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </span>
              <span className="absolute -bottom-10 -right-8 h-32 w-32 rounded-full bg-surface/25" />
            </Link>
          </div>
        </div>
      </header>

      <MobileDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

function IconLink({
  href,
  label,
  count = 0,
  ready = true,
  className,
  children,
}: {
  href: string;
  label: string;
  count?: number;
  /** False until the persisted store has rehydrated — suppresses a 0→n flash. */
  ready?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const showBadge = ready && count > 0;

  return (
    <Link
      href={href}
      aria-label={showBadge ? `${label}, ${count} ${count === 1 ? 'item' : 'items'}` : label}
      className={cn(
        'relative flex h-10 w-10 items-center justify-center rounded-full text-ink-800 transition-colors hover:bg-ink-900/[0.06]',
        className
      )}
    >
      {children}
      {showBadge && (
        <span
          // `key` restarts the pop each time the count changes.
          key={count}
          className="absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] animate-pop items-center justify-center rounded-pill bg-terracotta-500 px-1 text-[10px] font-bold leading-none text-invert-fg"
        >
          {count}
        </span>
      )}
    </Link>
  );
}

function AnnouncementBar() {
  return (
    <div className="bg-invert text-invert-fg">
      <div className="shell flex h-10 items-center justify-center gap-6 text-center text-[0.8125rem]">
        <p>
          Free delivery in Lagos on orders over <b className="font-semibold">₦50,000</b>
        </p>
        <span aria-hidden className="hidden h-1 w-1 rounded-full bg-invert-fg/40 sm:block" />
        <p className="hidden sm:block">
          Use code <b className="font-semibold text-invert-accent">OTTEEZ15</b> for 15% off bags
        </p>
      </div>
    </div>
  );
}

function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div
      data-open={open}
      className={cn(
        'collapsible fixed inset-0 z-50 lg:hidden',
        open ? 'pointer-events-auto' : 'pointer-events-none'
      )}
      aria-hidden={!open}
    >
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className={cn(
          'absolute inset-0 bg-scrim/40 backdrop-blur-sm transition-opacity duration-300',
          open ? 'opacity-100' : 'opacity-0'
        )}
      />

      <div
        role="dialog"
        aria-label="Menu"
        aria-modal={open}
        className={cn(
          'glass-strong absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col rounded-none border-y-0 border-l-0 transition-transform duration-300 ease-smooth',
          open ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <span className="font-display text-2xl text-terracotta-600">Otteez</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-ink-900/[0.06]"
          >
            <X size={20} strokeWidth={2} />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 py-6">
          <p className="eyebrow mb-3 text-ink-400">Shop</p>
          <ul className="mb-8 space-y-1">
            <li>
              <Link
                href="/catalogue"
                className="block py-2 font-display text-xl text-ink-900"
              >
                Everything
              </Link>
            </li>
            {CATEGORIES.map((cat) => (
              <li key={cat}>
                <Link
                  href={`/catalogue?category=${cat}`}
                  className="block py-2 font-display text-xl text-ink-900"
                >
                  {cat}
                </Link>
              </li>
            ))}
          </ul>

          <p className="eyebrow mb-3 text-ink-400">Explore</p>
          <ul className="mb-8 space-y-1">
            {[
              { label: 'Journal', href: '/blog' },
              { label: 'About Otteez', href: '/about' },
              { label: 'Contact', href: '/contact' },
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block py-2 text-[1.0625rem] text-ink-700"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <p className="eyebrow mb-3 text-ink-400">Support</p>
          <ul className="space-y-1">
            {SUPPORT_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block py-2 text-[1.0625rem] text-ink-700"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-4 border-t border-line px-6 py-5">
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm font-medium text-ink-600">Theme</span>
            <ThemeToggle />
          </div>
          <Link
            href="/account"
            className="flex items-center gap-3 rounded-card bg-canvas px-4 py-3.5"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-terracotta-100 font-display text-terracotta-700">
              A
            </span>
            <span>
              <span className="block text-[0.9375rem] font-semibold">Amaka Obi</span>
              <span className="block text-sm text-ink-500">View account</span>
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
