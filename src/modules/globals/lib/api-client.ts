import { cacheLife, cacheTag } from 'next/cache';
import { CACHE_DURATION_CONTENT } from '@/modules/core/lib/cache';
import { executeGraphQLQuery } from '@/modules/cms/lib/graphql-client';
import { GET_SITE_GLOBALS_QUERY } from './queries/globals';
import { GET_SEO_GLOBALS_QUERY } from './queries/seo-globals';
import { isHiddenServicePath } from '@/modules/courses/lib/service-availability';
import type { CourseMenuGroup, SeoGlobals, SiteGlobals } from '../types';

interface NavLinkResponse {
  readonly label: string;
  readonly href: string;
}
interface FooterColumnResponse {
  readonly title: string;
  readonly links: ReadonlyArray<NavLinkResponse | null> | null;
}
/** Statamic select fields resolve to a LabeledValue object, not a scalar. */
interface LabeledValueResponse {
  readonly value: string;
}
interface CourseMenuLinkResponse {
  readonly label: string;
  readonly href: string;
  readonly meta: string | null;
}
interface CourseMenuGroupResponse {
  readonly label: string;
  readonly icon: LabeledValueResponse | null;
  readonly hub_href: string | null;
  readonly links: ReadonlyArray<CourseMenuLinkResponse | null> | null;
}
interface SocialLinkResponse {
  readonly platform: LabeledValueResponse | null;
  readonly href: string;
}
interface SettingsResponse {
  readonly brand_name: string;
  readonly brand_mark: string;
  readonly brand_tagline: string | null;
  readonly brand_contact_email: string | null;
  readonly nav: ReadonlyArray<NavLinkResponse | null> | null;
  readonly course_menu: ReadonlyArray<CourseMenuGroupResponse | null> | null;
  readonly featured_eyebrow: string | null;
  readonly featured_href: string | null;
  readonly featured_title: string | null;
  readonly featured_title_accent: string | null;
  readonly featured_description: string | null;
  readonly featured_cta_label: string | null;
  readonly hero_eyebrow: string | null;
  readonly hero_headline: string;
  readonly hero_headline_accent: string | null;
  readonly hero_subheadline: string | null;
  readonly hero_primary_cta: string | null;
  readonly hero_secondary_cta: string | null;
  readonly hero_secondary_href: string | null;
  readonly hero_trust: ReadonlyArray<{ readonly icon: string; readonly text: string } | null> | null;
  readonly footer_description: string | null;
  readonly footer_legal: string | null;
  readonly footer_columns: ReadonlyArray<FooterColumnResponse | null> | null;
  readonly footer_social: ReadonlyArray<SocialLinkResponse | null> | null;
  readonly gtm_id: string | null;
  readonly ga4_id: string | null;
  readonly meta_pixel_id: string | null;
}

function links(list: ReadonlyArray<NavLinkResponse | null> | null): readonly NavLinkResponse[] {
  return (list ?? [])
    .filter((l): l is NavLinkResponse => l !== null)
    // Drop links to services we don't sell yet — see service-availability.ts.
    .filter((l) => !isHiddenServicePath(l.href))
    .map((l) => ({ label: l.label, href: l.href }));
}

function courseGroups(
  list: ReadonlyArray<CourseMenuGroupResponse | null> | null,
): readonly CourseMenuGroup[] {
  return (list ?? [])
    .filter((g): g is CourseMenuGroupResponse => g !== null)
    .map((g) => ({
      label: g.label,
      icon: g.icon?.value ?? 'book',
      hubHref: g.hub_href ?? '',
      links: (g.links ?? [])
        .filter((l): l is CourseMenuLinkResponse => l !== null)
        .filter((l) => !isHiddenServicePath(l.href))
        .map((l) => ({ label: l.label, href: l.href, meta: l.meta ?? '' })),
    }))
    // Drop a whole group once its links are gone and its hub is hidden/empty —
    // e.g. the Nurse Practitioner and CCRN groups vanish entirely.
    .filter(
      (g) =>
        g.links.length > 0 || (g.hubHref !== '' && !isHiddenServicePath(g.hubHref)),
    );
}

