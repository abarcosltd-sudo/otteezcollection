'use client';

import type { Product } from '@/types/product';
import { formatNaira } from '@/lib/format';
import { useCartStore } from '@/store/cart.store';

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
  const variantLabel = [size, color].filter(Boolean).join(' · ');

  return (
    <div className="flex gap-3 border-b border-line/70 px-[18px] py-3">
      <div className="h-[66px] w-[58px] flex-none rounded-xl bg-[repeating-linear-gradient(135deg,#f0dcc0,#f0dcc0_5px,#e8cda6_5px,#e8cda6_10px)]" />
      <div className="flex-1">
        <div className="text-[12px] font-bold">{product.name}</div>
        {variantLabel && <div className="my-0.5 text-[10.5px] text-muted">{variantLabel}</div>}
        <div className="flex items-center gap-2.5 text-[12px]">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => changeQty(product.id, -1)}
            className="flex h-[22px] w-[22px] items-center justify-center rounded-pill border border-line"
          >
            −
          </button>
          {qty}
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => changeQty(product.id, 1)}
            className="flex h-[22px] w-[22px] items-center justify-center rounded-pill border border-line"
          >
            +
          </button>
          <button
            type="button"
            onClick={() => removeFromCart(product.id)}
            className="ml-1 text-[10.5px] text-terracotta"
          >
            Remove
          </button>
        </div>
      </div>
      <div className="text-[12px] font-bold text-terracotta-dark">
        {formatNaira(product.price * qty)}
      </div>
    </div>
  );
}
