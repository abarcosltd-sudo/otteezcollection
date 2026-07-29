import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { ProductDetailClient } from './ProductDetailClient';
import { ProductGrid } from '@/components/product/ProductGrid';
import { ReviewCard } from '@/components/shared/ReviewCard';
import { RatingStars } from '@/components/ui/RatingStars';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getProductBySlug, getRelatedProducts, PRODUCTS } from '@/lib/data';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
    openGraph: { title: product.name, description: product.description },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product);

  return (
    <>
      <div className="border-b border-line">
        <div className="shell py-5">
          <Breadcrumbs
            items={[
              { label: 'Shop', href: '/catalogue' },
              { label: product.category, href: `/catalogue?category=${product.category}` },
              { label: product.name },
            ]}
          />
        </div>
      </div>

      <div className="shell py-12 lg:py-16">
        <ProductDetailClient product={product} />
      </div>

      <section id="reviews" className="border-t border-line bg-surface/60">
        <div className="shell py-16 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <h2 className="font-display text-headline text-ink-900">Customer reviews</h2>
              <div className="mt-6 flex items-end gap-4">
                <span className="font-display text-5xl text-ink-900">{product.rating.toFixed(1)}</span>
                <div className="pb-1.5">
                  <RatingStars rating={product.rating} size="lg" />
                  <p className="mt-1.5 text-sm text-ink-500">
                    Based on {product.reviewCount} {product.reviewCount === 1 ? 'review' : 'reviews'}
                  </p>
                </div>
              </div>
              <p className="mt-6 max-w-sm leading-relaxed text-ink-600">
                Every review comes from a verified Otteez order. We publish them unedited, good and
                bad.
              </p>
            </div>

            <div className="space-y-5 lg:col-span-8">
              {product.reviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="shell py-16 lg:py-24">
          <SectionHeading
            eyebrow="Complete the look"
            title="You may also like"
            linkHref={`/catalogue?category=${product.category}`}
            linkLabel={`All ${product.category.toLowerCase()}`}
            className="mb-10 lg:mb-14"
          />
          <ProductGrid products={related} />
        </section>
      )}
    </>
  );
}
