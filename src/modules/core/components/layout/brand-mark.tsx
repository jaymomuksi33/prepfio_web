import Image from 'next/image';
import { cn } from '@/modules/core/lib/cn';

/** Intrinsic pixel dimensions of the lockup artwork in `public/images/brand/`. */
const LOCKUP_WIDTH = 720;
const LOCKUP_HEIGHT = 251;

interface BrandMarkProps {
  /**
   * Brand name from site globals. Used only as the accessible name; the
   * lockup renders as artwork, so this is never painted as live text.
   */
  name: string;
  className?: string;
  size?: 'sm' | 'md';
}

/**
 * The PrepFio lockup — "Prep" in navy beside the blue "Fio" tile with its
 * Aha Yellow dot.
 *
 * Rendered as artwork rather than live text because the dot replacing the i's
 * tittle is drawn geometry, not a typographic feature: no font, Manrope
 * included, produces it. Reconstructing the lockup from text plus an
 * absolutely-positioned circle would re-derive that geometry against a font
 * that has not loaded yet on first paint, and drift the moment the metrics
 * change.
 *
 * Both theme treatments ship and CSS picks one. The reverse variant knocks
 * "Prep" out to white for navy fields while keeping the tile and dot, which is
 * what the identity system's reverse lockup specifies. Swapping via
 * `prefers-color-scheme` would not work here: the theme is a class on <html>
 * set by next-themes, so a user who picks dark on a light OS would get the
 * wrong mark.
 *
 * Both images carry the brand name as `alt` rather than one being decorative.
 * Exactly one is ever announced: the other is `display: none`, which assistive
 * tech skips. That keeps the component self-sufficient in the footer, where
 * nothing else supplies an accessible name.
 *
 * @example
 * <BrandMark name={globals.brand.name} size="sm" />
 */
export function BrandMark({ name, className, size = 'md' }: BrandMarkProps) {
  const height = size === 'sm' ? 'h-8' : 'h-10';
  const shared = cn('w-auto object-contain', height);

  return (
    <span className={cn('inline-flex items-center', className)}>
      <Image
        src="/images/brand/prepfio-lockup.png"
        alt={name}
        width={LOCKUP_WIDTH}
        height={LOCKUP_HEIGHT}
        className={cn(shared, 'dark:hidden')}
      />
      <Image
        src="/images/brand/prepfio-lockup-reverse.png"
        alt={name}
        width={LOCKUP_WIDTH}
        height={LOCKUP_HEIGHT}
        className={cn(shared, 'hidden dark:block')}
      />
    </span>
  );
}
