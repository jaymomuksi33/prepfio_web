import type { Metadata } from 'next';
import { AffiliatesView } from '@/modules/design/components/listing/partner-views';
import { fetchAffiliatesPage } from '@/modules/pages/lib/api-client';
import { buildMetadata } from '@/modules/seo/lib/metadata';

// Hidden: see modules/core/lib/hidden-pages.ts.
export async function generateMetadata(): Promise<Metadata> {
  const page = await fetchAffiliatesPage();

  return buildMetadata({ title: page.meta.title, description: page.meta.description, path: '/affiliates' });
}

export default async function AffiliatesPage() {
  return <AffiliatesView page={await fetchAffiliatesPage()} />;
}
