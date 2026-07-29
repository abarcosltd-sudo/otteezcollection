export default function BlogLoading() {
  return (
    <>
      <div className="border-b border-line bg-canvas">
        <div className="shell py-10 lg:py-14">
          <div className="skeleton mb-6 h-4 w-36 rounded" />
          <div className="skeleton h-10 w-96 max-w-full rounded" />
        </div>
      </div>

      <div className="shell py-12 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div className="skeleton aspect-[3/2] rounded-panel" />
          <div className="space-y-5">
            <div className="skeleton h-4 w-32 rounded" />
            <div className="skeleton h-10 w-full rounded" />
            <div className="skeleton h-4 w-full rounded" />
            <div className="skeleton h-4 w-2/3 rounded" />
          </div>
        </div>

        <div className="mt-20 grid gap-10 md:grid-cols-2 lg:gap-14">
          {[0, 1].map((i) => (
            <div key={i}>
              <div className="skeleton aspect-[3/2] rounded-card" />
              <div className="space-y-3 pt-6">
                <div className="skeleton h-3 w-24 rounded" />
                <div className="skeleton h-7 w-4/5 rounded" />
                <div className="skeleton h-4 w-full rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
