import Link from 'next/link';
import { HeroBanner } from '@/components/home/HeroBanner';
import { PromoBanner } from '@/components/home/PromoBanner';
import { NewsletterSignup } from '@/components/home/NewsletterSignup';
import { ProductGrid } from '@/components/product/ProductGrid';
import {
  CATEGORIES,
  HERO,
  COUPON,
  getFeaturedProducts,
  getNewArrivals,
  getBestSellers,
} from '@/lib/data';

export default function HomePage() {
  const featured = getFeaturedProducts();
  const newArrivals = getNewArrivals();
  const bestSellers = getBestSellers();

  return (
    <div className="space-y-4">
      <HeroBanner eyebrow={HERO.eyebrow} title={HERO.title} cta={HERO.cta} />

      <section>
        <p className="px-[18px] pb-2 text-[11px] font-semibold uppercase tracking-wide text-muted">
          Shop by category
        </p>
        <div className="scrollbar-none flex gap-2 overflow-x-auto px-[18px] pb-1">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              href={`/catalogue?category=${cat}`}
              className="flex-none whitespace-nowrap rounded-pill border border-line px-3.5 py-1.5 text-[11px] font-semibold"
            >
              {cat}
            </Link>
          ))}
        </div>
      </section>

      <ProductSection title="Featured Products" products={featured} />

      <PromoBanner code={COUPON.code} percent={COUPON.percent} note={COUPON.note} />

      <ProductSection title="New Arrivals" products={newArrivals} />
      <ProductSection title="Best Sellers" products={bestSellers} />

      <NewsletterSignup />
    </div>
  );
}

function ProductSection({ title, products }: { title: string; products: ReturnType<typeof getFeaturedProducts> }) {
  return (
    <section>
      <div className="flex items-center justify-between px-[18px] pb-2">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">{title}</p>
        <Link href="/catalogue" className="text-[10.5px] font-semibold text-terracotta">
          See all
        </Link>
      </div>
      <ProductGrid products={products} />
    </section>
  );
}
