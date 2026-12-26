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
  // Dark in the light theme and light in the dark one, so words on it take the other theme's colours.
  inverted:
    'bg-foreground text-background [--accent:oklch(0.7193_0.1459_261.13)] [--muted-foreground:oklch(0.78_0.03_250)] [--success-text:oklch(0.6959_0.1491_162.48)] [--warning-text:oklch(0.8369_0.1644_84.43)] dark:[--accent:oklch(0.5278_0.2071_262.18)] dark:[--muted-foreground:oklch(0.52_0.0234_264.36)] dark:[--success-text:oklch(0.48_0.1049_165.61)] dark:[--warning-text:oklch(0.4732_0.1247_46.2)]',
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
  'font-mono text-[12px] uppercase tracking-[0.22em] text-muted-foreground';
