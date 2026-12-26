import type { Metadata } from 'next';
import { fetchLiveCatalog } from '@/modules/catalog/lib/api-client';
import { FioPageView } from '@/modules/design/components/fio/fio-page';
import { BreadcrumbJsonLd } from '@/modules/seo/components/json-ld';
import { buildMetadata } from '@/modules/seo/lib/metadata';

export function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: 'The FIO Method: Find, Identify, Optimize',
    description: 'FIO is PrepFio’s way of breaking down questions that need reasoning: find what is asked, identify the clues and choose the best-supported answer.',
    path: '/fio-method',
  });
}

export default async function FioMethodPage() {
  const catalog = await fetchLiveCatalog();

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Home', path: '/' }, { name: 'FIO Method', path: '/fio-method' }]} />
      <FioPageView catalog={catalog} />
    </>
  );
}
