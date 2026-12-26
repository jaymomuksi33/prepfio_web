import type { Metadata } from 'next';
import { fetchLiveCatalog } from '@/modules/catalog/lib/api-client';
import { CoursesView } from '@/modules/design/components/listing/catalog-views';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { SITE_DESCRIPTION } from '@/modules/seo/lib/site';

// Hidden: see modules/core/lib/hidden-pages.ts.
export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({ title: 'Courses', description: SITE_DESCRIPTION, path: '/courses' });
}

export default async function CoursesPage() {
  return <CoursesView catalog={await fetchLiveCatalog()} />;
}
