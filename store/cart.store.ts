'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartLine } from '@/types/order';
import { syncToServer } from '@/lib/persistence';

export interface MutationResult {
  ok: boolean;
  error?: string;
}

interface CartState {
  lines: CartLine[];
  couponApplied: boolean;
  /** Writes currently in flight, for subtle pending affordances. */
  pending: number;

  addToCart: (
    productId: string,
    size?: string,
    color?: string,
    qty?: number
  ) => Promise<MutationResult>;
  changeQty: (productId: string, delta: number) => Promise<MutationResult>;
  removeFromCart: (productId: string) => Promise<MutationResult>;
  applyCoupon: () => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => {
      /**
       * Apply `next` immediately, then confirm with the server. On failure the
       * previous snapshot is restored, so the UI never drifts from persisted
       * truth. Callers surface the error — the store stays UI-agnostic.
       */
      async function optimistic(
        operation: string,
        next: (lines: CartLine[]) => CartLine[]
      ): Promise<MutationResult> {
        const snapshot = get().lines;
        set({ lines: next(snapshot), pending: get().pending + 1 });

        try {
          await syncToServer(operation);
          return { ok: true };
        } catch (error) {
          set({ lines: snapshot });
          return { ok: false, error: error instanceof Error ? error.message : 'Sync failed' };
        } finally {
          set({ pending: Math.max(0, get().pending - 1) });
        }
      }

      return {
        lines: [],
        couponApplied: false,
        pending: 0,

        addToCart: (productId, size, color, qty = 1) =>
          optimistic('add to cart', (lines) => {
            const existing = lines.find((l) => l.productId === productId);
            if (existing) {
              return lines.map((l) => (l.productId === productId ? { ...l, qty: l.qty + qty } : l));
            }
            return [...lines, { productId, qty, size, color }];
          }),

        changeQty: (productId, delta) =>
          optimistic('update quantity', (lines) =>
            lines
              .map((l) => (l.productId === productId ? { ...l, qty: l.qty + delta } : l))
              .filter((l) => l.qty > 0)
          ),

        removeFromCart: (productId) =>
          optimistic('remove item', (lines) => lines.filter((l) => l.productId !== productId)),

        applyCoupon: () => set({ couponApplied: true }),
        clearCart: () => set({ lines: [], couponApplied: false }),
      };
    },
    {
      name: 'otteez-cart',
      // `pending` is session state, not persisted data.
      partialize: (s) => ({ lines: s.lines, couponApplied: s.couponApplied }),
    }
  )
);
