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

const COURSE_SLUG = 'hesi-a2' as const;
const PATH = '/exams/hesi/a2';

export const metadata: Metadata = buildMetadata({
  title: 'HESI A2 — Nursing School Admission Test',
  description:
    'HESI A2 explained: 8 subjects, scoring, what schools want, and how to prep.',
  path: PATH,
});

export default async function HesiA2ExamPage() {
  const course = await fetchCourseBySlug(COURSE_SLUG);
  if (!course) notFound();

  return (
    <>
      <ExamHero
        eyebrow="HESI A2"
        h1="The admission test"
        h1Accent="for getting into nursing school."
        lead="Up to 8 subjects, depending on your school. Most candidates only take 4–6. The cut score is set by the program — competitive schools want 80+, less competitive 70+. Prep the subjects YOUR school actually requires."
      />
      <ExamFacts
        facts={[
          { label: 'Subjects', value: 'Up to 8' },
          { label: 'Items', value: '~25–55 per subject' },
          { label: 'Time', value: 'Subject-specific' },
          { label: 'Passing', value: 'Set by school' },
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
          { name: 'HESI', path: '/exams/hesi' },
          { name: 'HESI A2', path: PATH },
        ]}
      />
    </>
  );
}
