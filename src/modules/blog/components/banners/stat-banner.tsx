import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { StatBannerBlock } from '../../types';
import { BannerShell, bannerEyebrowClass } from './banner-shell';

/**
 * `StatBanner` — single oversized data point ("92% pass rate").
 *
 * Left-aligned tabular number, right-column descriptor with optional caption
 * and underline CTA. Accent line on top edge.
 *
 * @example
 *   { kind: 'stat', value: '92%',
 *     label: 'of Testavia students pass on first attempt',
 *     caption: 'Median question count: 89.',
 *     cta: { label: 'See the method', href: '/nclex-rn' } }
 */
export function StatBanner({ block }: { block: StatBannerBlock }) {
  return (
    <BannerShell tone="surface" accentEdge="top" aria-label={block.label}>
      <div className="grid gap-6 md:grid-cols-[auto_1fr] md:items-end md:gap-10">
        <div>
          {block.eyebrow ? (
            <p className={`mb-2 ${bannerEyebrowClass}`}>{block.eyebrow}</p>
          ) : null}
          <div
            className="font-display font-medium leading-none tracking-tighter tabular-nums text-foreground"
            style={{ fontSize: 'clamp(2.75rem, 7vw, 6rem)' }}
          >
            {block.value}
          </div>
        </div>
        <div className="space-y-4">
          <p className="font-display text-[clamp(1.1rem,1.6vw,1.35rem)] font-medium leading-snug tracking-tight">
            {block.label}
          </p>
          <p className="text-sm italic text-ink-soft">{block.caption}</p>
          <Link
            href={block.cta.href}
            className="inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-widest text-accent underline-offset-4 hover:underline"
          >
            {block.cta.label}
            <ArrowUpRight size={12} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </BannerShell>
  );
}
