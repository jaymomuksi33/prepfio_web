import type { LiveCatalog } from '@/modules/catalog/types';
import { appUrls } from '@/modules/core/lib/routes';
import { programForService } from '@/modules/courses/lib/service-availability';
import { SITE_DESCRIPTION } from '@/modules/seo/lib/site';
import { EXAM_PAGES, type ExamKey } from '../../lib/exams';
import { isReleased } from '../../lib/released';
import { PlanCards } from '../exam/plan-cards';
import { ExamCards } from './exam-cards';
import { Heading, PageShell } from './page-shell';

const EVERY_EXAM: readonly ExamKey[] = ['teas', 'hesi', 'nclex'];
const PRE_NURSING: readonly ExamKey[] = ['teas', 'hesi'];

const getStarted = (
  <a className="btn" href={appUrls.register}>Get started</a>
);
const closing = {
  title: <>Ready to figure it out<span>?</span></>,
  text: 'Build understanding with PrepFio’s exam preparation academy.',
  action: <a className="btn yellow" href={appUrls.register}>Start preparing</a>,
};

export function PricingView({ catalog }: { catalog: LiveCatalog | null }) {
  const onSale = EVERY_EXAM.flatMap((key) => {
    const page = EXAM_PAGES[key];
    const program = isReleased(catalog, page.service) ? programForService(catalog, page.service) : null;

    return program && program.plans.length > 0 ? [{ page, program }] : [];
  });

  return (
    <PageShell crumb="Pricing" title="Choose your time" accent="to prepare." lead={SITE_DESCRIPTION} actions={getStarted} closing={closing}>
      {onSale.map(({ page, program }, index) => (
        <section key={page.key} id={index === 0 ? 'pricing' : undefined} className="section wrap">
          <Heading title={page.name} text={page.pricingText} />
          <PlanCards plans={program.plans} />
          <div className="included">
            <h3>Everything included in every plan.</h3>
            <ul className="checks">
              {page.included.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      ))}
      <ExamCards catalog={catalog} exams={EVERY_EXAM} />
    </PageShell>
  );
}

export function CoursesView({ catalog }: { catalog: LiveCatalog | null }) {
  return (
    <PageShell crumb="Courses" title="Find your" accent="PrepFio prep." lead={SITE_DESCRIPTION} actions={getStarted} closing={closing}>
      <ExamCards catalog={catalog} exams={EVERY_EXAM} />
    </PageShell>
  );
}

export function PreNursingView({ catalog }: { catalog: LiveCatalog | null }) {
  return (
    <PageShell crumb="Pre-nursing" title="Nursing school entrance" accent="exam preparation." lead={SITE_DESCRIPTION} actions={getStarted} closing={closing}>
      <ExamCards catalog={catalog} exams={PRE_NURSING} />
    </PageShell>
  );
}
