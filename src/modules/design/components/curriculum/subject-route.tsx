import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { fetchLiveCatalog } from '@/modules/catalog/lib/api-client';
import { programForService } from '@/modules/courses/lib/service-availability';
import { fetchPracticeList } from '@/modules/practice/lib/api-client';
import { BreadcrumbJsonLd } from '@/modules/seo/components/json-ld';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { EXAM_PAGES, type ExamKey } from '../../lib/exams';
import { SubjectPageView } from './subject-page';

type OtherExam = Exclude<ExamKey, 'teas'>;

async function subjectsOf(exam: OtherExam) {
  const program = programForService(await fetchLiveCatalog(), EXAM_PAGES[exam].service);

  return { program, subjects: (program?.subjects ?? []).filter((subject) => subject.topics.length > 0) };
}

/** The subjects to prebuild; the framework requires at least one address, so a placeholder stands in for none. */
export async function subjectParams(exam: OtherExam): Promise<{ subject: string }[]> {
  const { subjects } = await subjectsOf(exam);

  return subjects.length > 0 ? subjects.map((subject) => ({ subject: subject.slug })) : [{ subject: '__build_placeholder__' }];
}

export async function subjectMetadata(exam: OtherExam, slug: string): Promise<Metadata> {
  const page = EXAM_PAGES[exam];
  const subject = (await subjectsOf(exam)).subjects.find((entry) => entry.slug === slug);
  if (!subject) return {};

  return buildMetadata({
    title: `${page.name} ${subject.name} Curriculum`,
    description: page.subjects.find((entry) => entry.match.test(subject.name))?.description ?? page.metaDescription,
    path: `${page.path}/${subject.slug}`,
  });
}

export async function SubjectRoute({ exam, subject: slug }: { exam: OtherExam; subject: string }) {
  const page = EXAM_PAGES[exam];
  const [{ program, subjects }, offers] = await Promise.all([subjectsOf(exam), fetchPracticeList()]);
  const subject = subjects.find((entry) => entry.slug === slug);
  if (!program || !subject) notFound();
  const practice = offers.find((entry) => entry.slug === page.programSlug)?.subjects.some((entry) => entry.slug === slug) ?? false;

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: page.name, path: page.path },
          { name: subject.name, path: `${page.path}/${subject.slug}` },
        ]}
      />
      <SubjectPageView page={page} subject={subject} practice={practice} sold={program.plans.length > 0} />
    </>
  );
}
