import { Suspense } from 'react';
import { CatalogueClient } from './CatalogueClient';
import { ProductGridSkeleton } from '@/components/product/ProductGridSkeleton';

export const metadata = {
  title: 'Shop all',
  description:
    'Browse the full Otteez Collections catalogue — occasion wear, corporate tailoring, bags, footwear and watches.',
};

export default function CataloguePage() {
  return (
    <Suspense
      fallback={
        <div className="shell py-14">
          <div className="skeleton mb-4 h-4 w-40 rounded" />
          <div className="skeleton mb-10 h-10 w-72 rounded" />
          <ProductGridSkeleton count={9} />
        </div>
      }
    >
      <CatalogueClient />
    </Suspense>
  );
}
