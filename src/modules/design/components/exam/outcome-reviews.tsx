'use client';

import { useRef } from 'react';
import type { Review } from '../../lib/proof';

/** The reviews of one exam, scrolled a screenful at a time. */
export function OutcomeReviews({ reviews }: { reviews: readonly Review[] }) {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (direction: number) =>
    track.current?.scrollBy({ left: direction * track.current.clientWidth * 0.9, behavior: 'smooth' });

  return (
    <>
      <div className="review-head">
        <h3>Hear from our students.</h3>
        <div>
          <button type="button" className="round" aria-label="Previous reviews" onClick={() => scroll(-1)}>‹</button>
          <button type="button" className="round" aria-label="Next reviews" onClick={() => scroll(1)}>›</button>
        </div>
      </div>
      <div className="reviews" ref={track} aria-label="Student reviews">
        {reviews.map((review) => (
          <article className="review" key={`${review.name}-${review.quote}`}>
            {review.stars === null ? null : (
              <div className="stars" aria-label={`${review.stars} out of 5 stars`}>
                {'★'.repeat(review.stars) + '☆'.repeat(5 - review.stars)}
              </div>
            )}
            <p>{review.quote}</p>
            <strong>{review.name}</strong>
            <br />
            <small>{review.examLabel}</small>
          </article>
        ))}
      </div>
    </>
  );
}
