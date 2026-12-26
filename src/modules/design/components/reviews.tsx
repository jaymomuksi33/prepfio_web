import type { Review } from '../lib/proof';
import { ReviewCarousel } from './review-track';

const monogram = (name: string) =>
  name.split(/\s+/).map((part) => part.charAt(0)).join('').slice(0, 2).toUpperCase();

export function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="review-card">
      <div className="person">
        <span className="avatar" aria-hidden="true">{monogram(review.name)}</span>
        <div>
          <strong>{review.name}</strong>
          <small>{review.examLabel}</small>
        </div>
      </div>
      {review.stars === null ? null : (
        <div className="stars" aria-label={`${review.stars} out of 5 stars`}>
          {'★'.repeat(review.stars) + '☆'.repeat(5 - review.stars)}
        </div>
      )}
      <blockquote>“{review.quote}”</blockquote>
    </article>
  );
}

export { ReviewCarousel };
