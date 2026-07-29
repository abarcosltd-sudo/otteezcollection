import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-8 py-20 text-center">
      <p className="mb-2 font-display text-[20px]">Page not found</p>
      <p className="mb-5 text-[12px] text-muted">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <Link href="/" className="rounded-pill bg-ink px-5 py-3 text-[11.5px] font-bold text-surface">
        Back to Home
      </Link>
    </div>
  );
}
