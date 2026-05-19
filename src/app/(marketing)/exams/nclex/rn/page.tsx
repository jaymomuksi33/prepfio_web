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

const COURSE_SLUG = 'nclex-rn' as const;
const PATH = '/exams/nclex/rn';

export const metadata: Metadata = buildMetadata({
  title: 'NCLEX-RN — Format, Blueprint, Free Prep',
  description:
    'Everything you need to know about the NCLEX-RN: computer-adaptive format, NCSBN test plan, pass standard, test-day logistics, and how to prepare for free.',
  path: PATH,
});

export default async function NclexRnExamPage() {
  const course = await fetchCourseBySlug(COURSE_SLUG);
  if (!course) notFound();

  return (
    <>
      <ExamHero
        eyebrow="NCLEX-RN"
        h1="The licensure exam"
        h1Accent="for ADN and BSN grads."
        lead="Adaptive. NGN-heavy. Up to 5 hours. The NCLEX-RN doesn't test what you memorized — it tests how you think under pressure. NurseAce trains the thinking, not just the content."
        image={{
          src: '/images/exams/teas.png',
          alt: 'NurseAce student in scrubs holding her exam result card',
        }}
      />

      <ExamPassFeed
        events={[
          { name: 'Amina', city: 'Houston, TX', outcome: 'passed NCLEX-RN in 75 questions', time: '2 min ago' },
          { name: 'Marcus', city: 'Phoenix, AZ', outcome: 'passed NCLEX-RN first try', time: '9 min ago' },
          { name: 'Grace', city: 'Atlanta, GA', outcome: 'passed NCLEX-RN in 82 questions', time: '17 min ago' },
          { name: 'Priya', city: 'Boston, MA', outcome: 'passed NCLEX-RN first try', time: '24 min ago' },
        ]}
      />

      <AreYouOnRightPage
        headline="Sitting NCLEX-PN instead?"
        body="If you finished a practical or vocational nursing program (LPN/LVN), the NCLEX-PN is your exam — not the RN."
        link={{ label: 'Switch to NCLEX-PN', href: '/exams/nclex/pn' }}
      />

      <ExamFacts
        facts={[
          { label: 'Format', value: 'CAT' },
          { label: 'Items', value: '75–145' },
          { label: 'Time', value: '5h max' },
          { label: 'Pass rate', value: '~85% first-try' },
        ]}
      />

      <ExamBlueprint
        source="NCSBN 2023 NCLEX-RN Test Plan"
        headline="What the NCLEX-RN actually tests."
        subline="The NCSBN organizes every question into one of these client-needs categories. The percentage range is the share of YOUR exam each category will represent."
        categories={[
          {
            name: 'Safe and Effective Care Environment',
            weight: '25–37%',
            subcategories: [
              { name: 'Management of Care', weight: '15–21%' },
              { name: 'Safety and Infection Control', weight: '10–16%' },
            ],
          },
          { name: 'Health Promotion and Maintenance', weight: '6–12%' },
          { name: 'Psychosocial Integrity', weight: '6–12%' },
          {
            name: 'Physiological Integrity',
            weight: '38–62%',
            subcategories: [
              { name: 'Basic Care and Comfort', weight: '6–12%' },
              { name: 'Pharmacological and Parenteral Therapies', weight: '13–19%' },
              { name: 'Reduction of Risk Potential', weight: '9–15%' },
              { name: 'Physiological Adaptation', weight: '11–17%' },
            ],
          },
        ]}
      />

      <SampleQuestion
        examCode="NCLEX-RN"
        category="Reduction of Risk Potential"
        itemType="Select All That Apply (NGN)"
        headline="Try a real-format item."
        subline="One of 2,500+ NGN-aligned items in the NurseAce bank. Same item style, same rationale depth."
        stem="The nurse is monitoring a client 6 hours after cardiac catheterization via the right femoral artery. Which findings require immediate intervention? Select all that apply."
        options={[
          { text: 'Cool, pale right foot with weak pedal pulse', correct: true },
          { text: 'Heart rate 78, regular', correct: false },
          { text: '3 cm expanding hematoma at insertion site', correct: true },
          { text: 'BP 110/72 mmHg', correct: false },
          { text: 'Numbness in the right leg with decreased capillary refill', correct: true },
        ]}
        rationale="After femoral catheterization, the priority is detecting bleeding and vascular compromise. A cool, pale foot with weak pulse points to acute limb ischemia. An expanding hematoma signals active bleeding at the access site. Numbness with decreased capillary refill confirms perfusion is impaired. HR 78 and BP 110/72 fall within normal ranges and do not require immediate intervention."
      />

      <HowCatWorks examName="NCLEX-RN" minItems={75} maxItems={145} maxHours={5} />

      <TestDayInfo
        headline="What test day actually looks like."
        subline="Pearson VUE runs every NCLEX. Here's what you'll walk into."
        items={[
          { icon: ShieldCheck, title: 'Acceptable ID', detail: 'One government-issued photo ID required. First and last name must match your NCLEX registration exactly.' },
          { icon: Clock, title: 'Up to 5 hours', detail: 'Two optional breaks: one offered after item 60, another after item 120. Break time counts toward the 5-hour limit.' },
          { icon: MapPin, title: 'Pearson VUE test center', detail: 'Locate your nearest authorized center when scheduling. Arrive 30 minutes early for biometric check-in.' },
          { icon: Ban, title: 'Nothing personal', detail: 'No phones, smart watches, food, hats, bags, or notes. Lockers provided. Tissues and earplugs supplied at the desk.' },
          { icon: Camera, title: 'Biometric check-in', detail: 'Photo and palm-vein scan at every entry. Same scan when returning from a break — it confirms you didn’t swap.' },
          { icon: Mail, title: 'Results in 6 weeks', detail: 'Official results from your state Board of Nursing within 6 weeks. Some states offer Quick Results in 48 hours for a $7.95 fee.' },
        ]}
      />

      <StudentResults
        headline="Real wins. Real first-try passes."
        subline="Every story below is a NurseAce student who passed their NCLEX-RN on the first attempt."
        outcomeLabel="Passed first try"
        students={course.caseStudies}
      />

      <InstructorGrid
        headline="Taught by nurses who've sat the NCLEX."
        subline="Every NurseAce instructor is a US-licensed RN, NP, or critical-care specialist who passed the same exam you're sitting."
        instructors={course.instructors}
        featureFirst
      />

      <PrepOfferTeaser
        examName="NCLEX-RN"
        freeFeatures={[
          'Study notes across all 8 NCSBN test-plan categories',
          '100+ practice questions with rationales',
          'NGN item-type tutorial (case studies, bow-tie, matrix)',
          'Pass-likelihood estimate after your first 50 questions',
        ]}
        paidFeatures={[
          '2,500+ NGN-aligned questions with video rationales',
          'Full CAT simulator that mirrors the real algorithm',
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
          { name: 'NCLEX-RN', path: PATH },
        ]}
      />
    </>
  );
}
