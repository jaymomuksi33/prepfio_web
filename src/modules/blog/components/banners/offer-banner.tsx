import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { OfferBannerBlock } from '../../types';
import { Button } from '@/modules/core/components/ui/button';
import { BannerShell, bannerEyebrowClass } from './banner-shell';

/**
 * `OfferBanner` — course/cohort pitch with one strong CTA.
 *
 * Inverted (dark) chrome to stand apart from body copy. Headline supports
 * one italicised accent fragment to add personality without breaking the
 * type system.
 *
 * @example
 *   { kind: 'offer', headline: 'The Pass-first program.',
 *     italicAccent: 'Built around the CAT engine.',
 *     body: '...', ctaLabel: 'Start with a diagnostic', ctaHref: '/nclex-rn' }
 */
export function OfferBanner({ block }: { block: OfferBannerBlock }) {
  return (
    <BannerShell tone="inverted" aria-label={block.headline}>
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-40"
        style={{ background: 'radial-gradient(circle, var(--accent), transparent 70%)' }}
        aria-hidden="true"
      />
      <div className="relative grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <div className="space-y-3">
          {block.eyebrow ? (
            <p className={bannerEyebrowClass} style={{ color: 'var(--accent)' }}>
              {block.eyebrow}
            </p>
          ) : null}
          <h3 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] font-medium leading-[1.1] tracking-tight text-background">
            {block.headline}
            {block.italicAccent ? (
              <>
                {' '}
                <span className="italic">{block.italicAccent}</span>
              </>
            ) : null}
          </h3>
          <p className="text-[15px] leading-relaxed text-background/90 max-w-[52ch]">
            {block.body}
          </p>
        </div>
        <Button asChild variant="primary" size="md" className="self-start md:self-end">
          <Link href={block.ctaHref}>
            {block.ctaLabel}
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </BannerShell>
  );
}
