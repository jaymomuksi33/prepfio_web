'use client';

import { useEffect, useState } from 'react';

interface ScrollSpyOptions {
  /** Element IDs to observe, in document order. Pass a stable reference. */
  readonly ids: readonly string[];
  /**
   * rootMargin for the underlying `IntersectionObserver`. Tunes WHERE on
   * the viewport the active section is detected. Default
   * `'-25% 0px -70% 0px'` shrinks the root to a 5% horizontal band sitting
   * 25%–30% from the top of the viewport — when a section's bounding box
   * crosses that band, it becomes the active id.
   *
   * @see https://developer.mozilla.org/en-US/docs/Web/API/IntersectionObserver/rootMargin
   */
  readonly rootMargin?: string;
}

/**
 * Scroll-spy hook — returns the id of the section currently in the upper
 * reading zone of the viewport.
 *
 * Used to drive scrollytelling layouts (e.g. vertical-tab catalog on the
 * pricing/home pages) where a sticky sidebar's "active" state needs to
 * follow which panel the user is reading. Combine with smooth-scroll
 * anchored links for click-to-section navigation.
 *
 * Returns `null` until the first observation fires — render the default
 * active id while waiting. SSR-safe: the effect only runs on the client
 * so the server-rendered output never mismatches.
 *
 * @example
 *   const activeId = useScrollSpy({ ids: ['nclex', 'teas', 'np'] });
 *   // → 'nclex' (or null until first scroll/mount)
 *
 * @param options.ids        Section ids to observe.
 * @param options.rootMargin Optional IntersectionObserver rootMargin override.
 * @returns The active section id, or `null` until first observation.
 */
export function useScrollSpy({
  ids,
  rootMargin = '-25% 0px -70% 0px',
}: ScrollSpyOptions): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (ids.length === 0) return;

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Multiple sections may fire at once (during fast scroll across short
        // sections). Pick the one with the smallest top distance to the band
        // — closest to "I'm reading this right now".
        const intersecting = entries.filter((e) => e.isIntersecting);
        if (intersecting.length === 0) return;
        const topMost = intersecting.reduce((best, candidate) =>
          candidate.boundingClientRect.top < best.boundingClientRect.top ? candidate : best,
        );
        setActiveId(topMost.target.id);
      },
      { rootMargin, threshold: 0 },
    );

    for (const el of elements) observer.observe(el);

    return () => observer.disconnect();
  }, [ids, rootMargin]);

  return activeId;
}
