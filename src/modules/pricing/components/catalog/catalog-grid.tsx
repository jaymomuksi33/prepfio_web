'use client';

import { cn } from '@/modules/core/lib/cn';
import type { CourseSlug } from '@/modules/courses/types';
import {
  EXAM_FAMILY_LABEL,
  EXAM_FAMILY_ORDER,
  type ExamFamily,
  type PricingCatalogEntry,
} from '@/modules/pricing/types';
import { CatalogCard } from './catalog-card';

interface CatalogGridProps {
  readonly entries: readonly PricingCatalogEntry[];
  readonly filter: ExamFamily | null;
  readonly selectedSlug: CourseSlug | null;
  readonly onSelect: (slug: CourseSlug) => void;
}

/**
 * Stable per-family ordering. CMS reorders won't shuffle which course
 * shows first inside its family.
 */
const COURSE_ORDER_BY_FAMILY: Readonly<Record<ExamFamily, readonly CourseSlug[]>> = {
  'pre-nursing': ['pre-nursing', 'teas-7', 'hesi-a2'],
  'nursing-school': ['nursing-school'],
  nclex: ['nclex-rn', 'nclex-pn'],
  np: ['nurse-practitioner', 'fnp', 'agnp', 'pmhnp'],
  ccrn: ['ccrn'],
};

/**
 * Family-grouped catalog. Each exam family renders as its own
 * `<section>` with a heading + a clean grid of its courses. The persona
 * pills filter to a single family by swapping which sections render.
 *
 * Why sections instead of one flat grid:
 *   - Buyers shop by exam, not by alphabet — grouping mirrors their mental model.
 *   - The deep-linkable section IDs (`#family-{key}`) let nav, FAQ answers,
 *     and external links jump straight to "NCLEX" or "NP".
 */
export function CatalogGrid({
  entries,
  filter,
  selectedSlug,
  onSelect,
}: CatalogGridProps) {
  const familiesToShow = filter ? [filter] : EXAM_FAMILY_ORDER;

  interface FamilyGroup {
    readonly family: ExamFamily;
    readonly entries: readonly PricingCatalogEntry[];
  }

  const visibleFamilies: readonly FamilyGroup[] = familiesToShow.flatMap((family) => {
    const inFamily = entries.filter((e) => e.family === family);
    if (inFamily.length === 0) return [];
    const order = COURSE_ORDER_BY_FAMILY[family];
    const ordered = [
      ...order
        .map((slug) => inFamily.find((e) => e.slug === slug))
        .filter((e): e is PricingCatalogEntry => !!e),
      ...inFamily.filter((e) => !order.includes(e.slug)),
    ];
    return [{ family, entries: ordered }];
  });

  if (visibleFamilies.length === 0) {
    return (
      <div className="container">
        <p className="mx-auto max-w-md rounded-2xl border border-dashed border-border bg-card/60 p-8 text-center text-sm text-muted-foreground">
          No courses in this category yet — try another exam family.
        </p>
      </div>
    );
  }

  return (
    <div className="container space-y-16 lg:space-y-20">
      {visibleFamilies.map((group, idx) => (
        <FamilySection
          key={group.family}
          family={group.family}
          entries={group.entries}
          selectedSlug={selectedSlug}
          onSelect={onSelect}
          isFirst={idx === 0}
        />
      ))}
    </div>
  );
}

interface FamilySectionProps {
  readonly family: ExamFamily;
  readonly entries: readonly PricingCatalogEntry[];
  readonly selectedSlug: CourseSlug | null;
  readonly onSelect: (slug: CourseSlug) => void;
  readonly isFirst: boolean;
}

function FamilySection({
  family,
  entries,
  selectedSlug,
  onSelect,
  isFirst,
}: FamilySectionProps) {
  return (
    <section
      id={`family-${family}`}
      aria-labelledby={`family-${family}-heading`}
      className={cn('scroll-mt-24', !isFirst && 'border-t border-border/60 pt-12 lg:pt-16')}
    >
      <header className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 lg:mb-8">
        <div className="flex items-baseline gap-3">
          <span
            aria-hidden="true"
            className="font-mono text-[0.72rem] uppercase tracking-widest text-accent"
          >
            {`0${EXAM_FAMILY_ORDER.indexOf(family) + 1}`.slice(-2)}
          </span>
          <h2
            id={`family-${family}-heading`}
            className="font-display text-2xl tracking-tight md:text-3xl"
          >
            {EXAM_FAMILY_LABEL[family]}
          </h2>
          <span className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
            · {entries.length} {entries.length === 1 ? 'course' : 'courses'}
          </span>
        </div>
        <span className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
          From ${Math.min(...entries.map((e) => e.fromPrice))}
        </span>
      </header>

      <ul
        className={cn(
          'grid gap-4 md:gap-5',
          entries.length === 1
            ? 'mx-auto max-w-2xl'
            : entries.length === 2
              ? 'md:grid-cols-2'
              : 'md:grid-cols-2 lg:grid-cols-3',
        )}
      >
        {entries.map((entry) => (
          <li key={entry.slug} className="flex">
            <CatalogCard
              entry={entry}
              isSelected={selectedSlug === entry.slug}
              onSelect={(slug) => onSelect(slug as CourseSlug)}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
