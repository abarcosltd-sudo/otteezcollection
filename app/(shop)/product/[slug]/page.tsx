import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { BackBar } from '@/components/navigation/BackBar';
import { getProductBySlug, getRelatedProducts, PRODUCTS } from '@/lib/data';
import { ProductDetailClient } from './ProductDetailClient';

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
    <div>
      <BackBar title={product.name} fallbackHref="/catalogue" />
      <ProductDetailClient product={product} related={related} />
    </div>
  );
}
