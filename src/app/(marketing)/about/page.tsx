import type { Metadata } from 'next';
import { fetchLiveCatalog } from '@/modules/catalog/lib/api-client';
import { AboutPageView } from '@/modules/design/components/about/about-page';
import { fetchMarketingProof } from '@/modules/design/lib/proof-client';
import { BreadcrumbJsonLd } from '@/modules/seo/components/json-ld';
import { buildMetadata } from '@/modules/seo/lib/metadata';

export function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: 'About PrepFio: Helping Future Nurses Figure It Out',
    description: 'PrepFio is an independent nursing exam preparation academy: lessons, practice with clear explanations, mock exams and study guidance.',
    path: '/about',
  });
}

export default async function AboutPage() {
  const [catalog, proof] = await Promise.all([fetchLiveCatalog(), fetchMarketingProof()]);

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Home', path: '/' }, { name: 'About Us', path: '/about' }]} />
      <AboutPageView catalog={catalog} proof={proof} />
    </>
  );
}
