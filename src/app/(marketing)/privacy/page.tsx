import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { fetchLegalPage } from '@/modules/legal/lib/api-client';
import { LegalArticle } from '@/modules/legal/components/legal-article';

const SLUG = 'privacy' as const;
const PATH = '/privacy';

export async function generateMetadata(): Promise<Metadata> {
  const page = await fetchLegalPage(SLUG);
  if (!page) return {};
  return buildMetadata({
    title: page.title,
    description: `${page.title} for Testavia — what we collect, why, and the choices you have.`,
    path: PATH,
  });
}

export default async function PrivacyPage() {
  const page = await fetchLegalPage(SLUG);
  if (!page) notFound();
  return <LegalArticle page={page} />;
}
