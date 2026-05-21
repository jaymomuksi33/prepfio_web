import Link from 'next/link';
import { ArrowRight, LifeBuoy } from 'lucide-react';
import type { RetakerSupportBannerBlock } from '../../types';
import { Button } from '@/modules/core/components/ui/button';
import { BannerShell, bannerEyebrowClass } from './banner-shell';

/**
 * `RetakerSupportBanner` — sympathetic, lower-urgency callout for
 * nurses returning after a failed first attempt.
 *
 * Visual identity: deliberately warm. Uses the `accent-soft` background
 * (a desaturated cyan wash) instead of stark cyan; rounded `LifeBuoy`
 * icon; numbered steps rendered as soft pills rather than hard
 * tier-tiles. The tone is *we have you* — not *urgent, act now*.
 *
 * Routes to a money page but the CTA copy is encouraging
 * ("Start the retaker plan") rather than transactional. Conversion
 * matters; the tone matters more on this segment.
 */
export function RetakerSupportBanner({ block }: { block: RetakerSupportBannerBlock }) {
  return (
    <BannerShell
      tone="surface"
      className="!bg-accent-soft/30"
      aria-label={block.headline}
    >
      <div className="grid gap-6 md:grid-cols-[auto_1fr] md:items-start md:gap-8">
        <div
          aria-hidden="true"
          className="grid h-16 w-16 place-items-center rounded-2xl bg-accent/15 text-accent ring-1 ring-accent/30 md:h-20 md:w-20"
        >
          <LifeBuoy size={32} />
        </div>
        <div className="space-y-4">
          {block.eyebrow ? (
            <p className={bannerEyebrowClass} style={{ color: 'var(--accent)' }}>
              {block.eyebrow}
            </p>
          ) : null}
          <h3 className="font-display text-[clamp(1.4rem,2.2vw,1.85rem)] font-medium leading-tight tracking-tight">
            {block.headline}
            {block.italicAccent ? (
              <>
                {' '}
                <span className="italic text-ink-soft">{block.italicAccent}</span>
              </>
            ) : null}
          </h3>
          <p className="text-[15px] leading-relaxed text-foreground/80">
            {block.body}
          </p>

          <ol className="space-y-2 pt-2">
            {block.steps.map((step, i) => (
              <li
                key={i}
                className="grid grid-cols-[auto_1fr] items-baseline gap-3 rounded-full border border-accent/25 bg-card/60 px-4 py-2.5"
              >
                <span className="font-mono text-[12px] tabular-nums uppercase tracking-widest text-accent">
                  Step {i + 1}
                </span>
                <span className="text-[14px] leading-snug text-foreground/85">
                  {step}
                </span>
              </li>
            ))}
          </ol>

          <Button asChild variant="primary" size="md" className="mt-3">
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
