'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Heart } from 'lucide-react';
import type { Product } from '@/types/product';
import { formatNaira } from '@/lib/format';
import { RatingStars } from '@/components/ui/RatingStars';
import { ColorSwatchPicker } from '@/components/product/ColorSwatchPicker';
import { SizeSelector } from '@/components/product/SizeSelector';
import { SizeGuideSheet } from '@/components/product/SizeGuideSheet';
import { ReviewCard } from '@/components/shared/ReviewCard';
import { ProductGrid } from '@/components/product/ProductGrid';
import { useCartStore } from '@/store/cart.store';
import { useWishlistStore } from '@/store/wishlist.store';

export function ProductDetailClient({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const router = useRouter();
  const [colorIndex, setColorIndex] = useState(0);
  const [size, setSize] = useState(product.sizes[0]);
  const [guideOpen, setGuideOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const addToCart = useCartStore((s) => s.addToCart);
  const isWished = useWishlistStore((s) => s.isWished(product.id));
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist);

  function handleAddToCart() {
    addToCart(product.id, size, product.colors[colorIndex]?.name);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  }

  return (
    <div>
      <div className="relative flex h-[260px] items-end justify-center bg-[repeating-linear-gradient(60deg,#f0dcc0,#f0dcc0_10px,#e8cda6_10px,#e8cda6_20px)] pb-2.5 saturate-[.7] brightness-[1.06]">
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`h-1.5 w-1.5 rounded-full ${i === 0 ? 'bg-ink' : 'bg-ink/25'}`}
            />
          ))}
        </div>
      </div>

      <div className="px-[18px] py-4">
        <p className="text-[10.5px] font-semibold uppercase tracking-wide text-terracotta">
          Otteez Collections
        </p>
        <h1 className="my-1.5 font-display text-[19px]">{product.name}</h1>
        <div className="mb-2">
          <RatingStars rating={product.rating} reviewCount={product.reviewCount} />
        </div>
        <div className="mb-3.5 flex items-baseline gap-2">
          <span className="text-[18px] font-bold">{formatNaira(product.price)}</span>
          {product.compareAtPrice && (
            <span className="text-[12px] text-ink/45 line-through">
              {formatNaira(product.compareAtPrice)}
            </span>
          )}
        </div>

        <p className="mb-4 text-[11.5px] leading-relaxed text-muted">{product.description}</p>

        <div className="mb-1.5 text-[11px] text-muted">
          Colour — {product.colors[colorIndex]?.name}
        </div>
        <ColorSwatchPicker colors={product.colors} selected={colorIndex} onSelect={setColorIndex} />

        <SizeSelector
          sizes={product.sizes}
          selected={size}
          onSelect={setSize}
          onOpenGuide={() => setGuideOpen(true)}
        />

        <button
          type="button"
          onClick={handleAddToCart}
          className="mt-1 block w-full rounded-pill bg-terracotta py-3.5 text-center text-[12px] font-bold uppercase tracking-wide text-surface"
        >
          {justAdded ? 'Added ✓' : 'Add to Cart'}
        </button>
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-pill border border-ink py-3.5 text-[12px] font-semibold uppercase tracking-wide"
        >
          <Heart size={14} strokeWidth={2.5} fill={isWished ? '#201e1d' : 'none'} />
          {isWished ? 'In Wishlist' : 'Add to Wishlist'}
        </button>

        <p className="pb-2.5 pt-5 text-[11px] font-semibold uppercase tracking-wide text-muted">
          Reviews with photos
        </p>
        {product.reviews.map((r) => (
          <ReviewCard key={r.id} review={r} />
        ))}

        {related.length > 0 && (
          <>
            <p className="pb-2.5 pt-4 text-[11px] font-semibold uppercase tracking-wide text-muted">
              You may also like
            </p>
            <div className="-mx-[18px]">
              <ProductGrid products={related} />
            </div>
          </>
        )}
      </div>

      <SizeGuideSheet open={guideOpen} onClose={() => setGuideOpen(false)} />
    </div>
  );
}
