import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ShieldCheck, Clock, MapPin, Ban, Camera, Mail } from 'lucide-react';
import { fetchCourseBySlug } from '@/modules/courses/lib/api-client';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { ExamHero } from '@/modules/exams/components/sections/exam-hero';
import { ExamPassFeed } from '@/modules/exams/components/sections/exam-pass-feed';
import { AreYouOnRightPage } from '@/modules/exams/components/sections/are-you-on-right-page';
import { ExamFacts } from '@/modules/exams/components/sections/exam-facts';
import { ExamBlueprint } from '@/modules/exams/components/sections/exam-blueprint';
import { SampleQuestion } from '@/modules/exams/components/sections/sample-question';
import { HowCatWorks } from '@/modules/exams/components/sections/how-cat-works';
import { TestDayInfo } from '@/modules/exams/components/sections/test-day-info';
import { StudentResults } from '@/modules/exams/components/sections/student-results';
import { InstructorGrid } from '@/modules/exams/components/sections/instructor-grid';
import { PrepOfferTeaser } from '@/modules/exams/components/sections/prep-offer-teaser';
import { ExamPageEphemera } from '@/modules/exams/components/sections/exam-page-ephemera';
import { CourseFaq } from '@/modules/courses/components/sections/course-faq';
import { FinalCta } from '@/modules/landing/components/sections/final-cta';

const COURSE_SLUG = 'nclex-pn' as const;
const PATH = '/exams/nclex/pn';

export const metadata: Metadata = buildMetadata({
  title: 'NCLEX-PN — LPN / LVN Licensure Exam',
  description:
    'The NCLEX-PN explained for LPN and LVN candidates: CAT format, NCSBN PN test plan, pass standard, test-day logistics, and how to prepare for free.',
  path: PATH,
});

