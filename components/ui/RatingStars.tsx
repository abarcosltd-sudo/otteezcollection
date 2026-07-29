import { cn } from '@/lib/utils';

const SIZES = { sm: 13, md: 16, lg: 19 } as const;

/**
 * Five drawn stars with a clipped overlay for the fractional part, so a 4.5
 * shows an actual half star rather than a text approximation.
 */
export function RatingStars({
  rating,
  reviewCount,
  size = 'md',
  className,
}: {
  rating: number;
  reviewCount?: number;
  size?: keyof typeof SIZES;
  className?: string;
}) {
  const px = SIZES[size];
  const pct = Math.max(0, Math.min(100, (rating / 5) * 100));

  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <span
        className="relative inline-flex flex-none"
        role="img"
        aria-label={`Rated ${rating} out of 5`}
      >
        <Stars px={px} className="text-ink-200" />
        <span
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${pct}%` }}
          aria-hidden="true"
        >
          <Stars px={px} className="text-terracotta-500" />
        </span>
      </span>
      <span className="text-sm text-ink-500">
        <b className="font-semibold text-ink-800">{rating.toFixed(1)}</b>
        {typeof reviewCount === 'number' && ` (${reviewCount})`}
      </span>
    </span>
  );
}

function Stars({ px, className }: { px: number; className?: string }) {
  return (
    <span className={cn('flex gap-0.5', className)}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width={px} height={px} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2.5l2.9 5.88 6.49.95-4.7 4.58 1.11 6.46L12 17.32l-5.8 3.05 1.1-6.46-4.69-4.58 6.49-.95L12 2.5z" />
        </svg>
      ))}
    </span>
  );
}
