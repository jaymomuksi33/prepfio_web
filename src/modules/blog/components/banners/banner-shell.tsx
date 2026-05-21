import type { ReactNode } from 'react';
import { cn } from '@/modules/core/lib/cn';

/**
 * `BannerShell` — the shared chrome primitive used by all 10 in-article
 * banner kits. Owns: rounded corners, border, padding, optional accent edge,
 * and the vertical rhythm (`my-12`) that keeps banners spaced from
 * surrounding body copy.
 *
 * Banners *compose* this shell and supply their own internal layout — they
 * never reimplement border/radius/padding. Add a new tone or accent
 * variant here once and every banner inherits it.
 *
 * @example
 *   <BannerShell tone="inverted" accentEdge="top">
 *     <h3>Headline</h3>
 *     <p>Body…</p>
 *   </BannerShell>
 */

type Tone = 'surface' | 'inverted' | 'tinted';
type AccentEdge = 'top' | 'left' | 'none';

interface BannerShellProps {
  readonly tone?: Tone;
  readonly accentEdge?: AccentEdge;
  readonly className?: string;
  readonly children: ReactNode;
  readonly 'aria-label'?: string;
}

const TONE_CLASSES: Record<Tone, string> = {
  surface: 'bg-card text-foreground',
  inverted: 'bg-foreground text-background',
  tinted: 'bg-bg-tint text-foreground',
};

export function BannerShell({
  tone = 'surface',
  accentEdge = 'none',
  className,
  children,
  'aria-label': ariaLabel,
}: BannerShellProps) {
  return (
    <aside
      aria-label={ariaLabel}
      className={cn(
        'relative my-10 overflow-hidden rounded-[20px] border border-border p-5 sm:p-7 md:p-9 md:my-12',
        TONE_CLASSES[tone],
        accentEdge === 'top' &&
          'before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:bg-accent before:content-[""]',
        accentEdge === 'left' &&
          'before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:bg-accent before:content-[""]',
        className,
      )}
    >
      {children}
    </aside>
  );
}

/**
 * Reusable typography helpers — duplicated across 10 banners otherwise.
 * Exported so banners stay short and consistent.
 */
export const bannerEyebrowClass =
  'font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground';

export const bannerHeadlineClass =
  'font-display text-[clamp(1.4rem,2.4vw,1.85rem)] font-medium leading-tight tracking-tight';

export const bannerBodyClass =
  'text-[15px] leading-relaxed text-foreground/80';
