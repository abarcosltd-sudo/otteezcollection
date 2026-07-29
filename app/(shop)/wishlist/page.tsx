'use client';

import { useWishlistStore } from '@/store/wishlist.store';
import { PRODUCTS } from '@/lib/data';
import { ProductGrid } from '@/components/product/ProductGrid';

export default function WishlistPage() {
  const productIds = useWishlistStore((s) => s.productIds);
  const products = PRODUCTS.filter((p) => productIds.includes(p.id));

  return (
    <div>
      <h1 className="px-[18px] pt-1 font-display text-base">Wishlist ({products.length})</h1>
      <div className="pt-3">
        <ProductGrid
          products={products}
          emptyTitle="Nothing saved yet"
          emptyDescription="Tap the heart on any product to add it here."
        />
      </div>
    </div>
  );
}
