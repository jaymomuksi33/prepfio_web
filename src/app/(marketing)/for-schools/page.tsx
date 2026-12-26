import type { Metadata } from 'next';
import { SchoolsView } from '@/modules/design/components/listing/partner-views';
import { fetchForSchoolsPage } from '@/modules/pages/lib/api-client';
import { buildMetadata } from '@/modules/seo/lib/metadata';

// Hidden: see modules/core/lib/hidden-pages.ts.
export async function generateMetadata(): Promise<Metadata> {
  const page = await fetchForSchoolsPage();

  return buildMetadata({ title: page.meta.title, description: page.meta.description, path: '/for-schools' });
}

export default async function ForSchoolsPage() {
  return <SchoolsView page={await fetchForSchoolsPage()} />;
}
