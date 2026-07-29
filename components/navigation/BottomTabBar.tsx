'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Grid2x2, Heart, ShoppingBag, CircleUserRound } from 'lucide-react';
import { useCartStore } from '@/store/cart.store';
import { useWishlistStore } from '@/store/wishlist.store';
import { cn } from '@/lib/utils';

const TABS = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/catalogue', label: 'Shop', icon: Grid2x2 },
  { href: '/wishlist', label: 'Wishlist', icon: Heart },
  { href: '/cart', label: 'Cart', icon: ShoppingBag },
  { href: '/account', label: 'Account', icon: CircleUserRound },
] as const;

export function BottomTabBar() {
  const pathname = usePathname();
  const cartCount = useCartStore((s) => s.lines.reduce((n, l) => n + l.qty, 0));
  const wishlistCount = useWishlistStore((s) => s.productIds.length);

  return (
    <nav
      role="tablist"
      aria-label="Primary"
      className="sticky bottom-0 left-0 right-0 z-20 flex items-center justify-around border-t border-line bg-surface px-2 py-2"
    >
      {TABS.map(({ href, label, icon: Icon }) => {
        const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
        const badge = label === 'Cart' ? cartCount : label === 'Wishlist' ? wishlistCount : 0;
        return (
          <Link
            key={href}
            href={href}
            role="tab"
            aria-selected={active}
            className="flex flex-col items-center gap-1 px-2 py-1 text-[10px] font-semibold"
          >
            <span className="relative">
              <Icon
                size={20}
                strokeWidth={active ? 2.4 : 1.75}
                className={cn(active ? 'text-terracotta-dark' : 'text-ink/40')}
              />
              {badge > 0 && (
                <span className="absolute -right-2 -top-2 flex h-3.5 min-w-3.5 items-center justify-center rounded-pill bg-terracotta px-1 text-[8.5px] font-bold text-surface">
                  {badge}
                </span>
              )}
            </span>
            <span className={cn(active ? 'text-terracotta-dark' : 'text-ink/50')}>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
