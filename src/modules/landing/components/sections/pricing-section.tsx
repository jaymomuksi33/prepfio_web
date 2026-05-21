'use client';

import { Check, Quote } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from '@/modules/core/components/ui/button';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import { cn } from '@/modules/core/lib/cn';
import type { PricingPlan, PricingTerm } from '@/modules/pricing/types';

/**
 * PLACEHOLDER micro-testimonial near the price ask. Per blueprint §4 — social
 * proof adjacent to the conversion ask is one of the three highest-leverage
 * spots for testimonials. Will be replaced via CMS.
 */
const PRICING_MICRO_QUOTE = {
  text: 'Less than what I paid for one review book. I passed in 85 questions.',
  name: 'Ashley M.',
  outcome: 'NCLEX-RN · first-try pass',
};

interface PricingSectionProps {
  plans: readonly PricingPlan[];
}

export function PricingSection({ plans }: PricingSectionProps) {
  const [term, setTerm] = useState<PricingTerm>('30');
  const visible = useMemo(() => plans.filter((p) => p.term === term), [plans, term]);

  return (
    <section id="pricing" className="section">
      <div className="container space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">Simple pricing · Cancel anytime</span>
          <h2 className="display-h2 mx-auto max-w-3xl">
            Less than a textbook. <span className="display-accent">Worth more than your time.</span>
          </h2>
          <p className="lead mx-auto text-center">
            Every plan includes a 30-day money-back guarantee. If it doesn&apos;t help you pass,
            you don&apos;t pay.
          </p>
        </header>

        <div className="flex justify-center">
          <div className="inline-flex items-center gap-1 rounded-full border border-border bg-card p-1">
            <button
              type="button"
              onClick={() => setTerm('30')}
              className={cn(
                'rounded-full px-4 py-2 text-sm font-medium transition-colors',
                term === '30'
                  ? 'bg-foreground text-background shadow-sm'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              30-day
            </button>
            <button
              type="button"
              onClick={() => setTerm('90')}
              className={cn(
                'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors',
                term === '90'
                  ? 'bg-foreground text-background shadow-sm'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              90-day
              <span className="rounded-full bg-accent px-2 py-0.5 font-mono text-[0.75rem] font-semibold uppercase tracking-widest text-accent-foreground">
                Save 45%
              </span>
            </button>
          </div>
        </div>

        <figure className="mx-auto flex max-w-2xl items-start gap-3 rounded-2xl border border-border bg-card px-5 py-4 shadow-sm">
          <Quote size={16} className="mt-1 shrink-0 text-accent" />
          <div className="flex-1 text-sm leading-snug">
            <blockquote className="italic text-foreground">
              &ldquo;{PRICING_MICRO_QUOTE.text}&rdquo;
            </blockquote>
            <figcaption className="mt-1 font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
              {PRICING_MICRO_QUOTE.name} · {PRICING_MICRO_QUOTE.outcome}
            </figcaption>
          </div>
        </figure>

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {visible.map((p) => (
            <li
              key={p.id}
              className={cn(
                'relative flex flex-col gap-5 rounded-3xl border bg-card p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md',
                p.popular ? 'border-accent ring-2 ring-accent/30' : 'border-border',
              )}
            >
              {p.highlight ? (
                <span className="absolute -top-3 left-7 rounded-full bg-accent px-2.5 py-1 font-mono text-[0.75rem] uppercase tracking-widest text-accent-foreground shadow-sm">
                  {p.highlight}
                </span>
              ) : null}
              <div>
                <p className="font-display text-xl tracking-tight">{p.name}</p>
                <p className="mt-1 text-base text-ink-soft md:text-md">{p.description}</p>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-display text-5xl leading-none tracking-tight">
                  ${p.price}
                </span>
                <span className="font-mono text-xs text-muted-foreground">/plan</span>
              </div>
              <ul className="space-y-2.5 text-sm">
                {p.features.map((f, i) => (
                  <li
                    key={f}
                    className={cn(
                      'flex items-start gap-2.5',
                      i === 0 && 'font-medium text-foreground',
                    )}
                  >
                    <Check
                      size={14}
                      strokeWidth={2.5}
                      className="mt-0.5 shrink-0 text-accent"
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-2">
                {p.popular ? (
                  <SignupTrigger variant="accent" className="w-full">
                    Get {p.name}
                  </SignupTrigger>
                ) : (
                  <Button variant="ghost" className="w-full" asChild>
                    <a href="#">Get {p.name}</a>
                  </Button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
