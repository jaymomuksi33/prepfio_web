'use client';

import { useCallback, useMemo, useState } from 'react';
import type { Course, CourseSlug } from '@/modules/courses/types';
import type {
  ExamFamily,
  PricingCatalogEntry,
} from '@/modules/pricing/types';
import { CatalogGrid } from '@/modules/pricing/components/catalog/catalog-grid';
import { CourseTierPanel } from '@/modules/pricing/components/sections/course-tier-panel';
import { ExamPersonaPills } from '@/modules/pricing/components/sections/exam-persona-pills';
import { PricingStickyBar } from '@/modules/pricing/components/sections/pricing-sticky-bar';

interface PricingClientProps {
  readonly catalog: readonly PricingCatalogEntry[];
  readonly courses: readonly Course[];
}

/**
 * Single client component owning the two interactive states for the pricing
 * hub: which exam family is filtered, and which course's tier panel is open.
 * Everything below the hero on `/pricing` is composed inside this wrapper.
 *
 * Why one wrapper instead of three smaller clients with context:
 *  - The state is genuinely shared by sibling sections (pills <-> grid <->
 *    tier panel <-> sticky bar) and is shallow (two useState hooks).
 *  - A Provider would add a re-render boundary for no payoff.
 */
export function PricingClient({ catalog, courses }: PricingClientProps) {
  const [filter, setFilter] = useState<ExamFamily | null>(null);
  const [selectedSlug, setSelectedSlug] = useState<CourseSlug | null>(null);

  // Lookup map: slug -> Course. Built once.
  const coursesBySlug = useMemo(() => {
    const map = new Map<CourseSlug, Course>();
    for (const c of courses) map.set(c.slug, c);
    return map;
  }, [courses]);

  // Family counts for the persona pills.
  const counts = useMemo(() => {
    const init: Record<ExamFamily, number> = {
      'pre-nursing': 0,
      'nursing-school': 0,
      nclex: 0,
      np: 0,
      ccrn: 0,
    };
    for (const entry of catalog) init[entry.family] += 1;
    return init;
  }, [catalog]);

  // Derive the *effective* selection during render: if the user filters
  // away from the family containing the selected course, treat selection
  // as cleared without mutating state. The user's intent (selectedSlug)
  // is preserved if they later re-select that family.
  const effectiveSelectedSlug = useMemo<CourseSlug | null>(() => {
    if (!selectedSlug) return null;
    if (!filter) return selectedSlug;
    const entry = catalog.find((e) => e.slug === selectedSlug);
    return entry && entry.family === filter ? selectedSlug : null;
  }, [selectedSlug, filter, catalog]);

  // Catalog entry for the effectively-selected course (sticky bar's chip).
  const selectedEntry = useMemo(
    () =>
      effectiveSelectedSlug
        ? catalog.find((e) => e.slug === effectiveSelectedSlug)
        : undefined,
    [catalog, effectiveSelectedSlug],
  );

  const handleSelect = useCallback((slug: CourseSlug) => {
    setSelectedSlug((current) => (current === slug ? null : slug));
  }, []);

  const handleClosePanel = useCallback(() => setSelectedSlug(null), []);

  const selectedCourse = effectiveSelectedSlug
    ? coursesBySlug.get(effectiveSelectedSlug) ?? null
    : null;

  return (
    <>
      <ExamPersonaPills value={filter} onChange={setFilter} counts={counts} />

      <section id="pricing-catalog" className="section pt-4 scroll-mt-24">
        <CatalogGrid
          entries={catalog}
          filter={filter}
          selectedSlug={effectiveSelectedSlug}
          onSelect={handleSelect}
        />
      </section>

      {selectedCourse ? (
        <CourseTierPanel course={selectedCourse} onClose={handleClosePanel} />
      ) : null}

      <PricingStickyBar
        selected={selectedEntry ?? null}
        onScrollToCatalog={() => {
          const el = document.getElementById('pricing-catalog');
          el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
        onScrollToTiers={() => {
          if (!effectiveSelectedSlug) return;
          const el = document.getElementById(`tier-panel-${effectiveSelectedSlug}`);
          el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
      />
    </>
  );
}

