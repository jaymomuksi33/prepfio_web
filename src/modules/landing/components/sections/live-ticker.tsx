'use client';

import { useEffect, useState } from 'react';

const EVENTS = [
  { name: 'Amina', city: 'Houston, TX', exam: 'NCLEX-RN', score: 'passed', time: '2 min ago' },
  { name: 'Jordan', city: 'Tampa, FL', exam: 'TEAS 7', score: 'scored 91%', time: '4 min ago' },
  { name: 'Priya', city: 'Boston, MA', exam: 'HESI A2', score: 'scored 88%', time: '7 min ago' },
  { name: 'Marcus', city: 'Phoenix, AZ', exam: 'NCLEX-PN', score: 'passed', time: '9 min ago' },
  { name: 'Grace', city: 'Atlanta, GA', exam: 'NCLEX-RN', score: 'passed', time: '12 min ago' },
  { name: 'Luis', city: 'Denver, CO', exam: 'ATI Exit', score: 'scored 94%', time: '15 min ago' },
] as const;

export function LiveTicker() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % EVENTS.length), 3200);
    return () => clearInterval(id);
  }, []);

  const e = EVENTS[idx];

  return (
    <div className="border-y border-border bg-bg-tint/60">
      <div className="container flex items-center gap-3 py-2.5 text-sm" key={idx}>
        <span className="relative inline-flex h-2 w-2 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
        </span>
        <p className="flex-1 truncate text-ink-soft animate-in-up">
          <strong className="text-foreground">{e.name}</strong> from {e.city} just {e.score} their{' '}
          <strong className="text-foreground">{e.exam}</strong>
        </p>
        <span className="hidden font-mono text-xs text-muted-foreground sm:inline">{e.time}</span>
      </div>
    </div>
  );
}
