import type { Metadata } from 'next';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { BreadcrumbJsonLd } from '@/modules/seo/components/json-ld';
import { ExamHero } from '@/modules/exams/components/sections/exam-hero';
import { SubExamGrid } from '@/modules/exams/components/sections/sub-exam-grid';
import { FinalCta } from '@/modules/landing/components/sections/final-cta';

export const metadata: Metadata = buildMetadata({
  title: 'HESI — A2 Admission + Exit Predictor',
  description:
    'Two HESI exams nursing students sit. HESI A2 to get in. HESI Exit to validate NCLEX-readiness. Which one are you taking?',
  path: '/exams/hesi',
});

export default function HesiHubPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Exams', path: '/exams' },
          { name: 'HESI', path: '/exams/hesi' },
        ]}
      />
      <ExamHero
        eyebrow="HESI A2 · HESI Exit"
        h1="There are two HESIs."
        h1Accent="They're not the same exam."
        lead="The HESI A2 is an admission test for nursing school — same family of exams as the TEAS. The HESI Exit is a final-semester predictor your nursing program uses to decide if you're NCLEX-ready. Different audience, different stakes."
      />
      <SubExamGrid
        headline="Which HESI are you sitting?"
        subline="Pick the right one — they don't overlap much."
        cards={[
          {
            eyebrow: 'Before nursing school',
            title: 'HESI A2',
            description:
              'Admission test. Reading, Math, Science, Grammar, Vocabulary, plus Critical Thinking and Personality at some schools.',
            href: '/exams/hesi/a2',
            bullets: [
              '8 possible subjects (your school picks)',
              'School sets the passing score',
              'One of two main admission options (with TEAS)',
            ],
          },
          {
            eyebrow: 'Final semester of nursing school',
            title: 'HESI Exit (E²)',
            description:
              'Used by most BSN programs to predict NCLEX-RN performance. A high HESI Exit score is one of the strongest correlates with first-try NCLEX pass.',
            href: '/exams/hesi/exit',
            bullets: [
              '150 questions, NCLEX-style',
              'Strong NCLEX-RN pass correlation',
              'Some schools require a minimum to graduate',
            ],
          },
        ]}
      />
      <FinalCta />
    </>
  );
}
