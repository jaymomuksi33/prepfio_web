import Link from 'next/link';
import { ArrowUpRight, Quote } from 'lucide-react';
import type { QuoteBannerBlock } from '../../types';
import { BannerShell } from './banner-shell';
import { deriveInitials, pickAvatarPalette } from '../../lib/cover-art';

/**
 * `QuoteBanner` — student testimonial. Quote left, avatar + attribution
 * right. Avatar falls back to deterministic initials art when no image is
 * provided (always the case in mock data). Soft-funnel CTA sits under
 * the attribution row — testimonials earn their spot by converting
 * skimmers who did not know they were ready.
 *
 * @example
 *   { kind: 'quote', quote: '...', name: 'Aisha Rahman',
 *     credentials: 'Pre-nursing, Houston', examScore: 'HESI 92.4',
 *     cta: { label: 'Take the free practice test', href: '/nclex-rn' } }
 */
export function QuoteBanner({ block }: { block: QuoteBannerBlock }) {
  const palette = pickAvatarPalette(block.name);
  const initials = block.avatarInitials ?? deriveInitials(block.name);

  return (
    <BannerShell tone="tinted" aria-label={`Testimonial from ${block.name}`}>
      <Quote
        size={36}
        aria-hidden="true"
        className="absolute right-5 top-5 text-accent/30 sm:right-7 sm:top-7 md:right-9 md:top-9"
      />
      <div className="grid gap-7 md:grid-cols-[1fr_auto] md:items-center">
        <div className="space-y-5">
          <blockquote className="font-display text-[clamp(1.25rem,2.1vw,1.55rem)] font-medium leading-[1.4] tracking-tight text-foreground italic">
            &ldquo;{block.quote}&rdquo;
          </blockquote>
          <hr className="rule" />
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-display text-lg font-medium tracking-tight">
              {block.name}
            </span>
            {block.credentials ? (
              <span className="text-sm text-ink-soft">{block.credentials}</span>
            ) : null}
          </div>

          <Link
            href={block.cta.href}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-accent underline-offset-4 hover:underline"
          >
            {block.cta.label}
            <ArrowUpRight size={12} aria-hidden="true" />
          </Link>
        </div>

        <div className="flex items-center gap-4 md:flex-col md:items-end md:text-right">
          <div
            aria-hidden="true"
            className="grid h-20 w-20 place-items-center rounded-full font-display text-xl font-medium text-background ring-1 ring-border md:h-24 md:w-24 md:text-2xl"
            style={{
              background: `linear-gradient(135deg, ${palette.fromVar}, ${palette.toVar})`,
            }}
          >
            {initials}
          </div>
          {block.examScore ? (
            <div className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-accent">
              {block.examScore}
            </div>
          ) : null}
        </div>
      </div>
    </BannerShell>
  );
}
