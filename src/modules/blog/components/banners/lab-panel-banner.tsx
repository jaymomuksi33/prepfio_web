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
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border bg-bg-tint px-7 py-5 md:px-9">
        <div className="space-y-1">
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
        <Activity size={24} aria-hidden="true" className="text-accent" />
      </div>

      {/* Column headers */}
      <div className="grid grid-cols-[1.2fr_1fr_1fr] gap-2 border-b border-border px-7 py-3 md:px-9">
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
            className="grid grid-cols-[1.2fr_1fr_1fr] gap-2 px-7 py-3 md:px-9"
          >
            <span className="font-display text-[15px] font-medium tracking-tight text-foreground">
              {row.label}
            </span>
            <span className="font-mono text-[13px] tabular-nums text-foreground/85">
              {row.normal}
            </span>
            <span
              className="font-mono text-[13px] font-semibold tabular-nums"
              style={{ color: 'var(--destructive)' }}
            >
              {row.critical}
            </span>
          </li>
        ))}
      </ul>

      <div className="border-t border-border bg-bg-tint px-7 py-5 md:px-9">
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
