import Link from 'next/link';
import { ArrowRight, Check, Minus } from 'lucide-react';
import type { ComparisonBannerBlock } from '../../types';
import { Button } from '@/modules/core/components/ui/button';
import { BannerShell } from './banner-shell';
import { MarkdownText } from '../../lib/markdown-lite';

/**
 * `ComparisonBanner` — two-column us-vs-them table.
 *
 * Left column tinted with accent; right column neutral. Items support
 * markdown-lite for inline emphasis. Optional footer CTA.
 *
 * @example
 *   { kind: 'comparison', title: 'PN vs RN',
 *     us: { label: 'NCLEX-PN emphasises', items: [...] },
 *     them: { label: 'NCLEX-RN emphasises', items: [...] } }
 */
export function ComparisonBanner({ block }: { block: ComparisonBannerBlock }) {
  return (
    <BannerShell tone="surface" className="!p-0" aria-label={block.title}>
      <div className="border-b border-border p-5 sm:p-7 md:p-9">
        <h3 className="font-display text-[clamp(1.35rem,2vw,1.7rem)] font-medium tracking-tight">
          {block.title}
        </h3>
      </div>
      <div className="grid divide-y divide-border md:grid-cols-2 md:divide-x md:divide-y-0">
        <div
          className="p-5 sm:p-7 md:p-9"
          style={{ background: 'color-mix(in oklch, var(--accent) 6%, transparent)' }}
        >
          <p className="mb-4 font-mono text-[12px] uppercase tracking-widest text-accent">
            {block.us.label}
          </p>
          <ul className="space-y-3">
            {block.us.items.map((item, i) => (
              <li key={i} className="grid grid-cols-[auto_1fr] gap-3">
                <Check size={16} aria-hidden="true" className="mt-1 text-accent" />
                <span className="text-[15px] leading-relaxed text-foreground/90">
                  <MarkdownText>{item}</MarkdownText>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="p-5 sm:p-7 md:p-9">
          <p className="mb-4 font-mono text-[12px] uppercase tracking-widest text-ink-soft">
            {block.them.label}
          </p>
          <ul className="space-y-3">
            {block.them.items.map((item, i) => (
              <li key={i} className="grid grid-cols-[auto_1fr] gap-3">
                <Minus size={16} aria-hidden="true" className="mt-1 text-ink-soft" />
                <span className="text-[15px] leading-relaxed text-ink-soft">
                  <MarkdownText>{item}</MarkdownText>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-border p-5 sm:p-7 md:p-9">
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
