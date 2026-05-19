import type { Metadata } from 'next';
import { ShieldCheck, Clock, MapPin, Ban, Camera, Mail } from 'lucide-react';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { BreadcrumbJsonLd } from '@/modules/seo/components/json-ld';
import { ExamHero } from '@/modules/exams/components/sections/exam-hero';
import { ExamFacts } from '@/modules/exams/components/sections/exam-facts';
import { HowCatWorks } from '@/modules/exams/components/sections/how-cat-works';
import { TestDayInfo } from '@/modules/exams/components/sections/test-day-info';
import { SubExamGrid } from '@/modules/exams/components/sections/sub-exam-grid';
import { FinalCta } from '@/modules/landing/components/sections/final-cta';

const PATH = '/exams/nclex';

export const metadata: Metadata = buildMetadata({
  title: 'NCLEX — RN & PN Licensure Exam',
  description:
    'The NCLEX explained: computer-adaptive format, NCSBN test plans, test-day logistics, and the difference between NCLEX-RN and NCLEX-PN. Pick yours.',
  path: PATH,
});

export default function NclexHubPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Exams', path: '/exams' },
          { name: 'NCLEX', path: PATH },
        ]}
      />

      <ExamHero
        eyebrow="NCLEX-RN · NCLEX-PN"
        h1="The NCLEX."
        h1Accent="Two versions, one outcome: your license."
        lead="The NCLEX is what stands between a nursing degree and the right to practice. NCLEX-RN is for registered nurses (ADN, BSN). NCLEX-PN is for practical/vocational nurses (LPN, LVN). Same computer-adaptive format. Different scope of practice tested."
      />

      <ExamFacts
        facts={[
          { label: 'Format', value: 'Computer-Adaptive (CAT)' },
          { label: 'Items', value: '75–205' },
          { label: 'Max time', value: '5 hours' },
          { label: 'Result', value: 'Pass / Fail' },
        ]}
      />

      <SubExamGrid
        headline="Pick your NCLEX."
        subline="Different exam, different audience, different content blueprint. The format below is what they share — everything else is on the version-specific pages."
        cards={[
          {
            eyebrow: 'For ADN / BSN grads',
            title: 'NCLEX-RN',
            description:
              'You finished an ADN or BSN program. NCLEX-RN is the licensure exam that lets you register and practice as an RN.',
            href: '/exams/nclex/rn',
            bullets: [
              'Broader clinical scope than PN',
              '75–145 items · NCSBN RN test plan',
              '~85% first-time pass rate (NCSBN, recent years)',
            ],
          },
          {
            eyebrow: 'For LPN / LVN candidates',
            title: 'NCLEX-PN',
            description:
              'You finished a practical or vocational nursing program. NCLEX-PN is your licensure exam.',
            href: '/exams/nclex/pn',
            bullets: [
              'Direct patient care under RN/MD supervision',
              '85–205 items · NCSBN PN test plan',
              'Less management-of-care, more bedside emphasis',
            ],
          },
        ]}
      />

      <HowCatWorks examName="NCLEX" minItems={75} maxItems={205} maxHours={5} />

      <TestDayInfo
        headline="What test day looks like — RN or PN, same process."
        subline="Pearson VUE runs every NCLEX. The check-in routine and rules are identical regardless of which version you're sitting."
        items={[
          {
            icon: ShieldCheck,
            title: 'Acceptable ID',
            detail:
              'One government-issued photo ID required. First and last name must match your NCLEX registration exactly.',
          },
          {
            icon: Clock,
            title: 'Up to 5 hours',
            detail:
              'Two optional breaks: one offered after item 60, another after item 120. Break time counts toward the 5-hour limit.',
          },
          {
            icon: MapPin,
            title: 'Pearson VUE test center',
            detail:
              'Locate your nearest authorized center when scheduling. Arrive 30 minutes early for biometric check-in.',
          },
          {
            icon: Ban,
            title: 'Nothing personal',
            detail:
              'No phones, smart watches, food, hats, bags, or notes. Lockers provided. Tissues and earplugs supplied at the desk.',
          },
          {
            icon: Camera,
            title: 'Biometric check-in',
            detail:
              'Photo and palm-vein scan at every entry. Same scan when returning from a break — it confirms you didn’t swap.',
          },
          {
            icon: Mail,
            title: 'Results in 6 weeks',
            detail:
              'Official results from your state Board of Nursing within 6 weeks. Some states offer Quick Results in 48 hours for a $7.95 fee.',
          },
        ]}
      />

      <FinalCta />
    </>
  );
}
