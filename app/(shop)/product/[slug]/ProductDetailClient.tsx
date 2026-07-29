'use client';

import { useState } from 'react';
import { Check, Heart, Loader2, Minus, Plus, RotateCcw, ShieldCheck, Truck } from 'lucide-react';
import type { Product } from '@/types/product';
import { formatNaira } from '@/lib/format';
import { RatingStars } from '@/components/ui/RatingStars';
import { Button } from '@/components/ui/Button';
import { Accordion } from '@/components/shared/Accordion';
import { ProductGallery } from '@/components/product/ProductGallery';
import { ColorSwatchPicker } from '@/components/product/ColorSwatchPicker';
import { SizeSelector } from '@/components/product/SizeSelector';
import { SizeGuideSheet } from '@/components/product/SizeGuideSheet';
import { useCartStore } from '@/store/cart.store';
import { useWishlistHydrated } from '@/lib/hydration';
import { useToast } from '@/components/ui/Toast';
import { useWishlistStore } from '@/store/wishlist.store';
import { cn } from '@/lib/utils';

export function ProductDetailClient({ product }: { product: Product }) {
  const [colorIndex, setColorIndex] = useState(0);
  const [size, setSize] = useState(product.sizes[0]);
  const [qty, setQty] = useState(1);
  const [guideOpen, setGuideOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [adding, setAdding] = useState(false);

  const addToCart = useCartStore((s) => s.addToCart);
  const removeFromCart = useCartStore((s) => s.removeFromCart);
  const isWished = useWishlistStore((s) => s.isWished(product.id));
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist);
  const wishlistReady = useWishlistHydrated();
  const { toast } = useToast();

  const wished = wishlistReady && isWished;
  const savings = product.compareAtPrice ? product.compareAtPrice - product.price : 0;

  async function handleAddToCart() {
    setAdding(true);
    const result = await addToCart(product.id, size, product.colors[colorIndex]?.name, qty);
    setAdding(false);

    if (!result.ok) {
      toast({ title: "Couldn't add to cart", description: result.error, variant: 'error' });
      return;
    }

    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
    toast({
      title: `Added ${qty} to cart`,
      description: `${product.name} · ${size} · ${product.colors[colorIndex]?.name}`,
      variant: 'success',
      action: { label: 'Undo', onClick: () => void removeFromCart(product.id) },
    });
  }

  async function handleWishlist() {
    const result = await toggleWishlist(product.id);
    if (!result.ok) {
      toast({ title: "Couldn't update wishlist", description: result.error, variant: 'error' });
      return;
    }
    toast({
      title: result.wished ? 'Saved to wishlist' : 'Removed from wishlist',
      description: product.name,
      variant: 'success',
    });
  }

  return (
    <>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <ProductGallery product={product} />
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="eyebrow text-terracotta-600">{product.category}</span>
            <span className="inline-flex items-center gap-1.5 rounded-pill bg-sage-100 px-3 py-1 text-xs font-semibold text-sage-700">
              <span className="h-1.5 w-1.5 rounded-full bg-sage-500" />
              In stock
            </span>
          </div>

          <h1 className="mt-4 font-display text-headline text-ink-900">{product.name}</h1>

          <a href="#reviews" className="mt-4 inline-flex transition-opacity hover:opacity-70">
            <RatingStars rating={product.rating} reviewCount={product.reviewCount} />
          </a>

          <div className="mt-6 flex flex-wrap items-baseline gap-3">
            <span className="font-display text-3xl text-ink-900">{formatNaira(product.price)}</span>
            {product.compareAtPrice && (
              <>
                <span className="text-lg text-ink-400 line-through">
                  {formatNaira(product.compareAtPrice)}
                </span>
                <span className="rounded-pill bg-terracotta-100 px-3 py-1 text-sm font-semibold text-terracotta-700">
                  Save {formatNaira(savings)}
                </span>
              </>
            )}
          </div>

          <p className="mt-6 max-w-prose leading-relaxed text-ink-600">{product.description}</p>

          <div className="mt-9 space-y-8 border-t border-line pt-8">
            <div>
              <div className="mb-3 flex items-baseline gap-2">
                <span className="eyebrow text-ink-400">Colour</span>
                <span className="text-sm text-ink-600">{product.colors[colorIndex]?.name}</span>
              </div>
              <ColorSwatchPicker
                colors={product.colors}
                selected={colorIndex}
                onSelect={setColorIndex}
              />
            </div>

            <SizeSelector
              sizes={product.sizes}
              selected={size}
              onSelect={setSize}
              onOpenGuide={() => setGuideOpen(true)}
            />

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-1 rounded-pill border border-line-strong p-1.5">
                <StepperButton label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))}>
                  <Minus size={16} strokeWidth={2.5} />
                </StepperButton>
                <span aria-live="polite" className="w-10 text-center font-semibold">
                  {qty}
                </span>
                <StepperButton label="Increase quantity" onClick={() => setQty((q) => q + 1)}>
                  <Plus size={16} strokeWidth={2.5} />
                </StepperButton>
              </div>

              <Button
                variant="accent"
                size="lg"
                onClick={handleAddToCart}
                disabled={adding}
                className="min-w-[13rem] flex-1"
              >
                {adding ? (
                  <>
                    <Loader2 size={18} strokeWidth={2.5} className="animate-spin" />
                    Adding…
                  </>
                ) : justAdded ? (
                  <>
                    <Check size={18} strokeWidth={2.75} />
                    Added to cart
                  </>
                ) : (
                  <>Add to cart · {formatNaira(product.price * qty)}</>
                )}
              </Button>

              <button
                type="button"
                onClick={handleWishlist}
                aria-pressed={wished}
                aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
                className={cn(
                  'flex h-[3.25rem] w-[3.25rem] flex-none items-center justify-center rounded-full border transition-all duration-200 ease-smooth active:scale-95',
                  wished
                    ? 'border-terracotta-500 bg-terracotta-500 text-invert-fg'
                    : 'border-line-strong text-ink-700 hover:border-ink-900'
                )}
              >
                <Heart
                  key={String(wished)}
                  size={20}
                  strokeWidth={2}
                  className={cn(wished && 'animate-heart-pop')}
                  fill={wished ? 'currentColor' : 'none'}
                />
              </button>
            </div>

            <ul className="grid gap-4 rounded-card bg-surface p-6 shadow-card sm:grid-cols-3">
              <Assurance icon={Truck} title="Fast delivery" body="1–2 days in Lagos" />
              <Assurance icon={RotateCcw} title="7-day returns" body="Unworn, tags on" />
              <Assurance icon={ShieldCheck} title="Secure payment" body="Card, transfer, USSD" />
            </ul>

            <Accordion
              items={[
                {
                  q: 'Product details',
                  a: `${product.description} Tagged ${product.tags.join(', ')}. Available in ${product.colors.length} colourway${product.colors.length > 1 ? 's' : ''} and ${product.sizes.length} size${product.sizes.length > 1 ? 's' : ''}.`,
                },
                {
                  q: 'Delivery & returns',
                  a: 'Lagos and Abuja orders arrive in 1–2 business days; the rest of Nigeria in 3–5. Free delivery on orders over ₦50,000. Unworn items with tags attached can be returned within 7 days of delivery.',
                },
                {
                  q: 'Care instructions',
                  a: 'Hand wash cold or dry clean for woven and embroidered pieces. Store leather away from direct sun and condition monthly with a leather balm — especially through harmattan.',
                },
              ]}
            />
          </div>
        </div>
      </div>

      <SizeGuideSheet open={guideOpen} onClose={() => setGuideOpen(false)} />
    </>
  );
}

function StepperButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex h-10 w-10 items-center justify-center rounded-full text-ink-700 transition-colors hover:bg-ink-900/[0.06]"
    >
      {children}
    </button>
  );
}

function Assurance({
  icon: Icon,
  title,
  body,
}: {
  icon: typeof Truck;
  title: string;
  body: string;
}) {
  return (
    <li className="flex items-start gap-3">
      <Icon size={19} strokeWidth={1.9} className="mt-0.5 flex-none text-terracotta-600" />
      <div>
        <p className="text-sm font-semibold text-ink-900">{title}</p>
        <p className="text-sm text-ink-500">{body}</p>
      </div>
    </li>
  );
}
