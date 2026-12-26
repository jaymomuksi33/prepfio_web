import type { Metadata } from 'next';
import { fetchLiveCatalog } from '@/modules/catalog/lib/api-client';
import { PreNursingView } from '@/modules/design/components/listing/catalog-views';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { SITE_DESCRIPTION } from '@/modules/seo/lib/site';

// Hidden: see modules/core/lib/hidden-pages.ts.
export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({ title: 'Pre-nursing exam preparation', description: SITE_DESCRIPTION, path: '/pre-nursing' });
}

export default async function PreNursingPage() {
  return <PreNursingView catalog={await fetchLiveCatalog()} />;
}
