import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { DiagnosticBannerBlock } from '../../types';
import { Button } from '@/modules/core/components/ui/button';
import { BannerShell } from './banner-shell';

/**
 * `DiagnosticBanner` — free assessment / lead-gen CTA with a stamp badge.
 *
 * The badge is the visual hook — rotated, bordered, drawn in the accent
 * colour. Bullets are plain strings (no markdown — keep the scan-fast feel).
 *
 * @example
 *   { kind: 'diagnostic', badge: 'Free',
 *     headline: 'Take the 20-question TEAS math snapshot.',
 *     italicAccent: 'Twelve minutes.',
 *     bullets: [...], cta: {...} }
 */
export function DiagnosticBanner({ block }: { block: DiagnosticBannerBlock }) {
  return (
    <BannerShell tone="surface" aria-label={block.headline}>
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full opacity-50"
        style={{
          background: 'radial-gradient(circle, color-mix(in oklch, var(--accent) 35%, transparent), transparent 70%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute right-6 top-6 hidden md:grid"
        aria-hidden="true"
      >
        <span
          className="grid h-20 w-20 place-items-center rounded-full border border-accent/40 font-display text-base font-medium uppercase tracking-widest text-accent"
          style={{ transform: 'rotate(-8deg)' }}
        >
          {block.badge}
        </span>
      </div>
      <div className="grid gap-6 md:max-w-[78%]">
        <span
          className="inline-flex w-fit items-center rounded-full border border-accent/40 px-3 py-1 font-mono text-[12px] uppercase tracking-widest text-accent md:hidden"
        >
          {block.badge}
        </span>
        <h3 className="font-display text-[clamp(1.5rem,2.5vw,2rem)] font-medium leading-[1.15] tracking-tight">
          {block.headline}
          {block.italicAccent ? (
            <>
              {' '}
              <span className="italic text-ink-soft">{block.italicAccent}</span>
            </>
          ) : null}
        </h3>
        <ul className="space-y-2">
          {block.bullets.map((b, i) => (
            <li key={i} className="grid grid-cols-[auto_1fr] gap-3 text-[15px] text-foreground/80">
              <span aria-hidden="true" className="mt-2 h-px w-5 bg-accent" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Button asChild variant="primary" size="md">
            <Link href={block.cta.href}>
              {block.cta.label}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </Button>
          {block.disclaimer ? (
            <p className="text-xs italic text-ink-soft">{block.disclaimer}</p>
          ) : null}
        </div>
      </div>
    </BannerShell>
  );
}
