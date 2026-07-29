import Link from 'next/link';
import { ArrowRight, Star } from 'lucide-react';
import type { Product } from '@/types/product';
import { HERO, HERO_STATS } from '@/lib/data';
import { formatNaira } from '@/lib/format';
import { ProductImage } from '@/components/product/ProductImage';
import { ButtonLink } from '@/components/ui/Button';

export function Hero({ products }: { products: Product[] }) {
  const [lead, second, third] = products;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-terracotta-100/70 via-canvas to-canvas">
      {/* Soft ambient shapes behind the content. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-terracotta-200/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-32 h-96 w-96 rounded-full bg-sage-200/40 blur-3xl"
      />

      <div className="shell relative grid items-center gap-14 py-16 lg:grid-cols-12 lg:gap-10 lg:py-24 xl:py-28">
        <div className="animate-fade-up lg:col-span-6 xl:col-span-5">
          <span className="inline-flex items-center gap-2 rounded-pill border border-terracotta-300/60 bg-surface/70 px-4 py-1.5 text-[0.8125rem] font-semibold text-terracotta-700 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-terracotta-500" />
            {HERO.eyebrow}
          </span>

          <h1 className="mt-6 whitespace-pre-line font-display text-display text-ink-900">
            {HERO.title}
          </h1>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-600">{HERO.subtitle}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href="/catalogue" size="lg" variant="primary">
              {HERO.cta}
              <ArrowRight size={18} strokeWidth={2.25} />
            </ButtonLink>
            <ButtonLink href="/about" size="lg" variant="outline">
              {HERO.secondaryCta}
            </ButtonLink>
          </div>

          <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-6 border-t border-line pt-8">
            {HERO_STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-display text-3xl text-ink-900">{stat.value}</span>
                  <span className="mt-1 block text-sm text-ink-500">{stat.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Editorial composition built from real catalogue items. */}
        <div className="animate-fade-up delay-2 lg:col-span-6 lg:col-start-7 xl:col-span-6 xl:col-start-7">
          <div className="relative mx-auto grid max-w-lg grid-cols-5 grid-rows-6 gap-4 lg:max-w-none">
            {lead && (
              <Link
                href={`/product/${lead.slug}`}
                className="group col-span-3 row-span-6 overflow-hidden rounded-panel shadow-panel"
              >
                <ProductImage
                  product={lead}
                  className="h-full min-h-[22rem] transition-transform duration-700 ease-smooth group-hover:scale-105 lg:min-h-[30rem]"
                />
              </Link>
            )}
            {second && (
              <Link
                href={`/product/${second.slug}`}
                className="group col-span-2 row-span-3 overflow-hidden rounded-panel shadow-card"
              >
                <ProductImage
                  product={second}
                  motifScale={0.85}
                  className="h-full transition-transform duration-700 ease-smooth group-hover:scale-105"
                />
              </Link>
            )}
            {third && (
              <Link
                href={`/product/${third.slug}`}
                className="group col-span-2 row-span-3 overflow-hidden rounded-panel shadow-card"
              >
                <ProductImage
                  product={third}
                  motifScale={0.85}
                  className="h-full transition-transform duration-700 ease-smooth group-hover:scale-105"
                />
              </Link>
            )}

            {/* Floating price chip — grounds the composition as a storefront. */}
            {lead && (
              <div className="glass-strong absolute -left-3 bottom-8 hidden rounded-card p-4 sm:block">
                <p className="text-[0.6875rem] font-semibold uppercase tracking-wider text-ink-400">
                  Featured
                </p>
                <p className="mt-1 max-w-[9rem] text-sm font-semibold leading-snug text-ink-900">
                  {lead.name}
                </p>
                <p className="mt-1.5 flex items-center gap-2 text-sm">
                  <b className="font-bold text-terracotta-700">{formatNaira(lead.price)}</b>
                  <span className="inline-flex items-center gap-0.5 text-ink-500">
                    <Star size={12} fill="currentColor" className="text-terracotta-500" />
                    {lead.rating}
                  </span>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
