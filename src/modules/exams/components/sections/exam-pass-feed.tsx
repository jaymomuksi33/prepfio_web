'use client';

import { useEffect, useState } from 'react';

interface PassEvent {
  readonly name: string;
  readonly city: string;
  readonly outcome: string;
  readonly time: string;
}

interface ExamPassFeedProps {
  readonly events: readonly PassEvent[];
}

/**
 * Rotating live ticker of recent passes — exam-page variant. Lighter chrome
 * than the homepage `CredentialStrip` (which carries reviews + schools too).
 * Pure social-proof signal: "people like you passed minutes ago."
 *
 * Mock data for now — should be wired to a real "recent passes" feed before
 * launch (or kept as rotating editorial entries with the placeholder marker).
 */
export function ExamPassFeed({ events }: ExamPassFeedProps) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (events.length < 2) return;
    const id = setInterval(() => setIdx((i) => (i + 1) % events.length), 3200);
    return () => clearInterval(id);
  }, [events.length]);

  if (events.length === 0) return null;
  const e = events[idx];

  return (
    <section aria-label="Recent passes" className="border-y border-border bg-bg-tint/60">
      <div className="container flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3 text-sm">
          <span className="relative inline-flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
          </span>
          <p key={idx} className="flex-1 text-ink-soft animate-in-up">
            <strong className="text-foreground">{e.name}</strong>{' '}
            <span className="text-muted-foreground">from {e.city}</span> just{' '}
            <strong className="text-foreground">{e.outcome}</strong>
          </p>
        </div>
        <span className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground sm:ml-4">
          {e.time}
        </span>
      </div>
    </section>
  );
}
