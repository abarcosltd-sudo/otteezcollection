import { Hero } from '@/components/home/Hero';
import { ValueProps } from '@/components/home/ValueProps';
import { CategoryTiles } from '@/components/home/CategoryTiles';
import { BentoGrid } from '@/components/home/BentoGrid';
import { PromoBanner } from '@/components/home/PromoBanner';
import { StorySection } from '@/components/home/StorySection';
import { JournalPreview } from '@/components/home/JournalPreview';
import { ProductGrid } from '@/components/product/ProductGrid';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { NewsletterForm } from '@/components/shared/NewsletterForm';
import { COUPON, getBestSellers, getFeaturedProducts, getNewArrivals } from '@/lib/data';

export default function HomePage() {
  const featured = getFeaturedProducts();
  const newArrivals = getNewArrivals();
  const bestSellers = getBestSellers();

  return (
    <>
      <Hero products={featured} />
      <ValueProps />

      <section className="shell py-20 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Browse"
            title="Shop by category"
            description="Five edits covering everything from owambe season to the Monday morning commute."
            linkHref="/catalogue"
            linkLabel="All products"
            className="mb-10 lg:mb-14"
          />
        </Reveal>
        <Reveal delay={1}>
          <CategoryTiles />
        </Reveal>
      </section>

      <section className="shell pb-20 lg:pb-28">
        <Reveal>
          <SectionHeading
            eyebrow="This week"
            title="The edit"
            description="A snapshot of what's moving right now — pieces, offers and reading in one place."
            className="mb-10 lg:mb-14"
          />
        </Reveal>
        <Reveal delay={1}>
          <BentoGrid hero={featured[0]} secondary={newArrivals[0] ?? featured[1]} />
        </Reveal>
      </section>

      <section className="shell pb-20 lg:pb-28">
        <Reveal>
          <SectionHeading
            eyebrow="Handpicked"
            title="Featured pieces"
            linkHref="/catalogue"
            className="mb-10 lg:mb-14"
          />
        </Reveal>
        <Reveal delay={1}>
          <ProductGrid products={featured} />
        </Reveal>
      </section>

      <Reveal>
        <PromoBanner code={COUPON.code} percent={COUPON.percent} note={COUPON.note} />
      </Reveal>

      <section className="shell py-20 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Just landed"
            title="New arrivals"
            linkHref="/catalogue"
            className="mb-10 lg:mb-14"
          />
        </Reveal>
        <Reveal delay={1}>
          <ProductGrid products={newArrivals} />
        </Reveal>
      </section>

      <Reveal>
        <StorySection />
      </Reveal>

      <section className="shell py-20 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Customer favourites"
            title="Best sellers"
            description="The pieces our customers keep coming back for, ranked by review score."
            linkHref="/catalogue"
            className="mb-10 lg:mb-14"
          />
        </Reveal>
        <Reveal delay={1}>
          <ProductGrid products={bestSellers} />
        </Reveal>
      </section>

      <section className="shell pb-20 lg:pb-28">
        <Reveal>
          <SectionHeading
            eyebrow="Journal"
            title="Styling notes & guides"
            linkHref="/blog"
            linkLabel="Read the journal"
            className="mb-10 lg:mb-14"
          />
        </Reveal>
        <Reveal delay={1}>
          <JournalPreview />
        </Reveal>
      </section>

      <section className="shell pb-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-panel bg-gradient-to-br from-terracotta-100 via-terracotta-50 to-sage-50 px-8 py-16 text-center lg:px-16 lg:py-20">
            <div
              aria-hidden
              className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-terracotta-200/50 blur-2xl"
            />
            <div className="relative mx-auto max-w-xl">
              <p className="eyebrow text-terracotta-700">Stay in the loop</p>
              <h2 className="mt-4 font-display text-headline text-ink-900">Join the Otteez list</h2>
              <p className="mt-4 text-lg text-ink-600">
                Early access to drops, styling notes, and members-only offers. No spam, unsubscribe
                any time.
              </p>
              <div className="mx-auto mt-8 max-w-md">
                <NewsletterForm />
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
