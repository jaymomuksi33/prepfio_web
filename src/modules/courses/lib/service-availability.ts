import type { LiveCatalog, LiveProgram } from '@/modules/catalog/types';
import type { CourseSlug } from '@/modules/courses/types';

/**
 * Which services PrepFio may advertise right now, decided by what the PrepFio app really runs.
 *
 * A service is **live** only while the app has a published program for it (`GET /api/v1/catalog`). Everything else is
 * hidden from every public surface, so the site never sells an exam students cannot study:
 *   - listings (courses hub, pricing catalog) — filtered in the course fetchers
 *   - navigation (desktop mega-menu, mobile drawer, footer, llms.txt) — filtered in the globals fetcher
 *   - direct routes (e.g. /nclex-rn) — `fetchCourseBySlug` returns null, so the page `notFound()`s
 *   - hardcoded landing tiles, blog sidebar, sitemap, exam cards and testimonials
 *
 * The content entries, route pages and components of a hidden service stay in the CMS and the code; publishing its
 * program in the app is the only step that brings it back. For that, the program's slug in the app must be one of
 * the slugs in {@link SERVICE_PROGRAM_SLUGS}.
 *
 * When the app has never been reachable, the site cannot know. It then keeps showing what it showed before this
 * check existed (everything but the nurse practitioner and CCRN services) rather than going blank.
 */
export type ServiceKey = CourseSlug | 'nclex';

/** The program slugs, in the app, whose publication makes a service live. A hub is live when any service under it is (the NCLEX hub, when both are). */
export const SERVICE_PROGRAM_SLUGS: Readonly<Record<ServiceKey, readonly string[]>> = {
  'teas-7': ['ati-teas-7'],
  'hesi-a2': ['hesi-a2'],
  'nursing-school': ['nursing-school'],
  'nclex-rn': ['nclex-rn'],
  'nclex-pn': ['nclex-pn'],
  fnp: ['fnp'],
  agnp: ['agnp'],
  pmhnp: ['pmhnp'],
  ccrn: ['ccrn'],
  'pre-nursing': [],
  'nurse-practitioner': [],
  nclex: [],
};

/** The services a hub page stands for. */
const HUB_CHILDREN: Readonly<Partial<Record<ServiceKey, readonly ServiceKey[]>>> = {
  'pre-nursing': ['teas-7', 'hesi-a2'],
  'nurse-practitioner': ['fnp', 'agnp', 'pmhnp'],
  nclex: ['nclex-rn', 'nclex-pn'],
};

/** Hubs whose page needs every service under it (the NCLEX hub compares RN with PN), so one missing hides the hub. */
const HUBS_NEEDING_ALL: ReadonlySet<ServiceKey> = new Set<ServiceKey>(['nclex']);

/** What the site showed before it asked the app: only these were hidden. */
const FALLBACK_HIDDEN: ReadonlySet<ServiceKey> = new Set<ServiceKey>([
  'nurse-practitioner',
  'fnp',
  'agnp',
  'pmhnp',
  'ccrn',
]);

/** Marketing routes, each owned by one service. A path under one of them belongs to it unless a longer one claims it. */
const SERVICE_PATHS: ReadonlyArray<readonly [path: string, service: ServiceKey]> = [
  ['/pre-nursing', 'pre-nursing'],
  ['/pre-nursing/teas-7', 'teas-7'],
  ['/pre-nursing/hesi-a2', 'hesi-a2'],
  ['/nursing-school', 'nursing-school'],
  ['/nclex', 'nclex'],
  ['/nclex-rn', 'nclex-rn'],
  ['/nclex-pn', 'nclex-pn'],
  ['/nurse-practitioner', 'nurse-practitioner'],
  ['/nurse-practitioner/fnp', 'fnp'],
  ['/nurse-practitioner/agnp', 'agnp'],
  ['/nurse-practitioner/pmhnp', 'pmhnp'],
  ['/ccrn', 'ccrn'],
];

/** CMS exam entries are keyed by short slugs that are not course slugs. */
const SLUG_ALIASES: Readonly<Record<string, ServiceKey>> = {
  teas: 'teas-7',
  hesi: 'hesi-a2',
};

/**
 * Free-text exam labels (a testimonial's `exam: 'FNP Boards'`) are typed by people, so they are matched by the words
 * that name a service rather than by a controlled value.
 */
