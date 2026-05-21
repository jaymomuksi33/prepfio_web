'use client';

import { ArrowRight, Check } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';

const BULLETS = [
  'Confidence band (not just a score)',
  'Weakest-topic breakdown',
  'Recommended study hours to target',
  'Updates in real-time as you practice',
] as const;

const FOCUS = [
  { label: 'Pharmacology', value: 58 },
  { label: 'Delegation', value: 64 },
  { label: 'Safety', value: 71 },
] as const;

export function PassPrediction() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [score, setScore] = useState(0);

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
            if (n >= 92) clearInterval(id);
          }, 18);
        }
      },
      { threshold: 0.4 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const deg = (score / 100) * 360;

  return (
    <section ref={ref} id="pass-prediction" className="section">
      <div className="container grid gap-12 md:grid-cols-[0.95fr_1fr] md:items-center">
        <div className="space-y-6">
          <span className="eyebrow">Pass prediction</span>
          <h2 className="display-h2">
            Know you&apos;re ready. <span className="display-accent">Before you sit the exam.</span>
          </h2>
          <p className="lead">
            Our prediction model was trained on 412,000 question attempts and 28,000 verified exam
            outcomes. After ~150 questions, we tell you exactly where you stand — with a
            confidence band, not a coin flip.
          </p>
          <ul className="space-y-2.5">
            {BULLETS.map((b) => (
              <li key={b} className="flex items-center gap-3 text-sm">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-accent/15 text-accent">
                  <Check size={12} strokeWidth={2.5} />
                </span>
                {b}
              </li>
            ))}
          </ul>
          <SignupTrigger variant="primary" size="md">
            Start free practice test
            <ArrowRight size={16} />
          </SignupTrigger>
        </div>

        <div className="rounded-3xl border border-border bg-card p-7 shadow-lg">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <div>
              <p className="font-display text-xl tracking-tight">Your NCLEX readiness</p>
              <p className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                Updated 2 min ago · 187 questions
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
            <p className="text-xs text-muted-foreground">
              Confidence band: 82–94%. Most students in this range pass on first attempt.
            </p>
          </div>

          <div className="mt-5 space-y-2 border-t border-border pt-4">
            <p className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
              Focus next:
            </p>
            {FOCUS.map((f) => (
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
