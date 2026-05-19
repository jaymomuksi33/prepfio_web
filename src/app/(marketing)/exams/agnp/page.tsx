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

const COURSE_SLUG = 'agnp' as const;
const PATH = '/exams/agnp';

export const metadata: Metadata = buildMetadata({
  title: 'AGNP Boards — Adult-Gerontology NP Certification',
  description:
    'AGNP board exams (AANP & ANCC) explained: scope, format, blueprint, and prep.',
  path: PATH,
});

export default async function AgnpExamPage() {
  const course = await fetchCourseBySlug(COURSE_SLUG);
  if (!course) notFound();

  return (
    <>
      <ExamHero
        eyebrow="AGNP — Adult-Gerontology NP"
        h1="The boards for nurses"
        h1Accent="who specialize in adults."
        lead="AGNP-certified NPs care for adults and older adults across the lifespan — from young adulthood to end of life. Both AANP (A-GNP) and ANCC (AGPCNP-BC) certify. NurseAce preps you for either board."
      />
      <ExamFacts
        facts={[
          { label: 'Boards', value: 'AANP · ANCC' },
          { label: 'Items', value: '150–175' },
          { label: 'Time', value: '3–3.5 hours' },
          { label: 'Scope', value: 'Adult & older-adult primary care' },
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
          { name: 'AGNP', path: PATH },
        ]}
      />
    </>
  );
}
