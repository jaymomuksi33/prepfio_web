/**
 * Pages the approved design does not include. Each is built in the design but not shown: its address redirects to the
 * page that stands in for it, and no menu, footer or sitemap lists it. Deleting an entry shows the page again.
 * See docs/HIDDEN_PAGES.md before doing so.
 *
 * Kept free of imports so next.config.ts can read it.
 */
export interface HiddenPage {
  readonly path: string;
  readonly instead: string;
  /** Also hide every address beneath this one. */
  readonly beneath?: boolean;
}

export const HIDDEN_PAGES: readonly HiddenPage[] = [
  { path: '/pricing', instead: '/#pricing' },
  { path: '/courses', instead: '/' },
  { path: '/pre-nursing', instead: '/pre-nursing/teas-7' },
  { path: '/for-schools', instead: '/about' },
  { path: '/questions', instead: '/free-diagnostic' },
  { path: '/affiliates', instead: '/about' },
  // Exams the app does not publish and the design has no page for.
  { path: '/ccrn', instead: '/' },
  { path: '/nclex', instead: '/' },
  { path: '/nclex-pn', instead: '/' },
  { path: '/nurse-practitioner', instead: '/', beneath: true },
  { path: '/nursing-school', instead: '/' },
];

function entryFor(href: string): HiddenPage | undefined {
  const path = href.split(/[?#]/)[0].replace(/(.)\/+$/, '$1');

  return HIDDEN_PAGES.find((page) => page.path === path || (page.beneath && path.startsWith(`${page.path}/`)));
}

/** Whether a link points at a hidden page. What lives beneath its address stays shown unless the entry says otherwise. */
export function isHiddenPage(href: string): boolean {
  return entryFor(href) !== undefined;
}

/** Where an address should lead: the page itself, or the one standing in while it is hidden. */
export function standInFor(href: string): string {
  return entryFor(href)?.instead ?? href;
}

/** Temporary (307) on purpose: search engines keep a hidden page for the day it returns. */
export function hiddenPageRedirects(): { source: string; destination: string; permanent: false }[] {
  return HIDDEN_PAGES.flatMap((page) =>
    [page.path, ...(page.beneath ? [`${page.path}/:path+`] : [])].map((source) => ({ source, destination: page.instead, permanent: false as const })),
  );
}
