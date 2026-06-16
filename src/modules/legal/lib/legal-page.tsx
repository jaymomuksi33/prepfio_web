import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { fetchLegalPage } from './api-client';
import { LegalArticle } from '../components/legal-article';
import type { LegalSlug } from '../types';

/**
 * Builds the App Router exports for a legal route. Every legal page
 * (privacy, terms, cookie-policy, accessibility) fetches one entry by slug and
 * renders {@link LegalArticle}; only the slug and canonical path differ. Each
 * `page.tsx` wires its slug through here instead of repeating the identical
 * `generateMetadata` + default-export boilerplate.
 *
 * The factory runs once at module scope in each route file (not during render),
 * so the returned page component is stable.
 *
 * @example
 * const { generateMetadata, LegalRoutePage } = createLegalPage('privacy', '/privacy');
 * export { generateMetadata };
 * export default LegalRoutePage;
 */
export function createLegalPage(slug: LegalSlug, path: string) {
  async function generateMetadata(): Promise<Metadata> {
    const page = await fetchLegalPage(slug);
    if (!page) return {};
    return buildMetadata({
      title: page.seoTitle,
      description: page.metaDescription,
      path,
    });
  }

  async function LegalRoutePage() {
    const page = await fetchLegalPage(slug);
    if (!page) notFound();
    return <LegalArticle page={page} />;
  }

  return { generateMetadata, LegalRoutePage };
}
