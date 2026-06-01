import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { fetchLegalPage } from '@/modules/legal/lib/api-client';
import { LegalArticle } from '@/modules/legal/components/legal-article';

const SLUG = 'cookie-policy' as const;
const PATH = '/cookie-policy';

export async function generateMetadata(): Promise<Metadata> {
  const page = await fetchLegalPage(SLUG);
  if (!page) return {};
  return buildMetadata({
    title: page.title,
    description: `${page.title} for Testavia — how we use cookies and how to manage them.`,
    path: PATH,
  });
}

export default async function CookiePolicyPage() {
  const page = await fetchLegalPage(SLUG);
  if (!page) notFound();
  return <LegalArticle page={page} />;
}