export default async function NclexPnExamPage() {
  const course = await fetchCourseBySlug(COURSE_SLUG);
  if (!course) notFound();

  return (
    <>
      <ExamHero
        eyebrow="NCLEX-PN · For LPN / LVN candidates"
        h1="The licensure exam"
        h1Accent="for practical and vocational nurses."
        lead="Different exam, different scope, different career. The NCLEX-PN is the licensure exam for practical and vocational nurses — LPN and LVN candidates. Direct bedside care, working under RN/MD supervision, with a test plan that emphasizes patient comfort, infection control, and supervised care over management. NurseAce's PN track is built ground-up for PN candidates — not a stripped-down RN bank."
        image={{
          src: '/images/exams/teas.png',
          alt: 'NurseAce LPN student in scrubs holding her exam result card',
        }}
      />

      <ExamPassFeed
        events={[
          { name: 'Jordan', city: 'Tampa, FL', outcome: 'passed NCLEX-PN in 85 questions', time: '5 min ago' },
          { name: 'Maya', city: 'Cleveland, OH', outcome: 'passed NCLEX-PN first try', time: '12 min ago' },
          { name: 'Devon', city: 'San Diego, CA', outcome: 'passed NCLEX-PN first try', time: '21 min ago' },
          { name: 'Sara', city: 'Denver, CO', outcome: 'LPN license in hand — bridging to RN next', time: '32 min ago' },
        ]}
      />

      <AreYouOnRightPage
        headline="Bridging from LPN to RN?"
        body="If you finished an ADN or BSN program, you're sitting the NCLEX-RN — not the PN."
        link={{ label: 'Switch to NCLEX-RN', href: '/exams/nclex/rn' }}
      />

      <ExamFacts
        facts={[
          { label: 'Format', value: 'CAT' },
          { label: 'Items', value: '85–205' },
          { label: 'Time', value: '5h max' },
          { label: 'Pass rate', value: '~84% first-try' },
        ]}
      />

      <ExamBlueprint
        source="NCSBN 2023 NCLEX-PN Test Plan"
        headline="What the NCLEX-PN actually tests."
        subline="The PN test plan is its own document — different category weights and a different emphasis from the RN test plan. Coordinated Care replaces Management of Care, reflecting the LPN/LVN scope of practice."
        categories={[
          {
            name: 'Safe and Effective Care Environment',
            weight: '28–40%',
            subcategories: [
              { name: 'Coordinated Care', weight: '18–24%' },
              { name: 'Safety and Infection Control', weight: '10–16%' },
            ],
          },
          { name: 'Health Promotion and Maintenance', weight: '6–12%' },
          { name: 'Psychosocial Integrity', weight: '9–15%' },
          {
            name: 'Physiological Integrity',
            weight: '33–57%',
            subcategories: [
              { name: 'Basic Care and Comfort', weight: '7–13%' },
              { name: 'Pharmacological Therapies', weight: '10–16%' },
              { name: 'Reduction of Risk Potential', weight: '9–15%' },
              { name: 'Physiological Adaptation', weight: '7–13%' },
            ],
          },
        ]}
      />

      <SampleQuestion
        examCode="NCLEX-PN"
        category="Safety and Infection Control"
        itemType="Select All That Apply"
        headline="Try a real-format item."
        subline="One of 1,800+ PN-specific items in the NurseAce bank — written to the NCSBN PN test plan."
        stem="The LPN/LVN is assigned to a client newly admitted with active pulmonary tuberculosis. Which actions are essential for safe care? Select all that apply."
        options={[
          { text: 'Place client in a single room with negative-pressure airflow', correct: true },
          { text: 'Wear an N95 respirator when entering the room', correct: true },
          { text: 'Provide a regular surgical mask for visitors entering the room', correct: false },
          { text: 'Keep the room door closed at all times', correct: true },
          { text: 'Administer prescribed isoniazid and rifampin as ordered', correct: true },
        ]}
        rationale="Active pulmonary TB requires airborne precautions: negative-pressure single room, door closed, and N95 respirator for any staff or visitor entering. A regular surgical mask is NOT adequate against airborne pathogens — visitors also require N95 or fit-tested equivalent. Isoniazid + rifampin (part of the RIPE protocol) is standard first-line treatment."
      />

      <HowCatWorks examName="NCLEX-PN" minItems={85} maxItems={205} maxHours={5} />

      <TestDayInfo
        headline="What test day actually looks like."
        subline="Pearson VUE runs every NCLEX — RN and PN alike. Here's what you'll walk into."
        items={[
          { icon: ShieldCheck, title: 'Acceptable ID', detail: 'One government-issued photo ID required. First and last name must match your NCLEX-PN registration exactly.' },
          { icon: Clock, title: 'Up to 5 hours', detail: 'Two optional breaks: one offered after item 60, another after item 120. Break time counts toward the 5-hour limit.' },
          { icon: MapPin, title: 'Pearson VUE test center', detail: 'Locate your nearest authorized center when scheduling. Arrive 30 minutes early for biometric check-in.' },
          { icon: Ban, title: 'Nothing personal', detail: 'No phones, smart watches, food, hats, bags, or notes. Lockers provided. Tissues and earplugs supplied at the desk.' },
          { icon: Camera, title: 'Biometric check-in', detail: 'Photo and palm-vein scan at every entry. Same scan when returning from a break — it confirms you didn’t swap.' },
          { icon: Mail, title: 'Results in 6 weeks', detail: 'Official results from your state Board of Nursing within 6 weeks. Some states offer Quick Results in 48 hours for a $7.95 fee.' },
        ]}
      />

      <StudentResults
        headline="Real LPNs and LVNs. Real first-try PN passes."
        subline="Every story below is a NurseAce student who passed their NCLEX-PN on the first attempt."
        outcomeLabel="Passed first try"
        students={course.caseStudies}
      />

      <InstructorGrid
        headline="Taught by PN-experienced nurses."
        subline="Every NurseAce PN instructor has clinical experience in long-term, sub-acute, or supervised-care settings — exactly the scope the PN test plan emphasizes."
        instructors={course.instructors}
        featureFirst
      />

      <PrepOfferTeaser
        examName="NCLEX-PN"
        freeFeatures={[
          'Study notes across all 8 PN test-plan categories',
          '100+ PN-specific practice questions with rationales',
          'NGN item-type tutorial (case studies, bow-tie, matrix)',
          'Pass-likelihood estimate after your first 50 questions',
        ]}
        paidFeatures={[
          '1,800+ PN-specific NGN-aligned questions with video rationales',
          'Full CAT simulator built on the NCSBN PN test plan',
          'Adaptive pass prediction (the 95% confidence forecast)',
          'Triple Pass Guarantee — refund + extend + 1:1 coaching',
        ]}
      />

      <CourseFaq items={course.faq} />

      <FinalCta />

      <ExamPageEphemera
        course={course}
        path={PATH}
        breadcrumbs={[
          { name: 'Exams', path: '/exams' },
          { name: 'NCLEX', path: '/exams/nclex' },
          { name: 'NCLEX-PN', path: PATH },
        ]}
      />
    </>
  );
}
