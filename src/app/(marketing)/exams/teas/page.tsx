import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { fetchCourseBySlug } from '@/modules/courses/lib/api-client';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { ExamHero } from '@/modules/exams/components/sections/exam-hero';
import { ExamFacts } from '@/modules/exams/components/sections/exam-facts';
import { CourseSocialProofBar } from '@/modules/courses/components/sections/course-social-proof-bar';
import { CourseVideoEmbed } from '@/modules/courses/components/sections/course-video-embed';
import { CourseGuaranteeBadge } from '@/modules/courses/components/sections/course-guarantee-badge';
import { CoursePricingTiers } from '@/modules/courses/components/sections/course-pricing-tiers';
import { CourseComparisonTable } from '@/modules/courses/components/sections/course-comparison-table';
import { CourseInstructorProfiles } from '@/modules/courses/components/sections/course-instructor-profiles';
import { CourseBeforeAfterCaseStudies } from '@/modules/courses/components/sections/course-before-after-case-studies';
import { CourseFaq } from '@/modules/courses/components/sections/course-faq';
import { CoursePageEphemera } from '@/modules/courses/components/sections/course-page-ephemera';

const COURSE_SLUG = 'teas-7' as const;
const PATH = '/exams/teas';

export const metadata: Metadata = buildMetadata({
  title: 'ATI TEAS 7 — Nursing School Entrance Exam',
  description:
    'TEAS 7 explained: sections, scoring, what schools want, and how to prep for the most common nursing-school admission test.',
  path: PATH,
});

export default async function TeasExamPage() {
  const course = await fetchCourseBySlug(COURSE_SLUG);
  if (!course) notFound();

  return (
    <>
      <ExamHero
        eyebrow="ATI TEAS 7"
        h1="The entrance exam"
        h1Accent="that decides where you go to nursing school."
        lead="Reading, Math, Science, English. The TEAS 7 is the single most common admission test for US nursing programs — and the gap between a 65 and a 75 is the gap between waitlist and acceptance at most schools."
      />
      <ExamFacts
        facts={[
          { label: 'Items', value: '170 questions' },
          { label: 'Time', value: '209 min' },
          { label: 'Sections', value: 'Reading · Math · Science · English' },
          { label: 'Scoring', value: '0–100 (school sets cut)' },
        ]}
      />
      <CourseSocialProofBar proof={course.socialProof} />
      {course.hero.heroVideoUrl && course.hero.heroVideoPoster ? (
        <CourseVideoEmbed
          url={course.hero.heroVideoUrl}
          posterSrc={course.hero.heroVideoPoster}
          title={course.title}
        />
      ) : null}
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
          { name: 'TEAS', path: PATH },
        ]}
      />
    </>
  );
}
