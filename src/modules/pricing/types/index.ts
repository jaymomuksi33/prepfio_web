/**
 * Pricing types.
 *
 * - `PricingPlan` / `PricingTerm`: legacy shape used by the landing-page
 *   `PricingSection` (flat 4-plan grid). Kept for backwards-compat on the
 *   home page; the marketing `/pricing` route does NOT use these.
 * - `PricingCatalogEntry`: derived per-course summary for the redesigned
 *   `/pricing` catalog hub. Built off `Course[]`, so the CMS source of
 *   truth stays in the `courses` module.
 */

import type { CourseColor, CoursePricingDuration, CourseSlug } from '@/modules/courses/types';

/* ---------- Legacy (landing page) ---------- */

export type PricingTerm = '30' | '90';

export interface PricingPlan {
  readonly id: string;
  readonly term: PricingTerm;
  readonly name: string;
  readonly price: number;
  readonly description: string;
  readonly popular: boolean;
  readonly highlight: string | null;
  readonly features: readonly string[];
}

/* ---------- Catalog hub (marketing /pricing) ---------- */

/**
 * Exam family groupings. Drives the persona-pill router above the catalog
 * grid and the filter chips. Each course maps to exactly one family.
 */
export type ExamFamily = 'pre-nursing' | 'nursing-school' | 'nclex' | 'np' | 'ccrn';

export interface PricingCatalogQuote {
  readonly name: string;
  readonly outcome: string;
  readonly quote: string;
}

export interface PricingCatalogEntry {
  readonly slug: CourseSlug;
  /** Clean display title with the " | Testavia" suffix stripped. */
  readonly title: string;
  /** One-line value prop pulled from the course hero subline. */
  readonly blurb: string;
  readonly family: ExamFamily;
  readonly color: CourseColor;
  /** Lowest sale price across every (tier × duration) combo. */
  readonly fromPrice: number;
  /** Matching original price for the strikethrough, when discount applies. */
  readonly fromOriginal?: number;
  /** Max savings percent across the catalog (for "Save up to N%" chip). */
  readonly maxSavingsPct: number;
  /** Durations that at least one tier of this course is sold in. */
  readonly durations: readonly CoursePricingDuration[];
  readonly tierCount: number;
  /** Optional headline (e.g. "Triple Pass Guarantee"). */
  readonly headline?: string;
  /** Optional featured quote pulled from social proof. */
  readonly featuredQuote?: PricingCatalogQuote;
  /** Is this course's pricing array empty? Used to suppress unsold courses. */
  readonly isPriced: boolean;
}

export const EXAM_FAMILY_LABEL: Record<ExamFamily, string> = {
  'pre-nursing': 'Pre-Nursing',
  'nursing-school': 'Nursing School',
  nclex: 'NCLEX',
  np: 'Nurse Practitioner',
  ccrn: 'CCRN',
};

export const EXAM_FAMILY_ORDER: readonly ExamFamily[] = [
  'pre-nursing',
  'nursing-school',
  'nclex',
  'np',
  'ccrn',
];
