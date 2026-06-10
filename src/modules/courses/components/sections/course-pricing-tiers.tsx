'use client';

import Link from 'next/link';
import { Check, ShieldCheck } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from '@/modules/core/components/ui/button';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import { cn } from '@/modules/core/lib/cn';
import { CourseBadge, badgeVariantFor } from '@/modules/courses/components/ui/course-badge';
import { PriceDisplay } from '@/modules/courses/components/ui/price-display';
import { TrustBadge } from '@/modules/courses/components/ui/trust-badge';
import type {
  CoursePricingDuration,
  CoursePricingTier,
  CourseGuarantee,
  CourseSectionHeader,
} from '@/modules/courses/types';

const ALL_DURATIONS: readonly CoursePricingDuration[] = ['30', '60', '90', '180'];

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

interface CoursePricingTiersProps {
  tiers: readonly CoursePricingTier[];
  guarantee?: CourseGuarantee;
  defaultDuration?: CoursePricingDuration;
  /** CMS-driven section header. Falls back to generic defaults when absent. */
  header?: CourseSectionHeader;
}

export function CoursePricingTiers({
  tiers,
  guarantee,
  defaultDuration,
  header,
}: CoursePricingTiersProps) {
  // Only show tabs for durations that at least one tier supports.
  const availableDurations = useMemo(() => {
    return ALL_DURATIONS.filter((d) => tiers.some((t) => t.prices[d] != null));
  }, [tiers]);

  const initialDuration =
    defaultDuration ??
    (availableDurations.includes('90')
      ? ('90' as CoursePricingDuration)
      : availableDurations[0] ?? ('30' as CoursePricingDuration));

  const [duration, setDuration] = useState<CoursePricingDuration>(initialDuration);

  return (
    <section id="pricing" className="section section-deep">
      <div className="container space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">{header?.eyebrow ?? 'Pricing · Lock in today’s price'}</span>
          <h2 className="display-h2 mx-auto max-w-3xl">
            {header?.headline ?? 'Pick a plan.'}{' '}
            <span className="display-accent">{header?.headlineAccent ?? 'Pass the exam.'}</span>
          </h2>
          <p className="lead mx-auto text-center">
            {header?.subline ??
              (guarantee
                ? `Every plan ships with a ${guarantee.badgeText}. No risk on us, all upside on you.`
                : 'Every plan ships with our pass guarantee. No risk on us, all upside on you.')}
          </p>
        </header>

        <div className="flex justify-center">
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
        </div>

        <ul
          className={cn(
            'grid gap-5',
            tiers.length === 1
              ? 'mx-auto max-w-xl'
              : tiers.length === 2
                ? 'md:grid-cols-2'
                : tiers.length === 3
                  ? 'md:grid-cols-2 lg:grid-cols-3'
                  : 'md:grid-cols-2 lg:grid-cols-4',
          )}
        >
          {tiers.map((tier) => {
            const price =
              tier.prices[duration] ?? tier.prices[tier.recommendedDuration];
            const showSelectedDuration = tier.prices[duration] != null;
            const effectiveDuration = showSelectedDuration
              ? duration
              : tier.recommendedDuration;

            return (
              <li
                key={tier.id}
                className={cn(
                  'relative flex flex-col gap-5 rounded-3xl border bg-card p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md',
                  tier.badge === 'Most Popular'
                    ? 'border-accent ring-2 ring-accent/30'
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
                  <p className="mt-1 text-base text-ink-soft md:text-md">{tier.description}</p>
                </div>

                {price ? (
                  <PriceDisplay
                    price={price}
                    durationLabel={DURATION_LABEL[effectiveDuration]}
                    size="xl"
                  />
                ) : (
                  <div className="text-sm text-muted-foreground">
                    Not available at this duration.
                  </div>
                )}

                {!showSelectedDuration && price ? (
                  <p className="text-xs text-muted-foreground">
                    Shown at {DURATION_LABEL[tier.recommendedDuration]} —
                    {' '}
                    {DURATION_LABEL[duration]} not offered for this tier.
                  </p>
                ) : null}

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
                      variant={tier.badge === 'Most Popular' ? 'accent' : 'primary'}
                      className="w-full"
                    >
                      {tier.cta.label}
                    </SignupTrigger>
                  ) : (
                    <Button
                      asChild
                      variant={tier.badge === 'Most Popular' ? 'accent' : 'ghost'}
                      className="w-full"
                    >
                      <Link href={tier.cta.href ?? '#'}>{tier.cta.label}</Link>
                    </Button>
                  )}

                  {guarantee ? (
                    <p className="flex items-center gap-1.5 text-[0.75rem] leading-snug text-success">
                      <ShieldCheck size={12} aria-hidden="true" />
                      {guarantee.badgeText} included
                    </p>
                  ) : null}

                  {tier.trustBadges && tier.trustBadges.length > 0 ? (
                    <ul className="flex flex-wrap gap-x-3 gap-y-1.5 pt-2 border-t border-border/60">
                      {tier.trustBadges.map((b) => (
                        <li key={b}>
                          <TrustBadge badge={b} variant="inline" />
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
