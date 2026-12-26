import type { Metadata } from 'next';
import { fetchLiveCatalog } from '@/modules/catalog/lib/api-client';
import { QuestionsView } from '@/modules/design/components/listing/questions-view';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { SITE_DESCRIPTION } from '@/modules/seo/lib/site';

// Hidden: see modules/core/lib/hidden-pages.ts.
export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({ title: 'Practice questions', description: SITE_DESCRIPTION, path: '/questions' });
}

export default async function QuestionsPage() {
  return <QuestionsView catalog={await fetchLiveCatalog()} />;
}
