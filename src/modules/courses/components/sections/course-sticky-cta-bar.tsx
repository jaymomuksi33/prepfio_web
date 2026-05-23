'use client';

import { ArrowRight } from 'lucide-react';
import { Button } from '@/modules/core/components/ui/button';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import { StickyBar } from '@/modules/courses/components/ui/sticky-bar';
import { PriceDisplay } from '@/modules/courses/components/ui/price-display';
import type { CoursePricingTier } from '@/modules/courses/types';

interface CourseStickyCtaBarProps {
  /** Course title shown on the left of the bar. */
  courseTitle: string;
  /** Recommended tier to feature. */
  recommendedTier: CoursePricingTier;
}

export function CourseStickyCtaBar({
  courseTitle,
  recommendedTier,
}: CourseStickyCtaBarProps) {
  const price = recommendedTier.prices[recommendedTier.recommendedDuration];
  const ctaLabel = recommendedTier.cta.label;

  return (
    <StickyBar showAfterY={900}>
      <div className="container flex items-center justify-between gap-3 py-3">
        <div className="flex min-w-0 flex-col">
          <span className="truncate font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
            {courseTitle} · {recommendedTier.name}
          </span>
          {price ? (
            <PriceDisplay price={price} size="sm" className="mt-0.5" />
          ) : (
            <span className="font-display text-base">View pricing</span>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {recommendedTier.cta.action === 'signup-modal' ? (
            <SignupTrigger size="md" variant="primary">
              {ctaLabel}
              <ArrowRight size={16} aria-hidden="true" />
            </SignupTrigger>
          ) : (
            <Button asChild size="md" variant="primary">
              <a href={recommendedTier.cta.href ?? '#pricing'}>
                {ctaLabel}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </Button>
          )}
        </div>
      </div>
    </StickyBar>
  );
}
