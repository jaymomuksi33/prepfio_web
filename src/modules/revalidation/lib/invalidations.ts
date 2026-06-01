/**
 * Maps a Statamic collection (and optional slug) to the cache tags and route
 * paths that must be invalidated when an entry changes. Both the secret-gated
 * `/api/revalidate` endpoint and the HMAC-verified Statamic webhook funnel
 * through `computeInvalidations` so the rules stay in one place.
 */

export type Collection =
  | 'exams'
  | 'testimonials'
  | 'faqs'
  | 'pricing'
  | 'features'
  | 'stats'
  | 'posts'
  | 'globals'
  | 'courses'
  | 'pages'
  | 'legal'
  | 'sections';

/**
 * Course slug → on-disk route. Top-level courses live at `/<slug>` while
 * sub-product children live nested under their parent.
 */
const COURSE_PARENT_OF: Record<string, string> = {
  'teas-7': 'pre-nursing',
  'hesi-a2': 'pre-nursing',
  fnp: 'nurse-practitioner',
  agnp: 'nurse-practitioner',
  pmhnp: 'nurse-practitioner',
};

/**
 * Structured `pages` entry slug → on-disk route. The home page is assembled
 * from globals + collections, so it lives at `/`; the rest are flat routes.
 */
const PAGE_PATH_OF: Record<string, string> = {
  home: '/',
  about: '/about',
  affiliates: '/affiliates',
  'for-schools': '/for-schools',
  refund: '/refund',
};

export interface InvalidationInput {
  collection: Collection;
  slug?: string;
}

export interface InvalidationOutput {
  tags: readonly string[];
  paths: readonly string[];
}

const PATHS_PER_COLLECTION: Record<Collection, readonly string[]> = {
  exams: ['/'],
  testimonials: ['/'],
  faqs: ['/'],
  pricing: ['/', '/pricing'],
  features: ['/'],
  stats: ['/'],
  posts: ['/blog'],
  globals: ['/'],
  courses: ['/', '/courses'],
  pages: [],
  legal: [],
  // Section singletons are reused across home, course pages, and about; the
  // shared 'sections' cache tag busts every embed, and '/' covers the home ISR.
  sections: ['/'],
};

function coursePathsFor(slug: string): readonly string[] {
  const parent = COURSE_PARENT_OF[slug];
  if (parent) return [`/${parent}/${slug}`, `/${parent}`];
  return [`/${slug}`];
}

export function computeInvalidations({
  collection,
  slug,
}: InvalidationInput): InvalidationOutput {
  const tags: string[] = [collection];
  if (slug) tags.push(`${collection}:${slug}`);

  const paths = [...PATHS_PER_COLLECTION[collection]];
  if (collection === 'posts' && slug) paths.push(`/blog/${slug}`);
  if (collection === 'courses' && slug) {
    for (const p of coursePathsFor(slug)) paths.push(p);
  }
  if (collection === 'pages' && slug) {
    const path = PAGE_PATH_OF[slug];
    if (path) paths.push(path);
  }
  // Legal docs live at a flat route matching their slug (/privacy, /terms, …).
  if (collection === 'legal' && slug) paths.push(`/${slug}`);

  return { tags, paths };
}
