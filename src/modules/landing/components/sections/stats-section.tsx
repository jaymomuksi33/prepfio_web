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

function CountUp({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const started = useRef(false);
  const [val, setVal] = useState(0);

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
            ? 'ml-1 text-2xl text-warning'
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
