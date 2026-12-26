'use client';

import { useEffect, useRef, useState } from 'react';
import type { Stat } from '@/modules/stats/types';

function formatStatValue(value: number, format: Stat['format']): string {
  if (format === 'rating') return value.toFixed(1);
  if (format === 'percent') return Math.round(value).toString();
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${Math.round(value / 1_000)}k`;
  return Math.round(value).toString();
}

/**
 * A single stat rendered as a scroll-triggered count-up.
 *
 * The display value is seeded with the *real* `stat.value`, not 0, so the
 * server-rendered HTML, the no-JS fallback, and any mid-load screenshot all
 * show the true figure — never a frozen "0% pass rate". The count-up is a
 * progressive enhancement: when the element first scrolls into view it restarts
 * from 0 and animates up. Seeding with the real value also keeps the initial
 * client render identical to the SSR markup, so there is no hydration mismatch.
 */
function CountUp({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const started = useRef(false);
  const [val, setVal] = useState(stat.value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started.current) {
            started.current = true;
            const start = performance.now();
            const duration = 1200;
            const tick = (t: number) => {
              const p = Math.min(1, (t - start) / duration);
              const eased = 1 - Math.pow(1 - p, 3);
              setVal(eased * stat.value);
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          }
        });
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [stat.value]);

  return (
    <div ref={ref} className="font-display text-5xl leading-none tracking-tight md:text-6xl">
      {formatStatValue(val, stat.format)}
      <span
        className={
          stat.format === 'rating'
            ? 'ml-1 text-2xl text-warning-text'
            : 'text-3xl text-accent'
        }
      >
        {stat.suffix}
      </span>
    </div>
  );
}

interface StatsSectionProps {
  stats: readonly Stat[];
}

export function StatsSection({ stats }: StatsSectionProps) {
  return (
    <section className="section pb-0">
      <div className="container">
        <ul className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-10">
          {stats.map((s) => (
            <li key={s.id} className="space-y-2 text-center md:text-left">
              <CountUp stat={s} />
              <p className="text-sm text-ink-soft">{s.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
