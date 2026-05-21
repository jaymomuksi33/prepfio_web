import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import type { CATBandBannerBlock } from '../../types';
import { Button } from '@/modules/core/components/ui/button';
import { BannerShell } from './banner-shell';

/**
 * `CATBandBanner` — visualises the NCLEX CAT engine\'s ability band.
 *
 * Visual identity: a horizontal scale runs across the banner, divided
 * into low-mid-high ability sections (red → amber → cyan → green
 * gradient). A vertical "passing line" cuts the scale at the threshold.
 * A marker (`MapPin`) sits above the reader\'s current band with a
 * caption like "you are here." The line + marker treatment is a deliberate
 * reference to how psychometricians visualise theta scores — but rendered
 * legibly for nurses.
 *
 * Demystifies the engine in one glance: the test ends when the bar
 * crosses the line, not when you "score enough."
 */
export function CATBandBanner({ block }: { block: CATBandBannerBlock }) {
  const clampedBand = Math.max(0, Math.min(100, block.currentBand));
  const clampedLine = Math.max(0, Math.min(100, block.passingLine));

  return (
    <BannerShell tone="surface" aria-label={block.title}>
      <div className="space-y-7">
        <div className="space-y-2 max-w-[60ch]">
          <p className="font-mono text-[12px] uppercase tracking-[0.22em] text-accent">
            CAT engine
          </p>
          <h3 className="font-display text-[clamp(1.4rem,2.2vw,1.85rem)] font-medium leading-tight tracking-tight">
            {block.title}
          </h3>
          <p className="text-[15px] leading-relaxed text-ink-soft">{block.subline}</p>
        </div>

        {/* The band visualisation */}
        <div className="relative pt-10 pb-7">
          {/* Marker */}
          <div
            className="absolute -top-1 z-10 -translate-x-1/2"
            style={{ left: `${clampedBand}%` }}
          >
            <div className="flex flex-col items-center gap-1">
              <span className="rounded-full border border-accent/40 bg-card px-2 py-0.5 font-mono text-[12px] uppercase tracking-widest text-accent">
                {block.markerCaption}
              </span>
              <MapPin
                size={20}
                fill="currentColor"
                strokeWidth={0}
                aria-hidden="true"
                className="text-accent"
              />
            </div>
          </div>

          {/* The scale itself */}
          <div className="relative h-3 w-full overflow-hidden rounded-full">
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to right, color-mix(in oklch, var(--destructive) 55%, transparent), color-mix(in oklch, var(--warning) 65%, transparent), color-mix(in oklch, var(--accent) 75%, transparent), color-mix(in oklch, var(--success) 70%, transparent))',
              }}
            />
            {/* Passing line */}
            <div
              aria-hidden="true"
              className="absolute -top-1 h-5 w-[2px] bg-foreground"
              style={{ left: `calc(${clampedLine}% - 1px)` }}
            />
          </div>

          {/* Tick labels */}
          <div className="mt-3 grid grid-cols-3 font-mono text-[12px] uppercase tracking-widest text-ink-soft">
            <span>Below standard</span>
            <span className="text-center">Passing line</span>
            <span className="text-right">Above standard</span>
          </div>

          {/* Passing-line caption */}
          <div
            className="absolute -translate-x-1/2 text-center"
            style={{ left: `${clampedLine}%`, bottom: '-4px' }}
          >
            <span className="font-mono text-[12px] uppercase tracking-widest text-foreground">
              Pass
            </span>
          </div>
        </div>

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
