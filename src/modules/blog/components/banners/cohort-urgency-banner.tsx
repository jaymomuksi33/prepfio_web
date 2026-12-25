import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { CohortStatus, CohortUrgencyBannerBlock } from '../../types';
import { Button } from '@/modules/core/components/ui/button';
import { BannerShell } from './banner-shell';

/**
 * `CohortUrgencyBanner` — live availability board.
 *
 * Inverted (dark) chrome to feel "live". Status dots + pills colour-code
 * each cohort using existing semantic theme tokens (`--success`, `--warning`,
 * `--destructive`). The leading pulse dot is shared CSS (`.eyebrow::before`
 * keyframes are global) — we reuse the animation here for the "live" cue.
 *
 * @example
 *   { kind: 'cohort-urgency', headline: 'Next cohort starts soon',
 *     subline: '...', cohorts: [{ startDate: 'Jun 03', label: '...',
 *     status: 'open' }, ...], cta: {...} }
 */

const STATUS_LABEL: Record<CohortStatus, string> = {
  open: 'Open',
  filling: 'Filling',
  'few-left': 'Few left',
  'sold-out': 'Sold out',
};

const STATUS_STYLE: Record<CohortStatus, { readonly chip: string; readonly dot: string }> = {
  open: { chip: 'text-success-text border-success/30 bg-success/10', dot: 'bg-success' },
  filling: { chip: 'text-warning-text border-warning/30 bg-warning/10', dot: 'bg-warning' },
  'few-left': { chip: 'text-destructive border-destructive/30 bg-destructive/10', dot: 'bg-destructive' },
  'sold-out': { chip: 'text-ink-soft border-border bg-background/10', dot: 'bg-ink-soft' },
};

export function CohortUrgencyBanner({ block }: { block: CohortUrgencyBannerBlock }) {
  return (
    <BannerShell tone="inverted" aria-label={block.headline}>
      <div className="grid gap-7 md:grid-cols-[1.1fr_1fr] md:items-start md:gap-10">
        <div className="space-y-4">
          <p className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.22em] text-accent">
            <span
              aria-hidden="true"
              className="relative grid h-2 w-2 place-items-center"
            >
              <span className="absolute inset-0 rounded-full bg-accent opacity-75 animate-ping" />
              <span className="relative h-2 w-2 rounded-full bg-accent" />
            </span>
            Live availability
          </p>
          <h3 className="font-display text-[clamp(1.5rem,2.4vw,1.95rem)] font-medium leading-tight tracking-tight text-background">
            {block.headline}
          </h3>
          <p className="text-[15px] leading-relaxed text-background/90 max-w-[44ch]">
            {block.subline}
          </p>
          <Button asChild variant="primary" size="md" className="mt-2">
            <Link href={block.cta.href}>
              {block.cta.label}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <ul
          className="divide-y rounded-2xl border border-background/15 bg-background/5"
          style={{ borderColor: 'rgba(255,255,255,0.12)' }}
        >
          {block.cohorts.map((c, i) => {
            const style = STATUS_STYLE[c.status];
            return (
              <li
                key={i}
                className="flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3 sm:grid sm:grid-cols-[auto_1fr_auto] sm:gap-4"
                style={{ borderColor: 'rgba(255,255,255,0.12)' }}
              >
                <span className="font-mono text-sm tabular-nums text-background/90">
                  {c.startDate}
                </span>
                <span className="min-w-0 flex-1 text-sm text-background sm:flex-none">
                  {c.label}
                </span>
                <span
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[12px] uppercase tracking-widest ${style.chip}`}
                >
                  <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                  {STATUS_LABEL[c.status]}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </BannerShell>
  );
}
