import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import type { PriceTierBannerBlock } from '../../types';
import { Button } from '@/modules/core/components/ui/button';
import { BannerShell } from './banner-shell';

/**
 * `PriceTierBanner` — inline three-tier price comparison.
 *
 * Visual identity: three equal columns with one highlighted (typically
 * the middle / Pass-first tier) — the highlighted column is inverted
 * (dark background, light text) and carries a "Most popular" eyebrow.
 * Each column carries name, tagline, price, 3-4 feature bullets, no
 * per-tier CTA — the banner-level CTA routes to the full pricing
 * page where the actual purchase happens.
 *
 * Designed for *mid-funnel* posts where pricing context helps but a
 * full pricing comparison would be overkill.
 */
export function PriceTierBanner({ block }: { block: PriceTierBannerBlock }) {
  return (
    <BannerShell tone="surface" className="!p-0" aria-label={block.headline}>
      <div className="border-b border-border bg-bg-tint p-5 sm:p-7 md:p-9">
        <p className="font-mono text-[12px] uppercase tracking-[0.22em] text-accent">
          Pricing snapshot
        </p>
        <h3 className="mt-2 font-display text-[clamp(1.4rem,2.2vw,1.8rem)] font-medium leading-tight tracking-tight">
          {block.headline}
        </h3>
        {block.subline ? (
          <p className="mt-2 text-[15px] italic text-ink-soft">{block.subline}</p>
        ) : null}
      </div>

      <ul className="grid divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
        {block.tiers.map((tier, i) => {
          const highlighted = tier.highlight === true;
          return (
            <li
              key={i}
              className={
                highlighted
                  ? 'relative bg-foreground p-5 text-background sm:p-7 md:p-9'
                  : 'p-5 sm:p-7 md:p-9'
              }
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p
                  className={
                    highlighted
                      ? 'font-mono text-[12px] uppercase tracking-[0.22em] text-accent'
                      : 'font-mono text-[12px] uppercase tracking-[0.22em] text-ink-soft'
                  }
                >
                  {tier.name}
                </p>
                {highlighted ? (
                  <span className="rounded-full border border-accent/50 bg-accent/15 px-2.5 py-1 font-mono text-[12px] uppercase tracking-widest text-accent">
                    Most popular
                  </span>
                ) : null}
              </div>
              <p
                className={
                  highlighted
                    ? 'mt-3 font-display text-[clamp(1.6rem,2.6vw,2.1rem)] font-medium tracking-tight tabular-nums'
                    : 'mt-3 font-display text-[clamp(1.6rem,2.6vw,2.1rem)] font-medium tracking-tight tabular-nums text-foreground'
                }
              >
                {tier.price}
              </p>
              <p
                className={
                  highlighted
                    ? 'mt-1 text-[13px] italic text-background/70'
                    : 'mt-1 text-[13px] italic text-ink-soft'
                }
              >
                {tier.tagline}
              </p>
              <ul className="mt-5 space-y-2">
                {tier.features.map((feat, j) => (
                  <li
                    key={j}
                    className="grid grid-cols-[auto_1fr] gap-2 text-[13px] leading-relaxed"
                  >
                    <Check
                      size={14}
                      aria-hidden="true"
                      className={highlighted ? 'mt-0.5 text-accent' : 'mt-0.5 text-accent'}
                    />
                    <span
                      className={
                        highlighted ? 'text-background/85' : 'text-foreground/85'
                      }
                    >
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>

      <div className="border-t border-border p-5 sm:p-7 md:p-9">
        <Button asChild variant="primary" size="md">
          <Link href={block.cta.href}>
            {block.cta.label}
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </BannerShell>
  );
}
