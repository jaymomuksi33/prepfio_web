import type { CourseSlug } from '@/modules/courses/types';

/**
 * Single source of truth for which services Testavia is *not* selling yet.
 *
 * These services still exist in the CMS and the codebase (their content
 * entries, bespoke route pages, and components are all intact) — they are
 * simply hidden from every public surface until we're ready to launch them:
 *   - listings (courses hub, pricing catalog) — filtered in the course fetchers
 *   - navigation (desktop mega-menu, mobile drawer, footer, llms.txt) — filtered
 *     in the globals fetcher
 *   - direct routes (e.g. /ccrn) — `fetchCourseBySlug` returns null, so the page
 *     `notFound()`s
 *   - hardcoded landing tiles, blog sidebar, sitemap, study-plan estimator
 *
 * To bring a service back online, delete its slug from `HIDDEN_SERVICE_SLUG_LIST`
 * (and, if it owns a route prefix, from `HIDDEN_PATH_PREFIXES`). Nothing else
 * changes — every surface re-reads this list.
 */
const HIDDEN_SERVICE_SLUG_LIST = [
  'nurse-practitioner',
  'fnp',
  'agnp',
  'pmhnp',
  'ccrn',
] as const satisfies readonly CourseSlug[];

/** Hidden course slugs, typed — for filtering `Course[]` / gating `fetchCourseBySlug`. */
export const HIDDEN_SERVICE_SLUGS: ReadonlySet<CourseSlug> = new Set(
  HIDDEN_SERVICE_SLUG_LIST,
);

/**
 * Same list, widened to `string` — for callers whose slug isn't typed as a
 * `CourseSlug` (e.g. the exams collection, whose `fnp` / `ccrn` entries map to
 * the same hidden services).
 */
const HIDDEN_SLUG_STRINGS: ReadonlySet<string> = new Set<string>(
  HIDDEN_SERVICE_SLUG_LIST,
);

/**
 * Route prefixes owned by hidden services. NP sub-products nest under
 * `/nurse-practitioner/*`, so a prefix match covers `/nurse-practitioner/fnp`
 * etc. without listing each one.
 */
const HIDDEN_PATH_PREFIXES = ['/nurse-practitioner', '/ccrn'] as const;

/** True if a course slug belongs to a service we currently sell. */
export function isServiceLive(slug: CourseSlug): boolean {
  return !HIDDEN_SERVICE_SLUGS.has(slug);
}

/** True if an arbitrary (untyped) slug belongs to a hidden service. */
export function isHiddenServiceSlug(slug: string): boolean {
  return HIDDEN_SLUG_STRINGS.has(slug);
}

/**
 * Tokens that identify a hidden service in free-text exam labels (e.g. a
 * testimonial's `exam: 'FNP Boards'`). Kept separate from slugs because this
 * copy is human-entered, not a controlled value.
 */
const HIDDEN_EXAM_LABEL_PATTERN = /\b(?:FNP|AGNP|PMHNP|CCRN|NP boards|Nurse Practitioner)\b/i;

/** True if a free-text exam label names a hidden service. */
export function isHiddenServiceExamLabel(label: string): boolean {
  return HIDDEN_EXAM_LABEL_PATTERN.test(label);
}

/** True if a link/route href points at a hidden service (covers sub-products). */
export function isHiddenServicePath(href: string): boolean {
  const path = href.split(/[?#]/)[0]?.replace(/\/+$/, '') || '/';
  return HIDDEN_PATH_PREFIXES.some(
    (base) => path === base || path.startsWith(`${base}/`),
  );
}
