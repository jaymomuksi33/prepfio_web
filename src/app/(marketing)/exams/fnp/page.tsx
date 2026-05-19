import type { Metadata } from 'next';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { BreadcrumbJsonLd } from '@/modules/seo/components/json-ld';
import { ExamHero } from '@/modules/exams/components/sections/exam-hero';
import { SubExamGrid } from '@/modules/exams/components/sections/sub-exam-grid';
import { FinalCta } from '@/modules/landing/components/sections/final-cta';

export const metadata: Metadata = buildMetadata({
  title: 'FNP Board Exams — AANP vs ANCC',
  description:
    'Family Nurse Practitioner certification has two boards: AANP and ANCC. Compare format, focus, and pick the one that fits how you think.',
  path: '/exams/fnp',
});

export default function FnpHubPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Exams', path: '/exams' },
          { name: 'FNP', path: '/exams/fnp' },
        ]}
      />
      <ExamHero
        eyebrow="FNP-C (AANP) · FNP-BC (ANCC)"
        h1="Two boards."
        h1Accent="Same FNP credential."
        lead="AANP gives you the FNP-C. ANCC gives you the FNP-BC. Same scope of practice, same hire-ability — but the exams are different. AANP is heavier on clinical application. ANCC has more research, theory, and policy items. Pick the one that matches how you think."
      />
      <SubExamGrid
        headline="Which FNP board are you sitting?"
        subline="If you haven't picked yet — read both and decide."
        cards={[
          {
            eyebrow: 'Clinical-application focused',
            title: 'AANP — FNP-C',
            description:
              'Issued by AANPCB. 100% clinical scenarios. No theory, no policy, no research-method questions.',
            href: '/exams/fnp/aanp',
            bullets: [
              '150 questions (135 scored)',
              '3 hours',
              'Most clinical-heavy of the two',
            ],
          },
          {
            eyebrow: 'Broader scope',
            title: 'ANCC — FNP-BC',
            description:
              'Issued by ANCC. Clinical PLUS research, theory, and professional issues. Slightly broader exam.',
            href: '/exams/fnp/ancc',
            bullets: [
              '175 questions (150 scored)',
              '3.5 hours',
              'Includes non-clinical content',
            ],
          },
        ]}
      />
      <FinalCta />
    </>
  );
}
