import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { fetchLegalPage } from '@/modules/legal/lib/api-client';
import { LegalArticle } from '@/modules/legal/components/legal-article';

const SLUG = 'accessibility' as const;
const PATH = '/accessibility';

export async function generateMetadata(): Promise<Metadata> {
  const page = await fetchLegalPage(SLUG);
  if (!page) return {};
  return buildMetadata({
    title: page.seoTitle,
    description: page.metaDescription,
    path: PATH,
  });
}

export default async function AccessibilityPage() {
  const page = await fetchLegalPage(SLUG);
  if (!page) notFound();
  return <LegalArticle page={page} />;
}
