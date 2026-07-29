'use client';

import { Heart } from 'lucide-react';
import { useWishlistStore } from '@/store/wishlist.store';
import { useWishlistHydrated } from '@/lib/hydration';
import { PRODUCTS } from '@/lib/data';
import { ProductGrid } from '@/components/product/ProductGrid';
import { ProductGridSkeleton } from '@/components/product/ProductGridSkeleton';
import { PageHeader } from '@/components/ui/PageHeader';

export default function WishlistPage() {
  const productIds = useWishlistStore((s) => s.productIds);
  const hydrated = useWishlistHydrated();
  const products = PRODUCTS.filter((p) => productIds.includes(p.id));

  return (
    <>
      <PageHeader
        eyebrow="Saved for later"
        title="Wishlist"
        description={
          hydrated && products.length > 0
            ? `${products.length} piece${products.length === 1 ? '' : 's'} you've saved. They'll stay here until you're ready.`
            : undefined
        }
        crumbs={[{ label: 'Wishlist' }]}
      />

      <div className="shell py-12 lg:py-16">
        {/* The wishlist rehydrates client-side; showing the grid before then
            would flash "nothing saved yet" at returning customers. */}
        {!hydrated ? (
          <ProductGridSkeleton count={4} />
        ) : (
          <>
            <ProductGrid
              products={products}
              emptyTitle="Nothing saved yet"
              emptyDescription="Tap the heart on any product and it'll wait for you here."
            />
            {products.length === 0 && (
              <p className="mt-8 flex items-center justify-center gap-2 text-sm text-ink-500">
                <Heart size={15} strokeWidth={2} />
                Your wishlist is saved on this device.
              </p>
            )}
          </>
        )}
      </div>
    </>
  );
}
