import { ProductGridSkeleton } from '@/components/product/ProductGridSkeleton';

export default function CatalogueLoading() {
  return (
    <>
      <div className="border-b border-line bg-canvas">
        <div className="shell py-10 lg:py-14">
          <div className="skeleton mb-6 h-4 w-36 rounded" />
          <div className="skeleton mb-4 h-3 w-24 rounded" />
          <div className="skeleton h-10 w-80 max-w-full rounded" />
        </div>
      </div>

      <div className="shell py-10 lg:py-14">
        <div className="lg:grid lg:grid-cols-[15rem_1fr] lg:gap-14 xl:grid-cols-[17rem_1fr]">
          <aside className="hidden space-y-8 lg:block">
            {[6, 4, 3].map((rows, i) => (
              <div key={i}>
                <div className="skeleton mb-4 h-3 w-20 rounded" />
                <div className="space-y-2">
                  {Array.from({ length: rows }).map((_, r) => (
                    <div key={r} className="skeleton h-9 w-full rounded-lg" />
                  ))}
                </div>
              </div>
            ))}
          </aside>

          <div>
            <div className="mb-8 flex items-center justify-between border-b border-line pb-5">
              <div className="skeleton h-4 w-28 rounded" />
              <div className="skeleton h-9 w-40 rounded-pill" />
            </div>
            <ProductGridSkeleton count={9} />
          </div>
        </div>
      </div>
    </>
  );
}
