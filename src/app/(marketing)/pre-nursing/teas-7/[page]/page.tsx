import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CurriculumRoute } from '@/modules/design/components/curriculum/curriculum-route';
import { CURRICULA, type CurriculumCopy } from '@/modules/design/lib/curricula';
import { buildMetadata } from '@/modules/seo/lib/metadata';

interface PageProps {
  readonly params: Promise<{ page: string }>;
}

/** The curriculum an address such as `science-curriculum` names, or null. */
function curriculumOf(page: string): CurriculumCopy | null {
  return Object.values(CURRICULA).find((copy) => `${copy.slug}-curriculum` === page) ?? null;
}

export function generateStaticParams() {
  return Object.values(CURRICULA).map((copy) => ({ page: `${copy.slug}-curriculum` }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const copy = curriculumOf((await params).page);
  if (!copy) return {};

  return buildMetadata({
    title: `ATI TEAS 7 ${copy.name} Curriculum: Units and Lessons`,
    description: copy.lead,
    path: `/pre-nursing/teas-7/${copy.slug}-curriculum`,
  });
}

export default async function TeasSubjectPage({ params }: PageProps) {
  const copy = curriculumOf((await params).page);
  if (!copy) notFound();

  return <CurriculumRoute slug={copy.slug} />;
}
