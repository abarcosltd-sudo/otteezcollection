import { formatStars } from '@/lib/format';

export function RatingStars({ rating, reviewCount }: { rating: number; reviewCount?: number }) {
  return (
    <span className="flex items-center gap-1.5 text-[12px] text-terracotta">
      <span>{formatStars(rating)}</span>
      <span className="text-[11px] text-muted">
        {rating.toFixed(1)}
        {typeof reviewCount === 'number' ? ` · ${reviewCount} reviews` : ''}
      </span>
    </span>
  );
}
