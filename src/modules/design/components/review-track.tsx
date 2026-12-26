'use client';

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

/** The review cards that scroll sideways, with the design's previous and next buttons and counter. */
export function ReviewCarousel({ intro, count, children }: { intro: ReactNode; count: number; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState({ first: true, last: count < 2, position: 1 });

  const step = () => (track.current?.querySelector('.review-card')?.getBoundingClientRect().width ?? 0) + 15;
  const update = useCallback(() => {
    const element = track.current;
    if (!element) return;
    const max = element.scrollWidth - element.clientWidth;
    setAt({
      first: element.scrollLeft < 3,
      last: element.scrollLeft >= max - 3,
      position: Math.min(count, Math.round(element.scrollLeft / (step() || 1)) + 1),
    });
  }, [count]);

  useEffect(() => {
    update();
    window.addEventListener('resize', update);

    return () => window.removeEventListener('resize', update);
  }, [update]);

  const move = (by: number) =>
    track.current?.scrollBy({ left: by * step(), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  };

  return (
    <div className="shell review-layout">
      <div className="review-intro">
        {intro}
        <div className="review-controls">
          <button type="button" className="round" aria-label="Previous reviews" disabled={at.first} onClick={() => move(-1)}>‹</button>
          <button type="button" className="round" aria-label="Next reviews" disabled={at.last} onClick={() => move(1)}>›</button>
          <span className="sample" aria-live="polite">{at.position} / {count}</span>
        </div>
      </div>
      <div className="review-track" tabIndex={0} aria-label="Student testimonials" ref={track} onScroll={update} onKeyDown={onKeyDown}>
        {children}
      </div>
    </div>
  );
}
