'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { TocEntry } from '../../lib/toc';
import { cn } from '@/modules/core/lib/cn';

/**
 * `TableOfContents` — sticky-sidebar TOC with scroll-spy active-section
 * highlighting.
 *
 * Watches every heading with an ID matching one of the TOC entries via
 * `IntersectionObserver`. The `rootMargin: '-120px 0px -65% 0px'` is
 * deliberate: top offset clears the sticky site header (~64px) plus a
 * 56px breathing buffer; bottom 65% inset means a heading is treated as
 * active when it sits in the top 35% of the viewport. Without that
 * bottom inset, several headings would qualify as visible at once and
 * the "active" state would jitter mid-scroll.
 *
 * The active entry gets a cyan left-border rail + foreground text;
 * inactive entries get a soft border and muted text. Clicking an entry
 * scrolls smoothly via the anchor (the article's heading IDs are minted
 * by `BlockRenderer` from the same `buildToc()` output).
 *
 * Client component — uses hooks and observes the DOM. Kept narrow so
 * the rest of `PostSidebar` can stay server-rendered.
 */
export function TableOfContents({ items }: { readonly items: readonly TocEntry[] }) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? '');

  useEffect(() => {
    if (items.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const first = visible[0];
        if (first) setActiveId(first.target.id);
      },
      { rootMargin: '-120px 0px -65% 0px', threshold: 0 },
    );

    for (const item of items) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <nav aria-label="On this page">
      <p className="mb-4 font-mono text-[12px] uppercase tracking-[0.22em] text-accent">
        On this page
      </p>
      <ol className="space-y-0">
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <li key={item.id}>
              <Link
                href={`#${item.id}`}
                className={cn(
                  'group flex items-start gap-3 border-l-2 py-2.5 pl-4 -ml-0.5 transition-all',
                  isActive
                    ? 'border-accent text-foreground'
                    : 'border-border text-ink-soft hover:border-foreground/40 hover:text-foreground',
                  item.level === 3 && 'pl-8',
                )}
              >
                <span
                  className={cn(
                    'font-display text-[13px] leading-snug',
                    isActive && 'font-medium',
                  )}
                >
                  {item.text}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
