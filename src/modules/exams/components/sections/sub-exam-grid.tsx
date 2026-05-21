import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/modules/core/lib/cn';

export interface SubExamCardStat {
  readonly value: string;
  readonly label: string;
}

export interface SubExamCard {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly href: string;
  readonly bullets?: readonly string[];
  /** Optional portrait/illustration rendered on one side of the card. */
  readonly imageSrc?: string;
  /** Required when `imageSrc` is set. */
  readonly imageAlt?: string;
  /** "Most popular" / "Lowest price" style sticker pinned over the image. */
  readonly badge?: string;
  /**
   * 2–3 quick-glance stats rendered as a row above the bullet list. Use for
   * "Questions", "Students passed", "From $X" — the numbers the visitor
   * uses to differentiate RN from PN at a glance.
   */
  readonly stats?: readonly SubExamCardStat[];
  /** CTA label override — defaults to "Open {title}". */
  readonly ctaLabel?: string;
}

interface SubExamGridProps {
  /** Optional small label rendered above the H2 (e.g. "Pick your exam"). */
  readonly eyebrow?: string;
  readonly headline: string;
  readonly subline?: string;
  readonly cards: readonly SubExamCard[];
}

/**
 * Hub-page sub-exam picker — vertical alternating-shelf layout.
 *
 * Cards stack vertically. Each card splits horizontally into an image side
 * and a content side on `md:` and up, alternating which side the image lands
 * on per card (index 0 → image left, index 1 → image right, …). This gives
 * the picker an editorial zig-zag rhythm instead of the two-equal-columns
 * pattern that reads as a generic comparison.
 *
 * On mobile (< md) each card collapses to a clean vertical stack: image on
 * top (aspect-[5/3]), then the content below. The alternation only engages
 * once there's room for it.
 */
export function SubExamGrid({ eyebrow, headline, subline, cards }: SubExamGridProps) {
  return (
    <section className="section section-deep">
      <div className="container space-y-10">
        <header className="space-y-3 text-center">
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
          <h2 className="display-h2 mx-auto max-w-2xl">{headline}</h2>
          {subline ? (
            <p className="lead mx-auto max-w-2xl text-center">{subline}</p>
          ) : null}
        </header>
        {/* One bordered container, flush internal dividers — cards stack with
            no visible gap so the picker reads as a single product family
            rather than two unrelated cards. */}
        <ul className="mx-auto max-w-6xl divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
          {cards.map((card, index) => (
            <li key={card.href}>
              <SubExamShelf card={card} index={index} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

interface SubExamShelfProps {
  readonly card: SubExamCard;
  readonly index: number;
}

/**
 * A single sub-exam card. Renders as a full-bleed `<Link>` so the entire
 * surface is the click target. On `md:` and up the layout is a two-column
 * grid; `isReverse` (derived from index parity) flips the image to the right
 * by reordering its grid child.
 */
function SubExamShelf({ card, index }: SubExamShelfProps) {
  const isReverse = index % 2 === 1;
  const hasImage = Boolean(card.imageSrc && card.imageAlt);

  return (
    <Link
      href={card.href}
      className={cn(
        // Each card sits inside the unified outer container, so it carries no
        // border / corner / shadow of its own. Hover lifts the bg colour and
        // animates internals, not the whole card (no translate — would visually
        // separate the row from its neighbours).
        'group relative grid transition-colors',
        'hover:bg-bg-tint/30',
        hasImage && 'md:grid-cols-[1fr_1.1fr] md:items-stretch',
      )}
    >
      {hasImage ? (
        <ImagePanel card={card} isReverse={isReverse} />
      ) : null}

      <div
        className={cn(
          'flex flex-col gap-4 p-7 md:p-9 lg:p-10',
          // If image is on the right (reverse), the content column comes first.
          // We don't need to reorder it — the image panel is already ordered to side 2.
        )}
      >
        {!hasImage ? (
          <div className="flex items-start justify-between gap-3">
            <span className="font-mono text-[0.75rem] uppercase tracking-widest text-accent">
              {card.eyebrow}
            </span>
            {card.badge ? (
              <span className="inline-flex items-center rounded-full bg-accent px-2.5 py-0.5 font-mono text-[0.75rem] font-semibold uppercase tracking-widest text-accent-foreground">
                {card.badge}
              </span>
            ) : null}
          </div>
        ) : null}

        <h3 className="font-display text-3xl leading-tight tracking-tight md:text-4xl">
          {card.title}
        </h3>

        {card.stats && card.stats.length > 0 ? (
          <ul className="grid grid-cols-3 gap-3 border-y border-border/60 py-4">
            {card.stats.map((s) => (
              <li key={s.label}>
                <div className="font-display text-xl leading-none tracking-tight text-foreground md:text-2xl">
                  {s.value}
                </div>
                <div className="mt-1.5 font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                  {s.label}
                </div>
              </li>
            ))}
          </ul>
        ) : null}

        <p className="text-base leading-relaxed text-ink-soft md:text-md md:text-base">
          {card.description}
        </p>

        {card.bullets ? (
          <ul className="space-y-2 text-sm">
            {card.bullets.map((b) => (
              <li key={b} className="flex items-start gap-2.5 text-ink-soft">
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                />
                {b}
              </li>
            ))}
          </ul>
        ) : null}

        <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-semibold text-accent">
          {card.ctaLabel ?? `Open ${card.title} prep`}
          <ArrowUpRight
            size={14}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}

interface ImagePanelProps {
  readonly card: SubExamCard;
  readonly isReverse: boolean;
}

/**
 * Image side of a sub-exam shelf. On mobile it sits on top of the content
 * with an aspect-[5/3] crop. On `md:` and up it fills the row height
 * (no aspect ratio) and orders to the right when `isReverse`.
 */
function ImagePanel({ card, isReverse }: ImagePanelProps) {
  // Narrow once at the entry — TypeScript can't follow `hasImage` from the parent.
  if (!card.imageSrc || !card.imageAlt) return null;
  return (
    <div
      className={cn(
        // Portrait aspect on mobile so a head-and-shoulders photo isn't cropped
        // top + bottom. On md+ the panel fills the row height (the row is
        // tall enough now that the whole subject reads).
        'relative aspect-[4/5] w-full overflow-hidden bg-bg-deep',
        'md:aspect-auto md:min-h-[560px]',
        isReverse && 'md:order-2',
      )}
    >
      <Image
        src={card.imageSrc}
        alt={card.imageAlt}
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        // `object-top` anchors the subject's head to the top — when the row
        // is taller than the photo we don't lose the face, we just show more
        // of the lower frame.
        className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
      />

      {/* Soft bottom-up vignette — sells the join into the content side without
          obscuring the subject. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, transparent 55%, color-mix(in oklch, var(--bg-deep) 50%, transparent) 100%)',
        }}
      />

      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-background/30 bg-background/95 px-3 py-1 font-mono text-[0.75rem] uppercase tracking-widest text-foreground shadow-sm backdrop-blur">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
        {card.eyebrow}
      </span>

      {card.badge ? (
        <span className="absolute right-4 top-4 inline-flex items-center rounded-full bg-accent px-2.5 py-1 font-mono text-[0.75rem] font-semibold uppercase tracking-widest text-accent-foreground shadow-sm">
          {card.badge}
        </span>
      ) : null}
    </div>
  );
}
