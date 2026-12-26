import { notFound } from 'next/navigation';
import { fetchLiveCatalog } from '@/modules/catalog/lib/api-client';
import { programForService } from '@/modules/courses/lib/service-availability';
import { fetchPracticeList, fetchPracticeSet } from '@/modules/practice/lib/api-client';
import { BreadcrumbJsonLd } from '@/modules/seo/components/json-ld';
import { EXAM_PAGES, teasSlug, type ExamKey } from '../../lib/exams';
import { PRACTICE_PAGES, teasPracticePath, teasPracticeSlugs, type PracticeSlug } from '../../lib/practice-pages';
import { PracticePageView } from './practice-page';
import { SamplePracticeView } from './sample-practice';

async function soldOf(exam: ExamKey): Promise<boolean> {
  return (programForService(await fetchLiveCatalog(), EXAM_PAGES[exam].service)?.plans.length ?? 0) > 0;
}

/** A TEAS practice test, which exists only while the app offers its questions. */
export async function PracticeRoute({ slug }: { slug: PracticeSlug }) {
  const offers = await fetchPracticeList();
  const slugs = teasPracticeSlugs(offers);
  const program = EXAM_PAGES.teas.programSlug;
  const subject = slug === 'free' ? 'all' : offers.find((offer) => offer.slug === program)?.subjects.find((entry) => teasSlug(entry.name) === slug)?.slug;
  if (!slugs.includes(slug) || !subject) notFound();
  const set = await fetchPracticeSet(program, subject);
  if (!set) notFound();

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'ATI TEAS 7', path: EXAM_PAGES.teas.path },
          { name: PRACTICE_PAGES[slug].title, path: teasPracticePath(slug) },
        ]}
      />
      <PracticePageView slug={slug} set={set} links={slugs.map((entry) => ({ slug: entry, label: PRACTICE_PAGES[entry].label }))} sold={await soldOf('teas')} />
    </>
  );
}

/** The sample practice of HESI A2 or NCLEX-RN, which exists only while the app offers questions for it. */
export async function SampleRoute({ exam }: { exam: Exclude<ExamKey, 'teas'> }) {
  const page = EXAM_PAGES[exam];
  const offer = (await fetchPracticeList()).find((entry) => entry.slug === page.programSlug);
  const sets = (await Promise.all((offer?.subjects ?? []).map((subject) => fetchPracticeSet(page.programSlug, subject.slug)))).filter((set) => set !== null);
  if (sets.length === 0) notFound();

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: page.name, path: page.path },
          { name: 'Free practice', path: `${page.path}/practice` },
        ]}
      />
      <SamplePracticeView exam={exam} sets={sets} sold={await soldOf(exam)} />
    </>
  );
}
