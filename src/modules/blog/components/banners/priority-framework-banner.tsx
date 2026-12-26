import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { PriorityFrameworkBannerBlock } from '../../types';
import { Button } from '@/modules/core/components/ui/button';
import { BannerShell } from './banner-shell';

/**
 * `PriorityFrameworkBanner` — visual pyramid of the 5-tier priority
 * framework (ABC → Acute → Safety → Maslow → Now-vs-delegate).
 *
 * Visual identity: triage-tag colour coding (red for tier 1, descending
 * to green at tier 5), each tier rendered as a horizontal bar that
 * tapers toward the bottom. The colour gradient reflects clinical
 * triage convention — the same colours a nurse sees on a real triage
 * tag.
 *
 * Tier 1 = ABC (critical / red). Tier 5 = action-vs-delegate (lowest
 * urgency / green). Tier index drives both the colour and the bar
 * width.
 */

const TIER_TONES: readonly { readonly bar: string; readonly text: string; readonly dot: string }[] = [
  // Tier 1 — destructive (red triage)
  { bar: 'bg-destructive/20 border-destructive/40', text: 'text-destructive', dot: 'bg-destructive' },
  // Tier 2 — warning (yellow triage)
  { bar: 'bg-warning/20 border-warning/40', text: 'text-warning-text', dot: 'bg-warning' },
  // Tier 3 — accent (blue — safety)
  { bar: 'bg-accent/15 border-accent/40', text: 'text-accent', dot: 'bg-accent' },
  // Tier 4 — primary (blue — physical)
  { bar: 'bg-primary/15 border-primary/40', text: 'text-primary', dot: 'bg-primary' },
  // Tier 5 — success (green — delegate/act)
  { bar: 'bg-success/15 border-success/40', text: 'text-success-text', dot: 'bg-success' },
];

export function PriorityFrameworkBanner({ block }: { block: PriorityFrameworkBannerBlock }) {
  return (
    <BannerShell tone="surface" aria-label={block.title}>
      <div className="space-y-6">
        <div className="space-y-2 max-w-[60ch]">
          <p className="font-mono text-[12px] uppercase tracking-[0.22em] text-accent">
            Priority framework
          </p>
          <h3 className="font-display text-[clamp(1.4rem,2.2vw,1.85rem)] font-medium leading-tight tracking-tight">
            {block.title}
          </h3>
          {block.subline ? (
            <p className="text-[15px] italic text-ink-soft">{block.subline}</p>
          ) : null}
        </div>

        <ol className="space-y-2">
          {block.tiers.map((tier, i) => {
            const tone = TIER_TONES[i] ?? TIER_TONES[0];
            // Bars taper top-to-bottom: tier 1 = 100%, tier 5 = 76%. The
            // visual pyramid is intentional even on mobile — `min-w-0` on
            // the inner span lets labels truncate gracefully on the
            // narrowest bottom tier.
            const widthPct = 100 - i * 6;
            return (
              <li key={i} className="flex items-stretch">
                <div
                  className={`grid grid-cols-[auto_auto_minmax(0,1fr)] items-center gap-3 rounded-xl border px-3 py-3 sm:px-4 ${tone?.bar ?? ''}`}
                  style={{ width: `${widthPct}%` }}
                >
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${tone?.dot ?? 'bg-accent'}`}
                  />
                  <span
                    className={`font-mono text-[12px] font-semibold uppercase tracking-widest ${tone?.text ?? 'text-accent'}`}
                  >
                    Tier {i + 1}
                  </span>
                  <span className="grid min-w-0 grid-cols-1 md:grid-cols-[auto_minmax(0,1fr)] md:gap-3">
                    <span className="font-display text-[15px] font-medium leading-snug tracking-tight text-foreground">
                      {tier.label}
                    </span>
                    <span className="text-[13px] italic leading-snug text-ink-soft">
                      {tier.note}
                    </span>
                  </span>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="pt-2">
          <Button asChild variant="ghost" size="md">
            <Link href={block.cta.href}>
              {block.cta.label}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </BannerShell>
  );
}
