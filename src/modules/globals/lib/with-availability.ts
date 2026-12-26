import { isHiddenPage } from '@/modules/core/lib/hidden-pages';
import type { ServiceAvailability } from '@/modules/courses/lib/service-availability';
import type { SiteGlobals } from '../types';

/**
 * Leave out of the navigation the hidden pages (hidden-pages.ts) and what the app does not run — see service-availability.ts. Applied on every read, never
 * inside the week-long CMS cache, so a program published or withdrawn in the app shows within minutes.
 */
export function withAvailability(globals: SiteGlobals, availability: ServiceAvailability): SiteGlobals {
  const live = <T extends { readonly href: string }>(list: readonly T[]): readonly T[] =>
    list.filter((link) => !availability.isHiddenServicePath(link.href) && !isHiddenPage(link.href));
  const hub = (href: string): string => (isHiddenPage(href) ? '' : href);

  return {
    ...globals,
    nav: live(globals.nav),
    courseMenu: {
      ...globals.courseMenu,
      // A group drops out once its links are gone and its hub is hidden or missing.
      groups: globals.courseMenu.groups
        .map((group) => ({ ...group, hubHref: hub(group.hubHref), links: live(group.links) }))
        .filter(
          (group) =>
            group.links.length > 0 || (group.hubHref !== '' && !availability.isHiddenServicePath(group.hubHref)),
        ),
    },
    footer: {
      ...globals.footer,
      // A column whose every link pointed at a hidden service drops out rather than rendering empty.
      columns: globals.footer.columns
        .map((column) => ({ ...column, links: live(column.links) }))
        .filter((column) => column.links.length > 0),
    },
  };
}
