import type { Review } from '@/types/product';
import { formatStars } from '@/lib/format';

export function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="border-t border-line/70 py-3">
      <div className="flex justify-between">
        <span className="text-[11.5px] font-bold">{review.who}</span>
        <span className="text-[11px] text-terracotta">{formatStars(review.rating)}</span>
      </div>
      <p className="mt-0.5 text-[11px] text-muted">{review.text}</p>
      {!!review.photos && (
        <div className="mt-2 flex gap-1.5">
          {Array.from({ length: review.photos }).map((_, i) => (
            <div
              key={i}
              className="h-12 w-12 rounded-[10px] bg-[repeating-linear-gradient(135deg,#f0dcc0,#f0dcc0_5px,#e8cda6_5px,#e8cda6_10px)]"
            />
          ))}
        </div>
      )}
    </div>
  );
}