function mapGlobals(s: SettingsResponse): SiteGlobals {
  return {
    brand: {
      name: s.brand_name,
      mark: s.brand_mark,
      tagline: s.brand_tagline ?? '',
      contactEmail: s.brand_contact_email ?? '',
    },
    nav: links(s.nav),
    courseMenu: {
      groups: courseGroups(s.course_menu),
      featured: {
        eyebrow: s.featured_eyebrow ?? '',
        href: s.featured_href ?? '',
        title: s.featured_title ?? '',
        titleAccent: s.featured_title_accent ?? '',
        description: s.featured_description ?? '',
        ctaLabel: s.featured_cta_label ?? '',
      },
    },
    hero: {
      eyebrow: s.hero_eyebrow ?? '',
      headline: s.hero_headline,
      headlineAccent: s.hero_headline_accent ?? '',
      subheadline: s.hero_subheadline ?? '',
      primaryCta: s.hero_primary_cta ?? '',
      secondaryCta: s.hero_secondary_cta ?? '',
      secondaryHref: s.hero_secondary_href ?? '',
      trust: (s.hero_trust ?? [])
        .filter((t): t is { icon: string; text: string } => t !== null)
        .map((t) => ({ icon: t.icon, text: t.text })),
    },
    footer: {
      description: s.footer_description ?? '',
      legal: s.footer_legal ?? '',
      columns: (s.footer_columns ?? [])
        .filter((c): c is FooterColumnResponse => c !== null)
        .map((c) => ({ title: c.title, links: links(c.links) }))
        // A column whose every link pointed at a hidden service (the whole
        // Nurse Practitioner column) drops out rather than rendering empty.
        .filter((c) => c.links.length > 0),
      social: (s.footer_social ?? [])
        .filter((x): x is SocialLinkResponse => x !== null && x.platform !== null)
        .map((x) => ({ platform: x.platform?.value ?? '', href: x.href })),
    },
    tracking: {
      gtmId: s.gtm_id ?? '',
      ga4Id: s.ga4_id ?? '',
      metaPixelId: s.meta_pixel_id ?? '',
    },
  };
}

export async function fetchSiteGlobals(): Promise<SiteGlobals> {
  'use cache';
  cacheTag('globals');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  const result = await executeGraphQLQuery<{ globalSet: SettingsResponse | null }>(GET_SITE_GLOBALS_QUERY);
  if (!result.globalSet) throw new Error('Missing CP content: site globals (settings) not found.');
  return mapGlobals(result.globalSet);
}

interface SeoGlobalsResponse {
  readonly seo_locale: string | null;
  readonly seo_keywords: string | null;
  readonly twitter_card_type: LabeledValueResponse | null;
  readonly twitter_site_handle: string | null;
  readonly twitter_creator_handle: string | null;
  readonly organization_name: string | null;
  readonly organization_logo: { readonly url: string | null } | null;
  readonly organization_email: string | null;
  readonly organization_phone: string | null;
  readonly organization_address: string | null;
}

function mapSeoGlobals(s: SeoGlobalsResponse | null): SeoGlobals {
  const card = s?.twitter_card_type?.value;
  return {
    locale: s?.seo_locale?.trim() ?? '',
    keywords: (s?.seo_keywords ?? '')
      .split(',')
      .map((keyword) => keyword.trim())
      .filter(Boolean),
    twitterCard:
      card === 'summary' || card === 'summary_large_image' ? card : undefined,
    twitterSite: s?.twitter_site_handle?.trim() ?? '',
    twitterCreator: s?.twitter_creator_handle?.trim() ?? '',
    organization: {
      name: s?.organization_name?.trim() ?? '',
      logo: s?.organization_logo?.url ?? '',
      email: s?.organization_email?.trim() ?? '',
      phone: s?.organization_phone?.trim() ?? '',
      address: s?.organization_address?.trim() ?? '',
      // Brand social profiles are single-sourced from the `settings` global's
      // footer_social (the populated one); the home page injects them into
      // `sameAs`. Kept off the `seo` global to avoid two competing socials lists.
      sameAs: [],
    },
  };
}

/**
 * Site-wide SEO defaults. Unlike `fetchSiteGlobals`, a missing `seo` global is
 * tolerated — SEO settings are an enhancement layer, so we return safe empties
 * and let callers fall back to code-level defaults rather than failing the page.
 */
export async function fetchSeoGlobals(): Promise<SeoGlobals> {
  'use cache';
  cacheTag('globals');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  const result = await executeGraphQLQuery<{ globalSet: SeoGlobalsResponse | null }>(
    GET_SEO_GLOBALS_QUERY,
  );
  return mapSeoGlobals(result.globalSet);
}
