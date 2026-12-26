import type { Metadata } from 'next';
import { fetchLiveCatalog } from '@/modules/catalog/lib/api-client';
import { PricingView } from '@/modules/design/components/listing/catalog-views';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { SITE_DESCRIPTION } from '@/modules/seo/lib/site';

// Hidden: see modules/core/lib/hidden-pages.ts.
export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({ title: 'Pricing', description: SITE_DESCRIPTION, path: '/pricing' });
}

export default async function PricingPage() {
  return <PricingView catalog={await fetchLiveCatalog()} />;
}
