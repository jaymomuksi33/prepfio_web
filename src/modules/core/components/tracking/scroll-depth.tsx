'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { trackEvent } from '@/modules/core/lib/analytics';

const THRESHOLDS = [50, 90] as const;

/**
 * Fires `scroll_50` and `scroll_90` once each per page. The pathname dependency
 * resets the seen-set on client navigation, so SPA route changes get fresh
 * milestones. Listens passively to avoid blocking scroll on mobile.
 *
 * Mount once near the root of the layout — not per page.
 */
export function ScrollDepth() {
  const pathname = usePathname();

  useEffect(() => {
    const fired = new Set<number>();

    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      if (max <= 0) return;
      const pct = (window.scrollY / max) * 100;
      for (const threshold of THRESHOLDS) {
        if (pct >= threshold && !fired.has(threshold)) {
          fired.add(threshold);
          trackEvent(`scroll_${threshold}`, { path: pathname });
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  return null;
}
