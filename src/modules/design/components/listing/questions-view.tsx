import Link from 'next/link';
import type { LiveCatalog } from '@/modules/catalog/types';
import { routes } from '@/modules/core/lib/routes';
import { EXAM_PAGES, type ExamKey } from '../../lib/exams';
import { isReleased } from '../../lib/released';
import { FioSection } from '../fio-section';
import { ExamCards } from './exam-cards';
import { PageShell } from './page-shell';

const EVERY_EXAM: readonly ExamKey[] = ['teas', 'hesi', 'nclex'];

export function QuestionsView({ catalog }: { catalog: LiveCatalog | null }) {
  const sample = EVERY_EXAM.map((key) => EXAM_PAGES[key]).find((page) => isReleased(catalog, page.service)) ?? EXAM_PAGES.teas;
  const diagnostic = (
    <Link className="btn" href={routes.freeDiagnostic}>Take the free diagnostic</Link>
  );

  return (
    <PageShell
      crumb="Practice questions"
      title="Stop hunting single answers."
      accent="Master the questions."
      lead="The FIO™ method is PrepFio’s approach to breaking down questions that require reasoning. Understand what’s being asked, recognize the clues, and choose the best-supported answer."
      actions={diagnostic}
      closing={{
        title: <>Ready to figure it out<span>?</span></>,
        text: sample.closing,
        action: <Link className="btn yellow" href={routes.freeDiagnostic}>Start preparing</Link>,
      }}
    >
      <FioSection intro={sample.quizIntro} quiz={sample.quiz} />
      <ExamCards catalog={catalog} exams={EVERY_EXAM} />
    </PageShell>
  );
}
