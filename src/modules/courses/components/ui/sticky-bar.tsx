'use client';

import * as React from 'react';
import { cn } from '@/modules/core/lib/cn';

interface StickyBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Visible only after the user scrolls past this px threshold. */
  readonly showAfterY?: number;
  /** ID of the element to observe — when out of viewport from above, bar shows. */
  readonly observeAnchor?: string;
}

/**
 * Page-wide bottom-anchored bar. Either scroll-based or anchor-based:
 * - `showAfterY`: bar appears after window.scrollY > threshold.
 * - `observeAnchor`: bar appears when the matching element scrolls above the viewport.
 *
 * Slides up from the bottom on show; uses CSS transform for transitions.
 */
export function StickyBar({
  showAfterY = 800,
  observeAnchor,
  className,
  children,
  ...rest
}: StickyBarProps) {
  const [shown, setShown] = React.useState(false);

  React.useEffect(() => {
    if (observeAnchor) {
      const target = document.getElementById(observeAnchor);
      if (!target) return;
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            // Show bar when the anchor has scrolled above the viewport.
            const aboveViewport =
              entry.boundingClientRect.top < 0 && !entry.isIntersecting;
            setShown(aboveViewport);
          }
        },
        { threshold: 0, rootMargin: '0px 0px -100% 0px' },
      );
      observer.observe(target);
      return () => observer.disconnect();
    }

    const onScroll = () => setShown(window.scrollY > showAfterY);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [observeAnchor, showAfterY]);

  return (
    <div
      data-shown={shown}
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 transition-transform duration-300 ease-out',
        'translate-y-full data-[shown=true]:translate-y-0',
        'pointer-events-none',
        className,
      )}
      aria-hidden={!shown}
      {...rest}
    >
      <div className="pointer-events-auto border-t border-border/80 bg-popover/95 backdrop-blur-xl pb-[env(safe-area-inset-bottom)]">
        {children}
      </div>
    </div>
  );
}
