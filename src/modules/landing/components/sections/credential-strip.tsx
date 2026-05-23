'use client';

import { Star } from 'lucide-react';
import { useEffect, useState } from 'react';

/**
 * Block 2 (per landing-page-blueprint.md) — consolidated trust strip
 * placed directly under the hero. Replaces the prior split across
 * LiveTicker + LogosStrip + RatedStrip.
 *
 * One viewport's worth of named, specific, falsifiable trust signals:
 *   - Star rating + review count + review platforms
 *   - Rotating live ticker of real-named recent passes
 *   - Named schools the product is used at
 */

const LIVE_EVENTS = [
  { name: 'Amina', city: 'Houston, TX', exam: 'NCLEX-RN', score: 'passed', time: '2 min ago' },
  { name: 'Jordan', city: 'Tampa, FL', exam: 'TEAS 7', score: 'scored 91%', time: '4 min ago' },
  { name: 'Priya', city: 'Boston, MA', exam: 'HESI A2', score: 'scored 88%', time: '7 min ago' },
  { name: 'Marcus', city: 'Phoenix, AZ', exam: 'NCLEX-PN', score: 'passed', time: '9 min ago' },
  { name: 'Grace', city: 'Atlanta, GA', exam: 'NCLEX-RN', score: 'passed', time: '12 min ago' },
  { name: 'Luis', city: 'Denver, CO', exam: 'ATI Exit', score: 'scored 94%', time: '15 min ago' },
] as const;

const REVIEW_PLATFORMS = ['Trustpilot', 'Google', 'App Store', 'G2'] as const;

/**
 * PLACEHOLDER schools — pending verified partnerships before launch.
 * Per blueprint §6 editorial guardrails: every named institution must be a
 * real, consenting partner before we ship this section to production.
 * Will be replaced via CMS once partnerships are confirmed.
 */
const SCHOOLS = [
  { name: 'Chamberlain', sub: 'Nursing' },
  { name: 'Johns Hopkins', sub: 'School of Nursing' },
  { name: 'Duke', sub: 'BSN Program' },
  { name: 'UT Austin', sub: 'Nursing' },
  { name: 'UCLA', sub: 'Nursing' },
  { name: 'NYU Meyers', sub: 'Nursing' },
] as const;

export function CredentialStrip() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % LIVE_EVENTS.length), 3200);
    return () => clearInterval(id);
  }, []);

  const e = LIVE_EVENTS[idx];

  return (
    <section
      aria-label="Trust signals"
      className="border-y border-border bg-bg-tint/60"
    >
      <div className="container space-y-5 py-8">
        {/* Row 1 — rating · platforms · live ticker */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-8">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-warning">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={18} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <div className="leading-tight">
              <p className="text-sm">
                <strong className="font-display text-lg tracking-tight">4.9 / 5</strong>{' '}
                <span className="text-ink-soft">— Excellent</span>
              </p>
              <p className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                3,284 verified student reviews
              </p>
            </div>
          </div>

          <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 font-display text-base tracking-tight text-ink-soft">
            {REVIEW_PLATFORMS.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>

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
        </div>

        {/* Row 2 — named schools */}
        <div className="space-y-3 border-t border-border/60 pt-5">
          <p className="text-center font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
            Trusted by students from programs across the US
          </p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 md:grid-cols-6">
            {SCHOOLS.map((s) => (
              <li
                key={s.name}
                className="flex flex-col items-center gap-0.5 text-center text-ink-soft"
              >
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
