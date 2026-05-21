import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { ChecklistBannerBlock } from '../../types';
import { Button } from '@/modules/core/components/ui/button';
import { BannerShell, bannerEyebrowClass } from './banner-shell';
import { MarkdownText } from '../../lib/markdown-lite';

/**
 * `ChecklistBanner` — numbered actionable list with a left accent rail.
 *
 * Each item is rendered through `MarkdownText` so `**bold**` and `*italic*`
 * work inside list items.
 *
 * @example
 *   { kind: 'checklist', title: 'What the engine rewards',
 *     items: ['Answer questions *at or above*…', '...'] }
 */
export function ChecklistBanner({ block }: { block: ChecklistBannerBlock }) {
  return (
    <BannerShell tone="surface" accentEdge="left" aria-label={block.title}>
      <div className="space-y-6">
        <div className="space-y-1">
          {block.eyebrow ? (
            <p className={bannerEyebrowClass}>{block.eyebrow}</p>
          ) : null}
          <h3 className="font-display text-[clamp(1.35rem,2vw,1.65rem)] font-medium tracking-tight">
            {block.title}
          </h3>
        </div>
        <ol className="space-y-4">
          {block.items.map((item, idx) => (
            <li key={idx} className="grid grid-cols-[auto_1fr] gap-4">
              <span
                aria-hidden="true"
                className="font-mono text-sm tabular-nums text-accent"
                style={{ lineHeight: '1.6rem' }}
              >
                {String(idx + 1).padStart(2, '0')}
              </span>
              <p className="text-[15px] leading-relaxed text-foreground/85">
                <MarkdownText>{item}</MarkdownText>
              </p>
            </li>
          ))}
        </ol>
        <div className="pt-2">
          <Button asChild variant="ghost" size="md">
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
