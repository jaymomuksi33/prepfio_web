import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { RoadmapBannerBlock } from '../../types';
import { Button } from '@/modules/core/components/ui/button';
import { BannerShell } from './banner-shell';

/**
 * `RoadmapBanner` — multi-step study/preparation plan.
 *
 * Horizontal progress rail on desktop, stacked vertical timeline on
 * mobile. The first step dot is filled (you start here), subsequent
 * dots are outlined. CTA in the footer converts the *plan* into the
 * *next action* — the most common conversion path for plan-shaped
 * content.
 *
 * @example
 *   { kind: 'roadmap', title: 'Four-week plan',
 *     steps: [{ week: 'Week 1', label: 'Diagnose', note: '...' }, ...],
 *     cta: { label: 'Build my plan', href: '/nclex-rn' } }
 */
export function RoadmapBanner({ block }: { block: RoadmapBannerBlock }) {
  return (
    <BannerShell tone="surface" aria-label={block.title}>
      <div className="space-y-7">
        <div className="space-y-2 max-w-[60ch]">
          <h3 className="font-display text-[clamp(1.35rem,2vw,1.7rem)] font-medium leading-tight tracking-tight">
            {block.title}
          </h3>
          {block.subline ? (
            <p className="text-[15px] italic leading-relaxed text-ink-soft">{block.subline}</p>
          ) : null}
        </div>

        <ol className="relative grid gap-6 md:gap-5 md:grid-cols-4">
          {/* Horizontal rail (desktop) — sits behind the dots. */}
          <span
            aria-hidden="true"
            className="absolute left-2 right-2 top-3 hidden h-px md:block"
            style={{
              background:
                'linear-gradient(to right, var(--accent), color-mix(in oklch, var(--accent) 0%, var(--border)))',
            }}
          />
          {block.steps.map((step, i) => (
            <li key={i} className="relative grid gap-3 md:gap-2">
              <div className="flex items-center gap-3 md:block">
                <span
                  aria-hidden="true"
                  className="relative z-10 grid h-6 w-6 place-items-center rounded-full bg-card md:h-7 md:w-7"
                >
                  <span
                    className={
                      i === 0
                        ? 'h-3 w-3 rounded-full bg-accent md:h-3.5 md:w-3.5'
                        : 'h-3 w-3 rounded-full border-2 border-accent/50 md:h-3.5 md:w-3.5'
                    }
                  />
                </span>
                <p className="font-mono text-[12px] uppercase tracking-widest text-ink-soft md:mt-3">
                  {step.week}
                </p>
              </div>
              <p className="font-display text-base font-medium tracking-tight">
                {step.label}
              </p>
              <p className="text-sm leading-relaxed text-ink-soft">{step.note}</p>
            </li>
          ))}
        </ol>

        <div className="border-t border-border pt-6">
          <Button asChild variant="primary" size="md">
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
