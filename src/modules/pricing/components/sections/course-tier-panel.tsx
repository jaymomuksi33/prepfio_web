'use client';

import { ArrowRight, Check, ShieldCheck, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Button } from '@/modules/core/components/ui/button';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import { cn } from '@/modules/core/lib/cn';
import type {
  Course,
  CoursePricingDuration,
  CoursePricingTier,
} from '@/modules/courses/types';
import {
  CourseBadge,
  badgeVariantFor,
} from '@/modules/courses/components/ui/course-badge';

interface CourseTierPanelProps {
  readonly course: Course;
  readonly onClose: () => void;
}

const ALL_DURATIONS: readonly CoursePricingDuration[] = ['30', '60', '90', '180'];

const DURATION_DAYS: Record<CoursePricingDuration, number> = {
  '30': 30,
  '60': 60,
  '90': 90,
  '180': 180,
};

const DURATION_LABEL: Record<CoursePricingDuration, string> = {
  '30': '30 days',
  '60': '60 days',
  '90': '90 days',
  '180': '180 days',
};

const DURATION_LABEL_SHORT: Record<CoursePricingDuration, string> = {
  '30': '30d',
  '60': '60d',
  '90': '90d',
  '180': '180d',
};

export function CourseTierPanel({ course, onClose }: CourseTierPanelProps) {
  const availableDurations = useMemo(
    () => ALL_DURATIONS.filter((d) => course.pricingTiers.some((t) => t.prices[d] != null)),
    [course.pricingTiers],
  );

  const [duration, setDuration] = useState<CoursePricingDuration>(() =>
    availableDurations.includes('90')
      ? ('90' as CoursePricingDuration)
      : (availableDurations[0] ?? ('30' as CoursePricingDuration)),
  );

  // Scroll the panel into view when it mounts (i.e. course selected).
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    // Defer so the entrance animation has a frame to start.
    requestAnimationFrame(() => {
      node.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, [course.slug]);

  const guarantee = course.guarantee;

  return (
    <section
      ref={ref}
      id={`tier-panel-${course.slug}`}
      aria-label={`${course.title} — plans`}
      className="section section-deep animate-in-up scroll-mt-24"
    >
      <div className="container space-y-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <span className="font-mono text-[0.7rem] uppercase tracking-widest text-accent">
              Showing plans for
            </span>
            <h2 className="display-h2 text-3xl lg:text-4xl">
              {course.hero.h1}
              {course.hero.h1Accent ? (
                <>
                  {' '}
                  <span className="display-accent">{course.hero.h1Accent}</span>
                </>
              ) : null}
            </h2>
            <p className="lead max-w-2xl text-base lg:text-md">
              {course.hero.credibilitySubline}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 self-start rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-ink-soft transition-colors hover:border-foreground/30 hover:text-foreground sm:self-end"
          >
            Close
            <X size={14} strokeWidth={2.5} aria-hidden="true" />
          </button>
        </header>

        {/* Duration toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-1 rounded-full border border-border bg-card p-1">
            {availableDurations.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDuration(d)}
                className={cn(
                  'rounded-full px-4 py-2 text-sm font-medium transition-colors',
                  duration === d
                    ? 'bg-foreground text-background shadow-sm'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <span className="hidden sm:inline">{DURATION_LABEL[d]}</span>
                <span className="sm:hidden">{DURATION_LABEL_SHORT[d]}</span>
              </button>
            ))}
          </div>

          {availableDurations.includes('180') ? (
            <p className="font-mono text-[0.7rem] uppercase tracking-widest text-success">
              Longer access · lower per-month cost
            </p>
          ) : null}
        </div>

        <ul
          className={cn(
            'grid gap-4 md:gap-5',
            course.pricingTiers.length === 1
              ? 'mx-auto max-w-xl'
              : course.pricingTiers.length === 2
                ? 'md:grid-cols-2'
                : course.pricingTiers.length === 3
                  ? 'md:grid-cols-2 lg:grid-cols-3'
                  : 'md:grid-cols-2 lg:grid-cols-4',
          )}
        >
          {course.pricingTiers.map((tier) => (
            <TierCard
              key={tier.id}
              tier={tier}
              duration={duration}
              guaranteeText={guarantee?.badgeText}
            />
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 pt-2 text-center text-sm text-ink-soft">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck size={14} className="text-success" aria-hidden="true" />
            30-day money-back guarantee
          </span>
          <span className="inline-flex items-center gap-2">
            <Check size={14} className="text-accent" aria-hidden="true" />
            Cancel anytime
          </span>
          <Link
            href={`/${course.slug}`}
            className="inline-flex items-center gap-1 font-medium text-accent underline-offset-4 hover:underline"
          >
            Full {course.hero.h1.toLowerCase()} course page
            <ArrowRight size={12} strokeWidth={2.5} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

interface TierCardProps {
  readonly tier: CoursePricingTier;
  readonly duration: CoursePricingDuration;
  readonly guaranteeText?: string;
}

function TierCard({ tier, duration, guaranteeText }: TierCardProps) {
  const cell = tier.prices[duration] ?? tier.prices[tier.recommendedDuration];
  const effectiveDuration = tier.prices[duration] ? duration : tier.recommendedDuration;
  const isPopular = tier.badge === 'Most Popular';

  if (!cell) {
    return (
      <li className="flex flex-col gap-3 rounded-3xl border border-dashed border-border bg-card/50 p-7 text-sm text-muted-foreground">
        <p className="font-display text-xl tracking-tight text-foreground">{tier.name}</p>
        <p>Not available at this duration.</p>
      </li>
    );
  }

  const perMonthEquivalent = perMonth(cell.sale, effectiveDuration);
  const showPerMonth = effectiveDuration === '90' || effectiveDuration === '180';

  return (
    <li
      className={cn(
        'relative flex flex-col gap-5 rounded-3xl border bg-card p-7 shadow-sm transition-all',
        'hover:-translate-y-0.5 hover:shadow-md',
        isPopular
          ? 'border-accent shadow-glow ring-2 ring-accent/30'
          : 'border-border',
      )}
    >
      {tier.badge ? (
        <CourseBadge
          variant={badgeVariantFor(tier.badge)}
          className="absolute -top-3 left-7 shadow-sm"
        >
          {tier.badge}
        </CourseBadge>
      ) : null}

      <div>
        <p className="font-display text-xl tracking-tight">{tier.name}</p>
        <p className="mt-1.5 text-base text-ink-soft md:text-md">{tier.description}</p>
      </div>

      <div className="space-y-1">
        <div className="flex items-baseline gap-2">
          {cell.original && cell.original > cell.sale ? (
            <span className="font-mono text-sm text-muted-foreground line-through decoration-2 decoration-destructive/60">
              ${cell.original}
            </span>
          ) : null}
          <span className="font-display text-5xl leading-none tracking-tight tabular-nums">
            ${cell.sale}
          </span>
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            / {DURATION_LABEL[effectiveDuration]}
          </span>
        </div>
        {showPerMonth ? (
          <p className="font-mono text-[0.72rem] uppercase tracking-widest text-success">
            ≈ ${perMonthEquivalent}/mo · billed once
          </p>
        ) : null}
        {cell.original && cell.original > cell.sale ? (
          <p className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
            Save ${cell.original - cell.sale}
          </p>
        ) : null}
      </div>

      <ul className="space-y-2.5 text-sm">
        {tier.features.map((f, i) => (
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
              aria-hidden="true"
            />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <p className="text-xs text-muted-foreground">
        <span className="font-mono uppercase tracking-widest">For:</span>{' '}
        {tier.recommendedFor}
      </p>

      <div className="mt-auto space-y-3 pt-2">
        {tier.cta.action === 'signup-modal' ? (
          <SignupTrigger
            variant={isPopular ? 'accent' : 'primary'}
            className="w-full"
          >
            {tier.cta.label}
          </SignupTrigger>
        ) : (
          <Button
            asChild
            variant={isPopular ? 'accent' : 'ghost'}
            className="w-full"
          >
            <Link href={tier.cta.href ?? '#'}>{tier.cta.label}</Link>
          </Button>
        )}

        {guaranteeText ? (
          <p className="flex items-center gap-1.5 text-[0.72rem] leading-snug text-success">
            <ShieldCheck size={12} aria-hidden="true" />
            {guaranteeText} included
          </p>
        ) : null}
      </div>
    </li>
  );
}

function perMonth(price: number, duration: CoursePricingDuration): string {
  const months = DURATION_DAYS[duration] / 30;
  return (price / months).toFixed(2);
}
