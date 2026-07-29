/** Shown while the persisted cart rehydrates, so the empty state never flashes. */
export function CartSkeleton() {
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-7 xl:col-span-8">
        <div className="divide-y divide-line rounded-panel bg-surface/60 p-7 lg:p-8">
          {[0, 1].map((i) => (
            <div key={i} className="flex gap-5 py-6 first:pt-0">
              <div className="skeleton h-28 w-24 flex-none rounded-card sm:h-32 sm:w-28" />
              <div className="flex-1 space-y-3 py-1">
                <div className="skeleton h-2.5 w-20 rounded" />
                <div className="skeleton h-4 w-2/3 rounded" />
                <div className="skeleton h-3 w-24 rounded" />
                <div className="skeleton mt-4 h-10 w-32 rounded-pill" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-5 xl:col-span-4">
        <div className="rounded-panel bg-surface p-7 shadow-card lg:p-8">
          <div className="skeleton h-6 w-40 rounded" />
          <div className="mt-6 space-y-3.5">
            <div className="skeleton h-4 w-full rounded" />
            <div className="skeleton h-4 w-full rounded" />
            <div className="skeleton h-4 w-2/3 rounded" />
          </div>
          <div className="skeleton mt-7 h-14 w-full rounded-pill" />
        </div>
      </div>
    </div>
  );
}
