'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Heart, Loader2, ShoppingBag } from 'lucide-react';
import type { Product } from '@/types/product';
import { formatNaira } from '@/lib/format';
import { ProductImage } from '@/components/product/ProductImage';
import { useWishlistStore } from '@/store/wishlist.store';
import { useCartStore } from '@/store/cart.store';
import { useWishlistHydrated } from '@/lib/hydration';
import { useToast } from '@/components/ui/Toast';
import { cn } from '@/lib/utils';

export function ProductCard({ product, className }: { product: Product; className?: string }) {
  const isWished = useWishlistStore((s) => s.isWished(product.id));
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist);
  const addToCart = useCartStore((s) => s.addToCart);
  const removeFromCart = useCartStore((s) => s.removeFromCart);
  const wishlistReady = useWishlistHydrated();
  const { toast } = useToast();

  const [adding, setAdding] = useState(false);
  const wished = wishlistReady && isWished;

  const discount = product.compareAtPrice
    ? Math.round((1 - product.price / product.compareAtPrice) * 100)
    : 0;

  async function handleQuickAdd() {
    setAdding(true);
    // The cart badge updates on the spot; the toast lands once the write is
    // confirmed, or reports the rollback if it failed.
    const result = await addToCart(product.id, product.sizes[0], product.colors[0]?.name);
    setAdding(false);

    if (result.ok) {
      toast({
        title: 'Added to cart',
        description: `${product.name} · ${product.sizes[0]}`,
        variant: 'success',
        action: { label: 'Undo', onClick: () => void removeFromCart(product.id) },
      });
    } else {
      toast({ title: "Couldn't add to cart", description: result.error, variant: 'error' });
    }
  }

  async function handleWishlist() {
    const result = await toggleWishlist(product.id);
    if (!result.ok) {
      toast({ title: "Couldn't update wishlist", description: result.error, variant: 'error' });
    }
  }

  return (
    <article className={cn('group relative', className)}>
      <div className="relative overflow-hidden rounded-card bg-surface shadow-card transition-shadow duration-300 ease-smooth group-hover:shadow-lift">
        <Link href={`/product/${product.slug}`} className="block" aria-label={product.name}>
          <ProductImage
            product={product}
            className="aspect-[4/5] transition-transform duration-500 ease-smooth group-hover:scale-[1.04]"
          />
        </Link>

        <div className="pointer-events-none absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {product.badge && (
            <span
              className={cn(
                'rounded-pill px-2.5 py-1 text-[0.6875rem] font-bold uppercase tracking-wider',
                product.badge === 'New' ? 'bg-sage-500 text-invert-fg' : 'bg-ink-900 text-surface'
              )}
            >
              {product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="rounded-pill bg-terracotta-500 px-2.5 py-1 text-[0.6875rem] font-bold uppercase tracking-wider text-invert-fg">
              −{discount}%
            </span>
          )}
        </div>

        <button
          type="button"
          aria-pressed={wished}
          aria-label={
            wished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`
          }
          onClick={handleWishlist}
          className={cn(
            'glass-strong absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full transition-all duration-200 ease-smooth hover:scale-110 active:scale-95',
            wished ? 'border-terracotta-500/40 text-invert-fg' : 'text-ink-800'
          )}
          style={wished ? { backgroundColor: 'rgb(var(--terracotta-500))' } : undefined}
        >
          <Heart
            // Remounting on change restarts the pop animation.
            key={String(wished)}
            size={16}
            strokeWidth={2.25}
            className={cn(wished && 'animate-heart-pop')}
            fill={wished ? 'currentColor' : 'none'}
          />
        </button>

        {/* Quick-add slides up on hover at desktop; always visible on touch. */}
        <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition-all duration-300 ease-smooth focus-within:translate-y-0 focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 max-lg:translate-y-0 max-lg:opacity-100">
          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={adding}
            className="flex w-full items-center justify-center gap-2 rounded-pill bg-ink-900/[0.92] py-2.5 text-sm font-semibold text-surface backdrop-blur transition-colors hover:bg-ink-900 disabled:opacity-70"
          >
            {adding ? (
              <Loader2 size={15} strokeWidth={2.25} className="animate-spin" />
            ) : (
              <ShoppingBag size={15} strokeWidth={2.25} />
            )}
            {adding ? 'Adding…' : 'Quick add'}
          </button>
        </div>
      </div>

      <div className="px-1 pt-4">
        <p className="text-[0.6875rem] font-semibold uppercase tracking-wider text-ink-400">
          {product.category}
        </p>
        <h3 className="mt-1.5 text-[0.9375rem] font-semibold leading-snug text-ink-900">
          <Link href={`/product/${product.slug}`} className="transition-colors hover:text-terracotta-700">
            {product.name}
          </Link>
        </h3>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-[0.9375rem] font-bold text-ink-900">{formatNaira(product.price)}</span>
          {product.compareAtPrice && (
            <span className="text-sm text-ink-400 line-through">
              {formatNaira(product.compareAtPrice)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
