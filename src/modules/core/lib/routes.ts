/**
 * Single source of truth for CTA destinations across the marketing site.
 *
 * Two kinds of destination live here, deliberately separated because they are
 * rendered differently:
 *
 * - {@link appUrls} — EXTERNAL links to the customers' dashboard (the app
 *   subdomain, {@link APP_URL}). Render with a plain `<a>`, never `next/link`,
 *   since they leave the marketing site. The host comes from config
 *   (`NEXT_PUBLIC_APP_URL`); only the path segment lives here.
 * - {@link routes} — INTERNAL marketing paths handled by this Next app. Render
 *   with `next/link`.
 *
 * Mirrors the "CTA Button Mapping: Legacy → Preview" doc. Centralising the
 * targets here is what keeps the mapping enforceable: every "Get started free"
 * CTA must land on `/register` (legacy bug: they pointed at the app home, which
 * breaks signup conversion tracking), and every "Log in" CTA on `/login`.
 */
import { APP_URL } from './public-env';

/**
 * Auth destinations on the customers' dashboard. External — use `<a href>`.
 */
export const appUrls = {
  /** Account creation. Target of every "Get started free" / signup CTA. */
  register: `${APP_URL}/register`,
  /** Returning-user sign-in. Target of every "Log in" CTA. */
  login: `${APP_URL}/login`,
} as const;

/**
 * Courses whose marketing page nests under a parent route segment, so their
 * CMS slug is NOT their top-level path. TEAS/HESI live at `/pre-nursing/<slug>`,
 * not `/<slug>` — linking them as `/<slug>` 404s, which is the bug this prevents.
 * Keep in sync with the route files under `src/app/(marketing)/`.
 */
const NESTED_COURSE_PATHS: Record<string, string> = {
  'teas-7': '/pre-nursing/teas-7',
  'hesi-a2': '/pre-nursing/hesi-a2',
};

/**
 * Canonical marketing path for a course by slug. Resolves nested sub-courses
 * (TEAS/HESI under `/pre-nursing`) to their real route; everything else maps to
 * the top-level `/<slug>`. Use this anywhere a course is linked by slug rather
 * than hand-building `/${slug}`.
 */
export function courseHref(slug: string): string {
  return NESTED_COURSE_PATHS[slug] ?? `/${slug}`;
}

/**
 * Internal marketing routes referenced by CTAs. Use with `next/link`.
 *
 * `coursePricing` returns a course's own pricing section — the per-course tier
 * matrix lives under the `#pricing` anchor on that course page, which is where
 * the "See plans" CTAs point.
 */
export const routes = {
  home: '/',
  pricing: '/pricing',
  courses: '/courses',
  freeDiagnostic: '/free-diagnostic',
  preNursing: '/pre-nursing',
  teas7: '/pre-nursing/teas-7',
  hesiA2: '/pre-nursing/hesi-a2',
  nursingSchool: '/nursing-school',
  nclex: '/nclex',
  nclexRn: '/nclex-rn',
  nclexPn: '/nclex-pn',
  nursePractitioner: '/nurse-practitioner',
  fnp: '/nurse-practitioner/fnp',
  ccrn: '/ccrn',
  /** A course's pricing section, e.g. `/nclex-rn#pricing` or `/pre-nursing/teas-7#pricing`. */
  coursePricing: (slug: string) => `${courseHref(slug)}#pricing`,
} as const;
