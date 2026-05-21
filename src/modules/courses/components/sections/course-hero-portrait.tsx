import Image from 'next/image';

interface CourseHeroPortraitProps {
  /** Image asset path under /public. Falls back to a gradient frame when omitted. */
  readonly src: string;
  /**
   * Real, descriptive alt text for the portrait. Empty string is acceptable
   * only when the image is purely decorative — but a hero portrait is rarely
   * decorative, so prefer a real description.
   */
  readonly alt: string;
  /** Small floating stat overlay rendered at the bottom-left of the portrait. */
  readonly stat: { readonly value: string; readonly label: string };
  /** Tiny credentialing chip pinned to the top-right of the portrait. */
  readonly badge?: string;
}

/**
 * Editorial hero portrait — the visual slot on `CourseHero` for NCLEX pages.
 *
 * Design intent: instead of the default gradient block, present the subject
 * (a real nurse photograph) inside an asymmetric frame with a peeking accent
 * panel and a single floating stat callout. The blueprint Block 1 rule
 * favors a "single-stat hero (real product callout): +18% conversion" over a
 * decorative model shot, so this composition leans on one specific number to
 * carry the conversion job that scrubs-and-stethoscope-stock-photography
 * usually fails at.
 *
 * Renders inside the `visualSlot` of `CourseHero`.
 */
export function CourseHeroPortrait({
  src,
  alt,
  stat,
  badge,
}: CourseHeroPortraitProps) {
  return (
    <div className="relative animate-in-up [animation-delay:120ms]">
      {/* Offset accent panel — gives the composition asymmetry without chaos. */}
      <div
        aria-hidden="true"
        className="absolute -bottom-4 -right-4 h-[88%] w-[78%] rounded-[2.2rem] bg-accent-soft/70"
        style={{
          background:
            'linear-gradient(135deg, color-mix(in oklch, var(--accent) 18%, transparent), color-mix(in oklch, var(--accent) 4%, transparent))',
        }}
      />

      <figure className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-border bg-bg-deep shadow-2xl">
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="(min-width: 1024px) 480px, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />

        {/* Soft floor-to-ceiling vignette improves legibility of the overlay. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, transparent 55%, color-mix(in oklch, var(--bg-deep) 65%, transparent) 100%)',
          }}
        />

        {badge ? (
          <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-background/30 bg-background/95 px-3 py-1 font-mono text-[0.75rem] uppercase tracking-widest text-foreground shadow-sm backdrop-blur">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            {badge}
          </span>
        ) : null}

        {/* Single-stat callout per Block 1 conversion rule. Pinned bottom-left. */}
        <figcaption className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center gap-3 rounded-2xl border border-background/30 bg-background/95 px-4 py-3 shadow-xl backdrop-blur">
            <div className="font-display text-3xl leading-none tracking-tight text-accent">
              {stat.value}
            </div>
            <div className="h-8 w-px bg-border" aria-hidden="true" />
            <div className="font-mono text-[0.75rem] uppercase tracking-widest text-foreground">
              {stat.label}
            </div>
          </div>
        </figcaption>
      </figure>
    </div>
  );
}