const LABEL_PATTERNS: ReadonlyArray<readonly [service: ServiceKey, pattern: RegExp]> = [
  ['teas-7', /\bTEAS\b/i],
  ['hesi-a2', /\bHESI\b/i],
  ['nclex-rn', /\bNCLEX[\s-]*RN\b/i],
  ['nclex-pn', /\bNCLEX[\s-]*PN\b/i],
  ['nclex', /\bNCLEX\b(?![\s-]*(?:RN|PN)\b)/i],
  ['fnp', /\bFNP\b/i],
  ['agnp', /\bAGNP\b/i],
  ['pmhnp', /\bPMHNP\b/i],
  ['ccrn', /\bCCRN\b/i],
  ['nurse-practitioner', /\b(?:NP boards|Nurse Practitioner)\b/i],
];

export interface ServiceAvailability {
  /** `live` when decided by the app's answer, `fallback` when the app has never been reachable. */
  readonly source: 'live' | 'fallback';
  /** True if a course slug belongs to a service we currently sell. */
  isCourseLive(slug: CourseSlug): boolean;
  /** True if an arbitrary slug (e.g. an exam entry's `fnp`) belongs to a hidden service. Unknown slugs are not hidden. */
  isHiddenServiceSlug(slug: string): boolean;
  /** True if a link or route points at a hidden service (covers hubs and sub-products). Other paths are never hidden. */
  isHiddenServicePath(href: string): boolean;
  /** True if a free-text exam label names a hidden service. */
  isHiddenServiceExamLabel(label: string): boolean;
}

function isServiceKey(slug: string): slug is ServiceKey {
  return slug in SERVICE_PROGRAM_SLUGS;
}

/** The service a CMS exam entry or course slug stands for (`teas`, `nclex`, `fnp`…), or null for one this site does not know. */
export function serviceOfSlug(slug: string): ServiceKey | null {
  return SLUG_ALIASES[slug] ?? (isServiceKey(slug) ? slug : null);
}

function liveServicesFrom(catalog: LiveCatalog): ReadonlySet<ServiceKey> {
  const published = new Set(catalog.programs.map((program) => program.slug));
  const live = new Set<ServiceKey>();

  for (const service of Object.keys(SERVICE_PROGRAM_SLUGS).filter(isServiceKey)) {
    if (SERVICE_PROGRAM_SLUGS[service].some((slug) => published.has(slug))) live.add(service);
  }
  for (const hub of Object.keys(HUB_CHILDREN).filter(isServiceKey)) {
    const children = HUB_CHILDREN[hub] ?? [];
    const isLive = HUBS_NEEDING_ALL.has(hub) ? children.every((child) => live.has(child)) : children.some((child) => live.has(child));
    if (isLive) live.add(hub);
  }

  return live;
}

function serviceOfPath(href: string): ServiceKey | null {
  const path = href.split(/[?#]/)[0]?.replace(/\/+$/, '') || '/';
  let owner: { readonly base: string; readonly service: ServiceKey } | null = null;

  for (const [base, service] of SERVICE_PATHS) {
    const claims = path === base || path.startsWith(`${base}/`);
    if (claims && (owner === null || base.length > owner.base.length)) owner = { base, service };
  }

  return owner?.service ?? null;
}

/**
 * Decide what may be advertised from the app's answer. Pure: pass the catalog the app returned, or null when it has
 * never been reachable.
 */
export function buildServiceAvailability(catalog: LiveCatalog | null): ServiceAvailability {
  const live = catalog === null ? null : liveServicesFrom(catalog);
  const isLive = (service: ServiceKey): boolean => (live === null ? !FALLBACK_HIDDEN.has(service) : live.has(service));

  return {
    source: live === null ? 'fallback' : 'live',
    isCourseLive: (slug) => isLive(slug),
    isHiddenServiceSlug: (slug) => {
      const service = serviceOfSlug(slug);
      return service !== null && !isLive(service);
    },
    isHiddenServicePath: (href) => {
      const service = serviceOfPath(href);
      return service !== null && !isLive(service);
    },
    isHiddenServiceExamLabel: (label) =>
      LABEL_PATTERNS.some(([service, pattern]) => pattern.test(label) && !isLive(service)),
  };
}

/**
 * The program that makes a service live, for showing what is live in it. Null when the service has none published,
 * or the app has never been reachable. A hub resolves to the first of its services that has one.
 */
export function programForService(catalog: LiveCatalog | null, service: ServiceKey): LiveProgram | null {
  if (catalog === null) return null;

  const direct = catalog.programs.find((program) => SERVICE_PROGRAM_SLUGS[service].includes(program.slug));
  if (direct) return direct;

  for (const child of HUB_CHILDREN[service] ?? []) {
    const inChild = programForService(catalog, child);
    if (inChild) return inChild;
  }

  return null;
}
