'use client';

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-8 py-20 text-center">
      <p className="mb-2 font-display text-[20px]">Something went wrong</p>
      <p className="mb-5 text-[12px] text-muted">
        That didn&apos;t load correctly. Give it another try.
      </p>
      <button
        type="button"
        onClick={reset}
        className="rounded-pill bg-ink px-5 py-3 text-[11.5px] font-bold text-surface"
      >
        Try again
      </button>
    </div>
  );
}
