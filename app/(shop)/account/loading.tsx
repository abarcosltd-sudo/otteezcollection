export default function AccountLoading() {
  return (
    <>
      <div className="border-b border-line bg-canvas">
        <div className="shell py-10 lg:py-14">
          <div className="skeleton mb-6 h-4 w-32 rounded" />
          <div className="skeleton h-10 w-64 rounded" />
        </div>
      </div>

      <div className="shell py-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-6 lg:col-span-4 xl:col-span-3">
            <div className="skeleton h-48 rounded-panel" />
            <div className="skeleton h-72 rounded-card" />
          </div>
          <div className="space-y-5 lg:col-span-8 xl:col-span-9">
            <div className="skeleton h-7 w-48 rounded" />
            {[0, 1].map((i) => (
              <div key={i} className="skeleton h-44 rounded-card" />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
