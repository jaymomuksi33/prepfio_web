'use client';

import { useEffect } from 'react';
import { trackEvent, type AnalyticsParams } from '@/modules/core/lib/analytics';

interface PageEventProps {
  /** GA4-style event name, e.g. `view_post`, `view_pricing`. */
  name: string;
  /** Extra primitive params merged into the dataLayer push. */
  params?: AnalyticsParams;
}

/**
 * Fires a single `trackEvent(name, params)` on mount. Drop one into a Server
 * Component to instrument a page surface without converting the whole tree to a
 * client component. Effect deps are stable per render, so it fires once per
 * navigation — GTM's History Change trigger handles the standard `page_view`.
 */
export function PageEvent({ name, params }: PageEventProps) {
  useEffect(() => {
    trackEvent(name, params);
  }, [name, params]);
  return null;
}
