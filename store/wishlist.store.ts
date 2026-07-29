'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { syncToServer } from '@/lib/persistence';
import type { MutationResult } from '@/store/cart.store';

interface WishlistState {
  productIds: string[];
  pending: number;
  /** Applies immediately, rolls back if the write is rejected. */
  toggleWishlist: (productId: string) => Promise<MutationResult & { wished: boolean }>;
  isWished: (productId: string) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      productIds: [],
      pending: 0,

      toggleWishlist: async (productId) => {
        const snapshot = get().productIds;
        const wished = !snapshot.includes(productId);

        set({
          productIds: wished ? [...snapshot, productId] : snapshot.filter((id) => id !== productId),
          pending: get().pending + 1,
        });

        try {
          await syncToServer(wished ? 'save to wishlist' : 'remove from wishlist');
          return { ok: true, wished };
        } catch (error) {
          set({ productIds: snapshot });
          return {
            ok: false,
            wished: !wished,
            error: error instanceof Error ? error.message : 'Sync failed',
          };
        } finally {
          set({ pending: Math.max(0, get().pending - 1) });
        }
      },

      isWished: (productId) => get().productIds.includes(productId),
    }),
    {
      name: 'otteez-wishlist',
      partialize: (s) => ({ productIds: s.productIds }),
    }
  )
);
