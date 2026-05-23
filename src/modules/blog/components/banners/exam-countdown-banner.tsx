import Link from 'next/link';
import { ArrowRight, CalendarClock } from 'lucide-react';
import type { ExamCountdownBannerBlock } from '../../types';
import { Button } from '@/modules/core/components/ui/button';
import { BannerShell } from './banner-shell';

/**
 * `ExamCountdownBanner` — days-until-exam countdown with personalised
 * study-plan CTA.
 *
 * Visual identity: oversized tabular-numeral countdown sits left,
 * separated from the right column by a vertical rule. The countdown
 * digit treatment matches our `StatBanner` numerals — single visual
 * language for "this is the data point we want you to feel." A small
 * `CalendarClock` icon sits beside the date.
 *
 * Static `daysOut` in the visual mockup. When user auth + saved exam
 * date land, this becomes a personalised computed value — the component
 * shape does not change.
 */
export function ExamCountdownBanner({ block }: { block: ExamCountdownBannerBlock }) {
  return (
    <BannerShell tone="inverted" aria-label={block.headline}>
      <div
        className="pointer-events-none absolute -left-12 -bottom-16 h-44 w-44 rounded-full opacity-30"
        aria-hidden="true"
        style={{ background: 'radial-gradient(circle, var(--accent), transparent 70%)' }}
      />

      <div className="relative grid gap-7 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-10">
        {/* Big number */}
        <div className="space-y-1 md:border-r md:border-background/15 md:pr-10">
          <p className="font-mono text-[12px] uppercase tracking-[0.22em] text-accent">
            Days to your exam
          </p>
          <p
            className="font-display font-medium leading-none tracking-tighter tabular-nums"
            style={{ fontSize: 'clamp(3.5rem, 8vw, 6rem)' }}
          >
            {block.daysOut}
          </p>
        </div>

        {/* Body */}
        <div className="space-y-3">
          <h3 className="font-display text-[clamp(1.4rem,2.2vw,1.85rem)] font-medium leading-tight tracking-tight text-background">
            {block.headline}
            {block.italicAccent ? (
              <>
                {' '}
                <span className="italic">{block.italicAccent}</span>
              </>
            ) : null}
          </h3>
          <p className="text-[15px] leading-relaxed text-background/90">
            {block.body}
          </p>
          <p className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-widest text-accent">
            <CalendarClock size={12} aria-hidden="true" />
            {block.examLabel} · {block.examDate}
          </p>
        </div>

        {/* CTA */}
        <Button asChild variant="primary" size="md" className="md:self-end">
          <Link href={block.cta.href}>
            {block.cta.label}
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </BannerShell>
  );
}
