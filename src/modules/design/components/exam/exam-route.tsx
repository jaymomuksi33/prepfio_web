import { notFound } from 'next/navigation';
import { fetchLiveCatalog } from '@/modules/catalog/lib/api-client';
import { programForService } from '@/modules/courses/lib/service-availability';
import { DiagnosticPromo } from '@/modules/diagnostic/components/diagnostic-promo';
import { fetchPracticeList } from '@/modules/practice/lib/api-client';
import { BreadcrumbJsonLd, ExamCourseJsonLd } from '@/modules/seo/components/json-ld';
import { EXAM_PAGES, type ExamKey } from '../../lib/exams';
import { fetchMarketingProof } from '../../lib/proof-client';
import { isReleased } from '../../lib/released';
import { ExamPageView } from './exam-page';

/** An exam page, which exists only while the app has published its program. */
export async function ExamRoute({ exam }: { exam: ExamKey }) {
  const page = EXAM_PAGES[exam];
  const [catalog, practice, proof] = await Promise.all([fetchLiveCatalog(), fetchPracticeList(), fetchMarketingProof()]);
  if (!isReleased(catalog, page.service)) notFound();
  const program = programForService(catalog, page.service);
  const offered = practice.find((entry) => entry.slug === page.programSlug && entry.subjects.length > 0) ?? null;

  return (
    <>
      <ExamCourseJsonLd
        name={`${page.name} Prep`}
        description={page.metaDescription}
        path={page.path}
        offers={(program?.plans ?? []).map((plan) => ({ name: plan.name, price: plan.price, url: plan.checkout_url }))}
      />
      <BreadcrumbJsonLd items={[{ name: 'Home', path: '/' }, { name: page.name, path: page.path }]} />
      <ExamPageView
        page={page}
        program={program}
        practice={offered}
        proof={proof}
        afterQuiz={exam === 'teas' ? <DiagnosticPromo programSlug={page.programSlug} /> : null}
      />
    </>
  );
}
