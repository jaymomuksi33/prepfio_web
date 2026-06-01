'use client';

import { ArrowRight, Check } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import type { PassPredictionContent } from '@/modules/sections/types';

/**
 * Presentational client component for the pass-prediction section — owns the
 * scroll-triggered score count-up animation. Content is passed in by the
 * server wrapper (pass-prediction.tsx). The readiness-meter axis labels and
 * marker positions are widget chrome and stay in code.
 */
export function PassPredictionView({ content }: { readonly content: PassPredictionContent }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [score, setScore] = useState(0);
  const target = content.widgetScore;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          let n = 0;
          const id = setInterval(() => {
            n += 1;
            setScore(n);
            if (n >= target) clearInterval(id);
          }, 18);
        }
      },
      { threshold: 0.4 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);

  const deg = (score / 100) * 360;

  return (
    <section ref={ref} id="pass-prediction" className="section">
      <div className="container grid gap-12 md:grid-cols-[0.95fr_1fr] md:items-center">
        <div className="space-y-6">
          <span className="eyebrow">{content.eyebrow}</span>
          <h2 className="display-h2">
            {content.headline} <span className="display-accent">{content.headlineAccent}</span>
          </h2>
          <p className="lead">{content.lead}</p>
          <ul className="space-y-2.5">
            {content.bullets.map((b) => (
              <li key={b} className="flex items-center gap-3 text-sm">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-accent/15 text-accent">
                  <Check size={12} strokeWidth={2.5} />
                </span>
                {b}
              </li>
            ))}
          </ul>
          <SignupTrigger variant="primary" size="md">
            Get started free
            <ArrowRight size={16} />
          </SignupTrigger>
        </div>

        <div className="rounded-3xl border border-border bg-card p-7 shadow-lg">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <div>
              <p className="font-display text-xl tracking-tight">{content.widgetTitle}</p>
              <p className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                {content.widgetMeta}
              </p>
            </div>
          </div>

          <div className="my-6 grid place-items-center">
            <div
              className="grid h-44 w-44 place-items-center rounded-full"
              style={{
                background: `conic-gradient(var(--accent) ${deg}deg, color-mix(in oklch, var(--secondary) 80%, transparent) 0deg)`,
              }}
            >
              <div className="grid h-32 w-32 place-items-center rounded-full bg-card shadow-inner">
                <div className="text-center">
                  <div className="font-display text-5xl leading-none tracking-tight">
                    {score}
                    <span className="text-2xl">%</span>
                  </div>
                  <div className="mt-1 font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                    Pass likelihood
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="relative h-1.5 rounded-full bg-secondary">
              <div className="absolute left-[82%] h-full w-[12%] rounded-full bg-accent/30" />
              <div className="absolute left-[88%] top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-md" />
            </div>
            <div className="flex justify-between font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
              <span>50%</span>
              <span>70%</span>
              <span>90%</span>
            </div>
            <p className="text-xs text-muted-foreground">{content.widgetBandCaption}</p>
          </div>

          <div className="mt-5 space-y-2 border-t border-border pt-4">
            <p className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
              {content.focusLabel}
            </p>
            {content.focus.map((f) => (
              <div key={f.label} className="flex items-center gap-3 text-xs">
                <span className="w-24 shrink-0">{f.label}</span>
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
                  <span className="block h-full bg-accent" style={{ width: `${f.value}%` }} />
                </span>
                <span className="w-9 text-right font-mono">{f.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
