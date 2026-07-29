import { BadgeCheck } from 'lucide-react';
import type { Review } from '@/types/product';
import { RatingStars } from '@/components/ui/RatingStars';
import { EditorialImage } from '@/components/product/ProductImage';

export function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="rounded-card bg-surface p-6 shadow-card">
      <div className="flex items-start gap-3.5">
        <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-terracotta-100 font-display text-lg text-terracotta-700">
          {review.who.charAt(0)}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-semibold text-ink-900">{review.who}</span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-sage-600">
              <BadgeCheck size={14} strokeWidth={2.25} />
              Verified buyer
            </span>
          </div>
          <RatingStars rating={review.rating} size="sm" className="mt-1.5" />
        </div>
      </div>

      <p className="mt-4 leading-relaxed text-ink-700">{review.text}</p>

      {!!review.photos && (
        <div className="mt-4 flex gap-2.5">
          {Array.from({ length: review.photos }).map((_, i) => (
            <EditorialImage
              key={i}
              seed={`${review.id}-${i}`}
              tone={i % 2 === 0 ? '#c67139' : '#7a8a5e'}
              className="h-16 w-16 rounded-xl"
            />
          ))}
        </div>
      )}
    </article>
  );
}
