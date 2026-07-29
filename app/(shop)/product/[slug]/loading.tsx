export default function ProductLoading() {
  return (
    <>
      <div className="border-b border-line">
        <div className="shell py-5">
          <div className="skeleton h-4 w-64 max-w-full rounded" />
        </div>
      </div>

      <div className="shell py-12 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          <div className="flex flex-col-reverse gap-4 lg:flex-row lg:gap-5">
            <div className="flex gap-3 lg:flex-col">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="skeleton h-20 w-20 rounded-xl lg:h-24 lg:w-24" />
              ))}
            </div>
            <div className="skeleton aspect-[4/5] flex-1 rounded-panel" />
          </div>

          <div className="space-y-6">
            <div className="skeleton h-3 w-24 rounded" />
            <div className="skeleton h-12 w-4/5 rounded" />
            <div className="skeleton h-4 w-40 rounded" />
            <div className="skeleton h-9 w-48 rounded" />
            <div className="space-y-2.5 pt-2">
              <div className="skeleton h-4 w-full rounded" />
              <div className="skeleton h-4 w-full rounded" />
              <div className="skeleton h-4 w-2/3 rounded" />
            </div>
            <div className="flex gap-3 pt-4">
              {[0, 1, 2].map((i) => (
                <div key={i} className="skeleton h-10 w-10 rounded-full" />
              ))}
            </div>
            <div className="flex flex-wrap gap-2.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="skeleton h-11 w-14 rounded-xl" />
              ))}
            </div>
            <div className="skeleton h-14 w-full rounded-pill" />
          </div>
        </div>
      </div>
    </>
  );
}
