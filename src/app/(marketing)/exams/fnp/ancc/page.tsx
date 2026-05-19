import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { fetchCourseBySlug } from '@/modules/courses/lib/api-client';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { ExamHero } from '@/modules/exams/components/sections/exam-hero';
import { ExamFacts } from '@/modules/exams/components/sections/exam-facts';
import { CourseSocialProofBar } from '@/modules/courses/components/sections/course-social-proof-bar';
import { CourseGuaranteeBadge } from '@/modules/courses/components/sections/course-guarantee-badge';
import { CoursePricingTiers } from '@/modules/courses/components/sections/course-pricing-tiers';
import { CourseComparisonTable } from '@/modules/courses/components/sections/course-comparison-table';
import { CourseInstructorProfiles } from '@/modules/courses/components/sections/course-instructor-profiles';
import { CourseBeforeAfterCaseStudies } from '@/modules/courses/components/sections/course-before-after-case-studies';
import { CourseFaq } from '@/modules/courses/components/sections/course-faq';
import { CoursePageEphemera } from '@/modules/courses/components/sections/course-page-ephemera';

const COURSE_SLUG = 'fnp' as const;
const PATH = '/exams/fnp/ancc';

export const metadata: Metadata = buildMetadata({
  title: 'ANCC FNP-BC — Family Nurse Practitioner Boards',
  description:
    'ANCC FNP-BC explained: clinical plus research, theory, and policy. Format, blueprint, and prep.',
  path: PATH,
});

export default async function FnpAnccExamPage() {
  const course = await fetchCourseBySlug(COURSE_SLUG);
  if (!course) notFound();

  return (
    <>
      <ExamHero
        eyebrow="ANCC · FNP-BC"
        h1="Clinical, plus everything else"
        h1Accent="around the clinic."
        lead="The ANCC FNP-BC tests clinical AND the surround: research methodology, theoretical frameworks, professional issues, policy. Broader exam, broader prep. If you like context with your cases, ANCC is yours."
      />
      <ExamFacts
        facts={[
          { label: 'Items', value: '175 (150 scored)' },
          { label: 'Time', value: '3.5 hours' },
          { label: 'Focus', value: 'Clinical + non-clinical' },
          { label: 'Pass rate', value: '~83% recent cycle' },
        ]}
      />
      <CourseSocialProofBar proof={course.socialProof} />
      <section className="section">
        <div className="container max-w-5xl">
          <CourseGuaranteeBadge guarantee={course.guarantee} placement="pricing" />
        </div>
      </section>
      <CoursePricingTiers tiers={course.pricingTiers} guarantee={course.guarantee} />
      <CourseComparisonTable tiers={course.pricingTiers} rows={course.comparisonRows} />
      <CourseInstructorProfiles instructors={course.instructors} />
      <CourseBeforeAfterCaseStudies caseStudies={course.caseStudies} />
      <CourseFaq items={course.faq} />
      <CoursePageEphemera
        course={course}
        path={PATH}
        breadcrumbs={[
          { name: 'Exams', path: '/exams' },
          { name: 'FNP', path: '/exams/fnp' },
          { name: 'ANCC', path: PATH },
        ]}
      />
    </>
  );
}
