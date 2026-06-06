import { cacheLife, cacheTag } from 'next/cache';
import { CACHE_DURATION_CONTENT } from '@/modules/core/lib/cache';
import { fetchAllCourses } from '@/modules/courses/lib/api-client';
import type {
  Course,
  CoursePricingDuration,
  CourseSlug,
} from '@/modules/courses/types';
import type {
  ExamFamily,
  PricingCatalogEntry,
  PricingCatalogQuote,
} from '../../types';

const ALL_DURATIONS: readonly CoursePricingDuration[] = ['30', '60', '90', '180'];

/**
 * Static slug → family map. Cheaper and more legible than computing it from
 * `parentSlug` chains, and lets us override (e.g. the standalone CCRN sits
 * in its own family, not under NP).
 */
const FAMILY_BY_SLUG: Readonly<Record<CourseSlug, ExamFamily>> = {
  'pre-nursing': 'pre-nursing',
  'teas-7': 'pre-nursing',
  'hesi-a2': 'pre-nursing',
  'nursing-school': 'nursing-school',
  'nclex-rn': 'nclex',
  'nclex-pn': 'nclex',
  'nurse-practitioner': 'np',
  fnp: 'np',
  agnp: 'np',
  pmhnp: 'np',
  ccrn: 'ccrn',
};

function stripBrandSuffix(title: string): string {
  // Course titles include "<H1> | Testavia" — for the catalog tile we only
  // want the H1 portion. Also drop everything after an em-dash sub-headline.
  const noBrand = title.split('|')[0]?.trim() ?? title;
  const noDash = noBrand.split('—')[0]?.trim() || noBrand;
  return noDash;
}

interface PriceProbe {
  readonly fromPrice: number;
  readonly fromOriginal?: number;
  readonly maxSavingsPct: number;
  readonly durations: readonly CoursePricingDuration[];
}

function probePrices(course: Course): PriceProbe {
  let lowestSale = Number.POSITIVE_INFINITY;
  let lowestSaleOriginal: number | undefined;
  let anchorSale: number | undefined;
  let anchorOriginal: number | undefined;
  let bestSavingsPct = 0;
  const durationSet = new Set<CoursePricingDuration>();

  for (const tier of course.pricingTiers) {
    for (const duration of ALL_DURATIONS) {
      const cell = tier.prices[duration];
      if (!cell) continue;
      durationSet.add(duration);

      if (cell.sale < lowestSale) {
        lowestSale = cell.sale;
        lowestSaleOriginal = cell.original;
      }
      // The 90-day tier is the displayed anchor (see below).
      if (duration === '90' && (anchorSale === undefined || cell.sale < anchorSale)) {
        anchorSale = cell.sale;
        anchorOriginal = cell.original;
      }
      if (cell.original && cell.original > cell.sale) {
        const pct = Math.round(((cell.original - cell.sale) / cell.original) * 100);
        if (pct > bestSavingsPct) bestSavingsPct = pct;
      }
    }
  }

  // Anchor the displayed "from" price on the popular 90-day plan when it's
  // offered, falling back to the lowest sale otherwise. Leading with the
  // cheapest, shortest tier trains low anchoring — the 90-day Bundle is what
  // most students actually buy, so it's the honest headline number.
  const fromSale = anchorSale ?? (Number.isFinite(lowestSale) ? lowestSale : 0);
  const fromOriginal = anchorSale !== undefined ? anchorOriginal : lowestSaleOriginal;

  return {
    fromPrice: fromSale,
    fromOriginal,
    maxSavingsPct: bestSavingsPct,
    durations: ALL_DURATIONS.filter((d) => durationSet.has(d)),
  };
}

function quoteFor(course: Course): PricingCatalogQuote | undefined {
  const q = course.socialProof?.featuredQuote;
  if (!q) return undefined;
  return {
    name: `${q.name}, ${q.credentials}`.trim(),
    outcome: q.title,
    quote: q.quote,
  };
}

function entryFor(course: Course): PricingCatalogEntry {
  const probe = probePrices(course);
  const guarantee = course.guarantee?.badgeText;

  return {
    slug: course.slug,
    title: stripBrandSuffix(course.title),
    blurb: course.hero.credibilitySubline,
    family: FAMILY_BY_SLUG[course.slug],
    color: course.color,
    fromPrice: probe.fromPrice,
    fromOriginal: probe.fromOriginal,
    maxSavingsPct: probe.maxSavingsPct,
    durations: probe.durations,
    tierCount: course.pricingTiers.length,
    headline: guarantee,
    featuredQuote: quoteFor(course),
    isPriced: course.pricingTiers.length > 0 && probe.fromPrice > 0,
  };
}

/**
 * Pure projection from `Course[]` to catalog entries. Useful when the
 * caller already has `Course[]` in hand (e.g. the /pricing page fetches
 * courses once and needs both shapes).
 */
export function buildPricingCatalog(
  courses: readonly Course[],
): readonly PricingCatalogEntry[] {
  return courses.map(entryFor).filter((e) => e.isPriced);
}

/**
 * Fetch every course and project to a catalog entry. Cached the same way
 * as `fetchAllCourses` because that's the underlying source of truth.
 */
export async function fetchPricingCatalog(): Promise<readonly PricingCatalogEntry[]> {
  'use cache';
  cacheTag('courses');
  cacheTag('pricing-catalog');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  const courses = await fetchAllCourses();
  return buildPricingCatalog(courses);
}
