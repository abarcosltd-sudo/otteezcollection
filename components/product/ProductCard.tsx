'use client';

import Link from 'next/link';
import { Heart } from 'lucide-react';
import type { Product } from '@/types/product';
import { formatNaira } from '@/lib/format';
import { useWishlistStore } from '@/store/wishlist.store';
import { cn } from '@/lib/utils';

export function ProductCard({ product }: { product: Product }) {
  const isWished = useWishlistStore((s) => s.isWished(product.id));
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist);

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group relative block overflow-hidden rounded-card bg-surface shadow-[0_3px_10px_rgba(46,32,14,0.08)]"
    >
      <div className="relative flex aspect-[1/1.05] items-center justify-center bg-[repeating-linear-gradient(135deg,#f0dcc0,#f0dcc0_7px,#e8cda6_7px,#e8cda6_14px)] text-[8.5px] uppercase text-ink/40">
        Image
        <button
          type="button"
          aria-pressed={isWished}
          aria-label={isWished ? 'Remove from wishlist' : 'Add to wishlist'}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className="absolute right-2 top-2"
        >
          <Heart
            size={16}
            strokeWidth={2.5}
            className="text-terracotta-darker"
            fill={isWished ? '#c67139' : 'none'}
          />
        </button>
        {product.badge && (
          <span
            className={cn(
              'absolute left-1.5 top-1.5 rounded-pill px-2 py-0.5 text-[7.5px] font-semibold uppercase',
              product.badge === 'New' ? 'bg-sage text-surface' : 'bg-ink text-surface'
            )}
          >
            {product.badge}
          </span>
        )}
      </div>
      <div className="px-2.5 pb-[11px] pt-2.5">
        <div className="mb-0.5 truncate text-[11.5px] font-semibold">{product.name}</div>
        <div className="text-[11.5px] font-bold text-terracotta-dark">
          {formatNaira(product.price)}
        </div>
      </div>
    </Link>
  );
}
