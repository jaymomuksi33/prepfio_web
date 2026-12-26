import type { Metadata } from 'next';
import { fetchLiveCatalog } from '@/modules/catalog/lib/api-client';
import { HomePageView } from '@/modules/design/components/home/home-page';
import { fetchMarketingProof } from '@/modules/design/lib/proof-client';
import { fetchSeoGlobals, fetchSiteGlobals } from '@/modules/globals/lib/api-client';
import { OrganizationJsonLd, WebSiteJsonLd } from '@/modules/seo/components/json-ld';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { SITE_DESCRIPTION, SITE_TITLE } from '@/modules/seo/lib/site';

export async function generateMetadata(): Promise<Metadata> {
  const base = await buildMetadata({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    path: '/',
  });
  // The home page keeps its whole title, with no site suffix after it.
  return { ...base, title: { absolute: SITE_TITLE } };
}

export default async function HomePage() {
  const [catalog, proof, globals, seoGlobals] = await Promise.all([
    fetchLiveCatalog(),
    fetchMarketingProof(),
    fetchSiteGlobals(),
    fetchSeoGlobals(),
  ]);
  // The footer's social profiles are the one list of them; search engines read them as the brand's.
  const organization = { ...seoGlobals.organization, sameAs: globals.footer.social.map((social) => social.href).filter(Boolean) };

  return (
    <>
      <OrganizationJsonLd org={organization} />
      <WebSiteJsonLd brand={globals.brand} />
      <HomePageView catalog={catalog} proof={proof} />
    </>
  );
}
