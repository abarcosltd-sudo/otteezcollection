'use client';

import { useEffect, useState } from 'react';
import { useCartStore } from '@/store/cart.store';
import { useWishlistStore } from '@/store/wishlist.store';

type PersistedStore = { persist: { hasHydrated: () => boolean; onFinishHydration: (fn: () => void) => () => void } };

/**
 * Both stores persist to localStorage, which only rehydrates on the client.
 * Server HTML therefore always renders an empty cart, and without this the
 * badge visibly flashes 0 → n on every load. Components use it to show a
 * placeholder until the real value is known.
 */
function useStoreHydrated(store: PersistedStore) {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    if (store.persist.hasHydrated()) {
      setHydrated(true);
      return;
    }
    return store.persist.onFinishHydration(() => setHydrated(true));
  }, [store]);

  return hydrated;
}

export function useCartHydrated() {
  return useStoreHydrated(useCartStore as unknown as PersistedStore);
}

export function useWishlistHydrated() {
  return useStoreHydrated(useWishlistStore as unknown as PersistedStore);
}
