'use client';

import Link from 'next/link';
import { Search, Heart, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/cart.store';
import { useWishlistStore } from '@/store/wishlist.store';

export function TopBar() {
  const cartCount = useCartStore((s) => s.lines.reduce((n, l) => n + l.qty, 0));
  const wishlistCount = useWishlistStore((s) => s.productIds.length);

  return (
    <header className="flex items-center justify-between px-[18px] pb-3 pt-3">
      <Link href="/" className="font-display text-lg text-terracotta">
        Otteez
      </Link>
      <div className="flex items-center gap-3.5 text-terracotta-darker">
        <Link href="/search" aria-label="Search">
          <Search size={18} strokeWidth={2.5} />
        </Link>
        <Link href="/wishlist" aria-label="Wishlist" className="relative">
          <Heart size={18} strokeWidth={2.5} />
          {wishlistCount > 0 && (
            <span className="absolute -right-2 -top-2 flex h-3.5 min-w-3.5 items-center justify-center rounded-pill bg-terracotta px-1 text-[8.5px] font-bold text-surface">
              {wishlistCount}
            </span>
          )}
        </Link>
        <Link href="/cart" aria-label="Cart" className="relative">
          <ShoppingBag size={18} strokeWidth={2.5} />
          {cartCount > 0 && (
            <span className="absolute -right-2 -top-2 flex h-3.5 min-w-3.5 items-center justify-center rounded-pill bg-terracotta px-1 text-[8.5px] font-bold text-surface">
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
