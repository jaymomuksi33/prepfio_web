import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CurriculumRoute } from '@/modules/design/components/curriculum/curriculum-route';
import { PracticeRoute } from '@/modules/design/components/practice/practice-route';
import { CURRICULA, type CurriculumCopy } from '@/modules/design/lib/curricula';
import { PRACTICE_PAGES, teasPracticePath, type PracticeCopy } from '@/modules/design/lib/practice-pages';
import { buildMetadata } from '@/modules/seo/lib/metadata';

interface PageProps {
  readonly params: Promise<{ page: string }>;
}

/** The curriculum an address such as `science-curriculum` names, or null. */
function curriculumOf(page: string): CurriculumCopy | null {
  return Object.values(CURRICULA).find((copy) => `${copy.slug}-curriculum` === page) ?? null;
}

/** The practice test an address such as `math-practice-test` names, or null. */
function practiceOf(page: string): PracticeCopy | null {
  return Object.values(PRACTICE_PAGES).find((copy) => `${copy.slug}-practice-test` === page) ?? null;
}

export function generateStaticParams() {
  return [
    ...Object.values(CURRICULA).map((copy) => ({ page: `${copy.slug}-curriculum` })),
    ...Object.values(PRACTICE_PAGES).map((copy) => ({ page: `${copy.slug}-practice-test` })),
  ];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { page } = await params;
  const practice = practiceOf(page);
  if (practice) {
    return buildMetadata({ title: practice.title, description: practice.metaDescription, path: teasPracticePath(practice.slug) });
  }
  const copy = curriculumOf(page);
  if (!copy) return {};

  return buildMetadata({
    title: `ATI TEAS 7 ${copy.name} Curriculum: Units and Lessons`,
    description: copy.lead,
    path: `/pre-nursing/teas-7/${copy.slug}-curriculum`,
  });
}

export default async function TeasSubjectPage({ params }: PageProps) {
  const { page } = await params;
  const practice = practiceOf(page);
  if (practice) return <PracticeRoute slug={practice.slug} />;
  const copy = curriculumOf(page);
  if (!copy) notFound();

  return <CurriculumRoute slug={copy.slug} />;
}
