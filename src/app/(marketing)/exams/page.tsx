import type { Metadata } from 'next';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { BreadcrumbJsonLd } from '@/modules/seo/components/json-ld';
import { ExamHero } from '@/modules/exams/components/sections/exam-hero';
import { SubExamGrid } from '@/modules/exams/components/sections/sub-exam-grid';
import { FinalCta } from '@/modules/landing/components/sections/final-cta';

export const metadata: Metadata = buildMetadata({
  title: 'Nursing Exams — NCLEX, TEAS, HESI, NP Boards, CCRN',
  description:
    'Every exam you might sit on the way to and through a nursing career. Pick yours and start free.',
  path: '/exams',
});

export default function ExamsHubPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Exams', path: '/exams' },
        ]}
      />
      <ExamHero
        eyebrow="Every exam, one prep system"
        h1="Pick your exam."
        h1Accent="Start free."
        lead="Pre-nursing, NCLEX, HESI, NP boards, or CCRN — find the exam you're taking and see exactly how NurseAce prepares you for it. Free study notes + practice questions when you sign up."
      />
      <SubExamGrid
        headline="Find your exam"
        subline="Every NurseAce-supported exam, with free prep baked in."
        cards={[
          {
            eyebrow: 'Pre-nursing entrance',
            title: 'TEAS 7',
            description:
              'The most common admission test for US nursing programs. Reading, math, science, English.',
            href: '/exams/teas',
            bullets: ['170 questions · 209 minutes', 'Scored 0–100, schools set their own cut'],
          },
          {
            eyebrow: 'Entrance + Exit predictor',
            title: 'HESI',
            description:
              'HESI A2 is an admission test. HESI Exit is the final-semester NCLEX predictor most BSN programs require.',
            href: '/exams/hesi',
            bullets: ['HESI A2 — 8 subjects', 'HESI Exit — used by most BSN programs'],
          },
          {
            eyebrow: 'Licensure',
            title: 'NCLEX',
            description:
              'The licensure exam every US nurse takes. Two versions: NCLEX-RN and NCLEX-PN.',
            href: '/exams/nclex',
            bullets: ['NCLEX-RN — for ADN/BSN grads', 'NCLEX-PN — for LPN/LVN candidates'],
          },
          {
            eyebrow: 'Advanced practice · Family',
            title: 'FNP Boards',
            description:
              'Family Nurse Practitioner certification — broadest primary care scope. Two boards: AANP or ANCC.',
            href: '/exams/fnp',
            bullets: ['AANP — clinical-application focus', 'ANCC — clinical + research/policy'],
          },
          {
            eyebrow: 'Advanced practice · Adult-Gero',
            title: 'AGNP Boards',
            description:
              'Adult-Gerontology NP certification. For NPs specializing in adults and older adults.',
            href: '/exams/agnp',
            bullets: ['AANP A-GNP · ANCC AGPCNP-BC', 'Primary or acute care tracks'],
          },
          {
            eyebrow: 'Advanced practice · Mental health',
            title: 'PMHNP Boards',
            description:
              'Psychiatric-Mental Health NP certification. For NPs working across the mental health spectrum.',
            href: '/exams/pmhnp',
            bullets: ['ANCC PMHNP-BC (only board)', 'Across the lifespan'],
          },
          {
            eyebrow: 'Specialty certification',
            title: 'CCRN',
            description:
              'Adult Critical Care RN certification from AACN. For nurses working in adult ICU settings.',
            href: '/exams/ccrn',
            bullets: ['150 questions · 3 hours', 'AACN — most-recognized critical-care cert'],
          },
        ]}
      />
      <FinalCta />
    </>
  );
}
