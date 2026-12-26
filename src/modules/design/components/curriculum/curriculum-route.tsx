import { notFound } from 'next/navigation';
import { fetchLiveCatalog } from '@/modules/catalog/lib/api-client';
import { programForService } from '@/modules/courses/lib/service-availability';
import { fetchCurriculum } from '@/modules/curriculum/lib/api-client';
import { fetchPracticeList, fetchPracticeSet } from '@/modules/practice/lib/api-client';
import { BreadcrumbJsonLd } from '@/modules/seo/components/json-ld';
import { CURRICULA, type CurriculumCopy } from '../../lib/curricula';
import { teasSlug } from '../../lib/exams';
import { CurriculumPageView } from './curriculum-page';

const PROGRAM = 'ati-teas-7';

/** A TEAS curriculum page, which exists only while the app publishes lessons for the subject. */
export async function CurriculumRoute({ slug }: { slug: CurriculumCopy['slug'] }) {
  const program = programForService(await fetchLiveCatalog(), 'teas-7');
  const subject = program?.subjects.find((entry) => teasSlug(entry.name) === slug);
  if (!program || !subject) notFound();

  const [curriculum, offers] = await Promise.all([fetchCurriculum(PROGRAM, subject.slug), fetchPracticeList()]);
  if (!curriculum || !curriculum.units.some((unit) => unit.lessons.length > 0)) notFound();
  const offered = offers.find((entry) => entry.slug === PROGRAM)?.subjects.some((entry) => entry.slug === subject.slug);
  const set = offered ? await fetchPracticeSet(PROGRAM, subject.slug) : null;
  const copy = CURRICULA[slug];

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'ATI TEAS 7', path: '/pre-nursing/teas-7' },
          { name: `${copy.name} curriculum`, path: `/pre-nursing/teas-7/${slug}-curriculum` },
        ]}
      />
      <CurriculumPageView copy={copy} curriculum={curriculum} practiceCount={set?.question_count ?? null} sold={program.plans.length > 0} />
    </>
  );
}
