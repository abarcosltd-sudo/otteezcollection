'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface WishlistState {
  productIds: string[];
  toggleWishlist: (productId: string) => void;
  isWished: (productId: string) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      productIds: [],
      toggleWishlist: (productId) => {
        const has = get().productIds.includes(productId);
        set({
          productIds: has
            ? get().productIds.filter((id) => id !== productId)
            : [...get().productIds, productId],
        });
      },
      isWished: (productId) => get().productIds.includes(productId),
    }),
    { name: 'otteez-wishlist' }
  )
);
