import Link from 'next/link';
import { ArrowRight, Activity } from 'lucide-react';
import type { LabValuePanelBannerBlock } from '../../types';
import { Button } from '@/modules/core/components/ui/button';
import { BannerShell } from './banner-shell';

/**
 * `LabValuePanel` — EHR-style critical-values table.
 *
 * Visual identity: tabular monospace numerals, three columns (lab /
 * normal range / critical value), banded rows with the critical column
 * in the destructive tint. Activity-pulse icon top-right reinforces the
 * vitals-monitor metaphor.
 *
 * Reads like the panel a charge nurse pulls up before rounds. Aligns
 * with how nurses actually consume lab data — by column, not by row.
 */
export function LabValuePanelBanner({ block }: { block: LabValuePanelBannerBlock }) {
  return (
    <BannerShell tone="surface" className="!p-0" aria-label={block.title}>
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border bg-bg-tint px-5 py-5 sm:px-7 md:px-9">
        <div className="min-w-0 space-y-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
            Vital values
          </p>
          <h3 className="font-display text-[clamp(1.3rem,2vw,1.6rem)] font-medium leading-tight tracking-tight">
            {block.title}
          </h3>
          {block.subline ? (
            <p className="text-sm italic text-ink-soft">{block.subline}</p>
          ) : null}
        </div>
        <Activity size={24} aria-hidden="true" className="shrink-0 text-accent" />
      </div>

      {/* Column headers — desktop only; on mobile each row carries its
          own inline label so the panel reads like a card list. */}
      <div className="hidden gap-2 border-b border-border px-5 py-3 sm:grid sm:grid-cols-[1.2fr_1fr_1fr] sm:px-7 md:px-9">
        <p className="font-mono text-[10px] uppercase tracking-widest text-ink-soft">
          Lab
        </p>
        <p className="font-mono text-[10px] uppercase tracking-widest text-ink-soft">
          Normal
        </p>
        <p className="font-mono text-[10px] uppercase tracking-widest text-destructive">
          Critical
        </p>
      </div>

      <ul className="divide-y divide-border">
        {block.rows.map((row, i) => (
          <li
            key={i}
            className="grid gap-x-3 gap-y-1 px-5 py-3 sm:grid-cols-[1.2fr_1fr_1fr] sm:gap-2 sm:px-7 md:px-9"
          >
            <span className="font-display text-[15px] font-medium tracking-tight text-foreground sm:col-span-1">
              {row.label}
            </span>
            <span className="flex flex-wrap items-baseline gap-x-2 font-mono text-[13px] tabular-nums text-foreground/85 sm:contents">
              <span
                aria-hidden="true"
                className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-ink-soft sm:hidden"
              >
                Normal
              </span>
              <span className="sm:font-mono sm:text-[13px]">{row.normal}</span>
            </span>
            <span
              className="flex flex-wrap items-baseline gap-x-2 font-mono text-[13px] font-semibold tabular-nums sm:contents"
              style={{ color: 'var(--destructive)' }}
            >
              <span
                aria-hidden="true"
                className="font-mono text-[9.5px] font-medium uppercase tracking-[0.22em] sm:hidden"
                style={{ color: 'var(--destructive)' }}
              >
                Critical
              </span>
              <span>{row.critical}</span>
            </span>
          </li>
        ))}
      </ul>

      <div className="border-t border-border bg-bg-tint px-5 py-5 sm:px-7 md:px-9">
        <Button asChild variant="ghost" size="md">
          <Link href={block.cta.href}>
            {block.cta.label}
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </BannerShell>
  );
}
