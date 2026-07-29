'use client';

import Link from 'next/link';
import { Minus, Plus, Trash2 } from 'lucide-react';
import type { Product } from '@/types/product';
import { formatNaira } from '@/lib/format';
import { ProductImage } from '@/components/product/ProductImage';
import { useCartStore } from '@/store/cart.store';
import { useToast } from '@/components/ui/Toast';

export function CartLineItem({
  product,
  qty,
  size,
  color,
}: {
  product: Product;
  qty: number;
  size?: string;
  color?: string;
}) {
  const changeQty = useCartStore((s) => s.changeQty);
  const removeFromCart = useCartStore((s) => s.removeFromCart);
  const addToCart = useCartStore((s) => s.addToCart);
  const { toast } = useToast();

  const variantLabel = [size, color].filter(Boolean).join(' · ');

  async function handleChangeQty(delta: number) {
    const result = await changeQty(product.id, delta);
    if (!result.ok) {
      toast({ title: "Couldn't update quantity", description: result.error, variant: 'error' });
    }
  }

  async function handleRemove() {
    const result = await removeFromCart(product.id);
    if (!result.ok) {
      toast({ title: "Couldn't remove item", description: result.error, variant: 'error' });
      return;
    }
    toast({
      title: 'Removed from cart',
      description: product.name,
      // Undo restores the exact line, quantity and variant included.
      action: { label: 'Undo', onClick: () => void addToCart(product.id, size, color, qty) },
    });
  }

  return (
    <article className="flex gap-5 py-6 first:pt-0">
      <Link
        href={`/product/${product.slug}`}
        className="flex-none overflow-hidden rounded-card shadow-card"
      >
        <ProductImage
          product={product}
          motifScale={0.9}
          className="h-28 w-24 transition-transform duration-500 ease-smooth hover:scale-105 sm:h-32 sm:w-28"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-wider text-ink-400">
              {product.category}
            </p>
            <h3 className="mt-1 font-semibold leading-snug text-ink-900">
              <Link
                href={`/product/${product.slug}`}
                className="transition-colors hover:text-terracotta-700"
              >
                {product.name}
              </Link>
            </h3>
            {variantLabel && <p className="mt-1 text-sm text-ink-500">{variantLabel}</p>}
          </div>

          <div className="flex-none text-right">
            <p className="font-bold text-ink-900">{formatNaira(product.price * qty)}</p>
            {qty > 1 && (
              <p className="mt-0.5 text-sm text-ink-400">{formatNaira(product.price)} each</p>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-1 rounded-pill border border-line-strong p-1">
            <button
              type="button"
              aria-label={`Decrease quantity of ${product.name}`}
              onClick={() => handleChangeQty(-1)}
              className="flex h-8 w-8 items-center justify-center rounded-full text-ink-700 transition-colors hover:bg-ink-900/[0.06] active:scale-90"
            >
              <Minus size={15} strokeWidth={2.5} />
            </button>
            <span aria-live="polite" className="w-8 text-center text-sm font-semibold">
              {qty}
            </span>
            <button
              type="button"
              aria-label={`Increase quantity of ${product.name}`}
              onClick={() => handleChangeQty(1)}
              className="flex h-8 w-8 items-center justify-center rounded-full text-ink-700 transition-colors hover:bg-ink-900/[0.06] active:scale-90"
            >
              <Plus size={15} strokeWidth={2.5} />
            </button>
          </div>

          <button
            type="button"
            onClick={handleRemove}
            className="inline-flex items-center gap-1.5 text-sm text-ink-500 transition-colors hover:text-terracotta-700"
          >
            <Trash2 size={15} strokeWidth={2} />
            Remove
          </button>
        </div>
      </div>
    </article>
  );
}
