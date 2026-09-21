import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import type { PassGuaranteeBannerBlock } from '../../types';
import { Button } from '@/modules/core/components/ui/button';
import { BannerShell } from './banner-shell';

/**
 * `PassGuaranteeBanner` — trust badge / money-back guarantee.
 *
 * Visual identity: blue rosette stamp top-right, slim 3-column proof
 * footer (each proof point flanked by a thin vertical rule). Reads like
 * an insurance certificate, not a banner ad — which is the point. The
 * shape signals durability of the offer.
 *
 * @example
 *   { kind: 'pass-guarantee', headline: 'Pass the NCLEX, or your money back.',
 *     italicAccent: 'In writing.', body: '...', proofPoints: [...],
 *     cta: { label: 'See the guarantee', href: '/pricing' } }
 */
export function PassGuaranteeBanner({ block }: { block: PassGuaranteeBannerBlock }) {
  return (
    <BannerShell tone="surface" accentEdge="top" aria-label={block.headline}>
      {/* Rosette stamp */}
      <div
        aria-hidden="true"
        className="absolute right-6 top-6 hidden md:block"
        style={{ transform: 'rotate(-6deg)' }}
      >
        <div className="relative grid h-24 w-24 place-items-center rounded-full border-2 border-accent/40 bg-card text-accent">
          <ShieldCheck size={36} aria-hidden="true" />
          <span className="absolute -bottom-1 rounded-full bg-accent px-2 py-0.5 font-mono text-[12px] font-semibold uppercase tracking-widest text-accent-foreground">
            Guarantee
          </span>
        </div>
      </div>

      <div className="space-y-5 md:max-w-[70%]">
        <span className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.22em] text-accent md:hidden">
          <ShieldCheck size={12} aria-hidden="true" /> Pass guarantee
        </span>
        <h3 className="font-display text-[clamp(1.5rem,2.5vw,2rem)] font-medium leading-[1.15] tracking-tight">
          {block.headline}
          {block.italicAccent ? (
            <>
              {' '}
              <span className="italic text-accent">{block.italicAccent}</span>
            </>
          ) : null}
        </h3>
        <p className="text-[15px] leading-relaxed text-foreground/80">
          {block.body}
        </p>

        <Button asChild variant="primary" size="md">
          <Link href={block.cta.href}>
            {block.cta.label}
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </Button>
      </div>

      {/* Proof footer */}
      <ul className="mt-7 grid divide-y divide-border rounded-2xl border border-border bg-bg-tint sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {block.proofPoints.map((p, i) => (
          <li
            key={i}
            className="px-4 py-3 font-mono text-[12px] uppercase tracking-widest text-ink-soft"
          >
            {p}
          </li>
        ))}
      </ul>
    </BannerShell>
  );
}
