import { cacheLife, cacheTag } from 'next/cache';
import { CACHE_DURATION_CONTENT } from '@/modules/core/lib/cache';
import { IS_CMS_MOCK } from '@/modules/cms/lib/mock-mode';
import { executeGraphQLQuery } from '@/modules/cms/lib/graphql-client';
import { GET_SITE_GLOBALS_QUERY } from './queries/globals';
import { MOCK_GLOBALS } from './mock-data';
import type { SiteGlobals } from '../types';

interface NavLinkResponse {
  readonly label: string;
  readonly href: string;
}
interface FooterColumnResponse {
  readonly title: string;
  readonly links: ReadonlyArray<NavLinkResponse | null> | null;
}
interface SettingsResponse {
  readonly brand_name: string;
  readonly brand_mark: string;
  readonly brand_tagline: string | null;
  readonly brand_contact_email: string | null;
  readonly nav: ReadonlyArray<NavLinkResponse | null> | null;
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
}

function links(list: ReadonlyArray<NavLinkResponse | null> | null): readonly NavLinkResponse[] {
  return (list ?? []).filter((l): l is NavLinkResponse => l !== null).map((l) => ({ label: l.label, href: l.href }));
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
        .map((c) => ({ title: c.title, links: links(c.links) })),
    },
  };
}

export async function fetchSiteGlobals(): Promise<SiteGlobals> {
  'use cache';
  cacheTag('globals');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return MOCK_GLOBALS;

  const result = await executeGraphQLQuery<{ globalSet: SettingsResponse | null }>(GET_SITE_GLOBALS_QUERY);
  return result.globalSet ? mapGlobals(result.globalSet) : MOCK_GLOBALS;
}
