'use client';

import { Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { CredentialStripContent } from '@/modules/sections/types';

/**
 * Presentational client component for the trust strip — owns the rotating
 * live-ticker interval. Content is passed in by the server wrapper
 * (credential-strip.tsx), which fetches the `sections/credential-strip`
 * singleton.
 */
export function CredentialStripView({ content }: { readonly content: CredentialStripContent }) {
  const { rating, ratingLabel, reviewCount, platforms, liveEvents, schoolsLabel, schools } = content;
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (liveEvents.length === 0) return;
    const id = setInterval(() => setIdx((i) => (i + 1) % liveEvents.length), 3200);
    return () => clearInterval(id);
  }, [liveEvents.length]);

  const e = liveEvents[idx];

  return (
    <section aria-label="Trust signals" className="border-y border-border bg-bg-tint/60">
      <div className="container space-y-5 py-8">
        {/* Row 1 — rating · platforms · live ticker */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-8">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-warning-text">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={18} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <div className="leading-tight">
              <p className="text-sm">
                <strong className="font-display text-lg tracking-tight">{rating}</strong>{' '}
                <span className="text-ink-soft">— {ratingLabel}</span>
              </p>
              <p className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                {reviewCount}
              </p>
            </div>
          </div>

          <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 font-display text-base tracking-tight text-ink-soft">
            {platforms.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>

          {e ? (
            <div className="flex items-center gap-3 text-sm md:max-w-sm">
              <span className="relative inline-flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              <p key={idx} className="flex-1 truncate text-ink-soft animate-in-up">
                <strong className="text-foreground">{e.name}</strong> from {e.city} just {e.score}{' '}
                their <strong className="text-foreground">{e.exam}</strong>
                <span className="ml-2 hidden font-mono text-xs text-muted-foreground sm:inline">
                  · {e.time}
                </span>
              </p>
            </div>
          ) : null}
        </div>

        {/* Row 2 — named schools */}
        <div className="space-y-3 border-t border-border/60 pt-5">
          <p className="text-center font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
            {schoolsLabel}
          </p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 md:grid-cols-6">
            {schools.map((s) => (
              <li key={s.name} className="flex flex-col items-center gap-0.5 text-center text-ink-soft">
                <span className="font-display text-sm tracking-tight sm:text-base md:text-lg">
                  {s.name}
                </span>
                <span className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground sm:text-[0.75rem]">
                  {s.sub}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
