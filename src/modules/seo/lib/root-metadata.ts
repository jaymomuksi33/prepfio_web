import type { Metadata } from 'next';
import { SITE_URL } from '@/modules/core/lib/env';
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE } from './site';
import { fetchSiteVerification } from './verification';

/** The metadata every page starts from; a page's own replaces what it names. */
export async function rootMetadata(): Promise<Metadata> {
  return {
    metadataBase: new URL(SITE_URL || 'http://localhost:4062'),
    title: { default: SITE_TITLE, template: `%s · ${SITE_NAME}` },
    description: SITE_DESCRIPTION,
    alternates: {
      canonical: '/',
      types: { 'application/feed+json': '/feed.json' },
    },
    openGraph: { type: 'website', siteName: SITE_NAME },
    twitter: { card: 'summary_large_image' },
    verification: await fetchSiteVerification(),
  };
}
