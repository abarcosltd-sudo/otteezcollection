import { Suspense } from 'react';
import { CatalogueClient } from './CatalogueClient';
import { ProductGridSkeleton } from '@/components/product/ProductGridSkeleton';

export const metadata = { title: 'Shop' };

export default function CataloguePage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-4">
          <div className="skeleton mx-[18px] h-6 w-40 rounded" />
          <ProductGridSkeleton count={6} />
        </div>
      }
    >
      <CatalogueClient />
    </Suspense>
  );
}
