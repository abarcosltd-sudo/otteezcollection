'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartLine } from '@/types/order';

interface CartState {
  lines: CartLine[];
  addToCart: (productId: string, size?: string, color?: string) => void;
  changeQty: (productId: string, delta: number) => void;
  removeFromCart: (productId: string) => void;
  couponApplied: boolean;
  applyCoupon: () => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      couponApplied: false,
      addToCart: (productId, size, color) => {
        const existing = get().lines.find((l) => l.productId === productId);
        if (existing) {
          set({
            lines: get().lines.map((l) =>
              l.productId === productId ? { ...l, qty: l.qty + 1 } : l
            ),
          });
        } else {
          set({ lines: [...get().lines, { productId, qty: 1, size, color }] });
        }
      },
      changeQty: (productId, delta) => {
        set({
          lines: get()
            .lines.map((l) => (l.productId === productId ? { ...l, qty: l.qty + delta } : l))
            .filter((l) => l.qty > 0),
        });
      },
      removeFromCart: (productId) => {
        set({ lines: get().lines.filter((l) => l.productId !== productId) });
      },
      applyCoupon: () => set({ couponApplied: true }),
      clearCart: () => set({ lines: [], couponApplied: false }),
    }),
    { name: 'otteez-cart' }
  )
);
