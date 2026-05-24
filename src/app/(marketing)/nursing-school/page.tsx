import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { fetchCourseBySlug } from '@/modules/courses/lib/api-client';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { CoursePageTint } from '@/modules/courses/components/page-tint';
import { CourseHero } from '@/modules/courses/components/sections/course-hero';
import { CourseNursingHeroChart } from '@/modules/courses/components/sections/course-nursing-hero-chart';
import { CourseSocialProofBar } from '@/modules/courses/components/sections/course-social-proof-bar';
import { CourseVideoEmbed } from '@/modules/courses/components/sections/course-video-embed';
import { CourseCurriculumNavigator } from '@/modules/courses/components/sections/course-curriculum-navigator';
import { CourseNursingWhyPrepare } from '@/modules/courses/components/sections/course-nursing-why-prepare';
import { CourseNursingHowItWorks } from '@/modules/courses/components/sections/course-nursing-how-it-works';
import { CourseNursingWhoFor } from '@/modules/courses/components/sections/course-nursing-who-for';
import { CourseNursingFeatureGrid } from '@/modules/courses/components/sections/course-nursing-feature-grid';
import { CourseNursingSelfPaced } from '@/modules/courses/components/sections/course-nursing-self-paced';
import { CourseAuthorship } from '@/modules/courses/components/sections/course-authorship';
import { CoursePricingTiers } from '@/modules/courses/components/sections/course-pricing-tiers';
import { CourseComparisonTable } from '@/modules/courses/components/sections/course-comparison-table';
import { CourseInstructorProfiles } from '@/modules/courses/components/sections/course-instructor-profiles';
import { CourseBeforeAfterCaseStudies } from '@/modules/courses/components/sections/course-before-after-case-studies';
import { CourseNursingTestimonials } from '@/modules/courses/components/sections/course-nursing-testimonials';
import { CourseRetakeCost } from '@/modules/courses/components/sections/course-retake-cost';
import { CourseGuaranteeBadge } from '@/modules/courses/components/sections/course-guarantee-badge';
import { CourseFaq } from '@/modules/courses/components/sections/course-faq';
import { CoursePageEphemera } from '@/modules/courses/components/sections/course-page-ephemera';
import { ExamPassFeed } from '@/modules/exams/components/sections/exam-pass-feed';
import { FinalCta } from '@/modules/landing/components/sections/final-cta';

const SLUG = 'nursing-school' as const;
const PATH = '/nursing-school';

export async function generateMetadata(): Promise<Metadata> {
  const course = await fetchCourseBySlug(SLUG);
  if (!course) return {};
  return buildMetadata({
    title: course.title,
    description: course.metaDescription,
    path: PATH,
  });
}

/**
 * Nursing School landing page.
 *
 * Page personality: "in-school survival + GPA lift." The defining
 * value prop is that Testavia is the student's subject-by-subject
 * companion DURING nursing school — not before (pre-nursing) and not
 * after (NCLEX). So the visual vocabulary borrows from the documents
 * nursing students actually live with: care plans, clinical rotations,
 * shift assignments, and grade transcripts.
 *
 * Distinctive treatments vs other exam pages:
 * - Hero visual is a GPA-trajectory line chart, not a portrait or counter
 * - Why-Prepare uses nursing care-plan format cards
 * - How-It-Works uses clinical-rotation cards with competency chips
 * - Who-For uses clinical shift-assignment sheets
 * - Curriculum-Navigator stays as the signature anchor (already strong)
 * - Color tint is cyan via `course.color: 'cyan'`
 */
export default async function NursingSchoolPage() {
  const course = await fetchCourseBySlug(SLUG);
  if (!course) notFound();

  return (
    <CoursePageTint color={course.color}>
      <CourseHero
        hero={course.hero}
        statsStrip={course.statsStrip}
        guarantee={course.guarantee}
        visualSlot={<CourseNursingHeroChart />}
      />
      <CourseSocialProofBar proof={course.socialProof} />
      {course.passFeedEvents ? <ExamPassFeed events={course.passFeedEvents} /> : null}

      {/* SIGNATURE SECTION — the curriculum navigator is already nursing-
          school's defining UX. Place high so visitors see the 16-subject
          modular library before any pitch. */}
      {course.curriculum ? (
        <CourseCurriculumNavigator sections={course.curriculum} />
      ) : null}

      {course.hero.heroVideoUrl && course.hero.heroVideoPoster ? (
        <CourseVideoEmbed
          url={course.hero.heroVideoUrl}
          posterSrc={course.hero.heroVideoPoster}
          title={course.title}
        />
      ) : null}
      {course.whyChoose ? (
        <CourseNursingWhyPrepare section={course.whyChoose} />
      ) : null}
      {course.howItWorks ? (
        <CourseNursingHowItWorks section={course.howItWorks} />
      ) : null}
      {course.whoFor ? <CourseNursingWhoFor whoFor={course.whoFor} /> : null}
      {course.featureGrid ? (
        <CourseNursingFeatureGrid featureGrid={course.featureGrid} />
      ) : null}
      <CourseNursingSelfPaced />
      {course.guarantee ? (
        <section className="section">
          <div className="container max-w-5xl">
            <CourseGuaranteeBadge guarantee={course.guarantee} placement="pricing" />
          </div>
        </section>
      ) : null}
      <CoursePricingTiers tiers={course.pricingTiers} guarantee={course.guarantee} />
      <CourseComparisonTable tiers={course.pricingTiers} rows={course.comparisonRows} />
      {course.authorship ? <CourseAuthorship {...course.authorship} /> : null}
      <CourseInstructorProfiles
        instructors={course.instructors}
        headline="Taught by faculty who teach this stuff for a living."
        subline="Every video is recorded by a DNP, MSN, or PhD nursing educator with active clinical practice. No content farm, no overworked single author — a 12-person faculty bench that updates the curriculum every 12 months."
      />
      <CourseBeforeAfterCaseStudies caseStudies={course.caseStudies} />
      {course.testimonialsBlock ? (
        <CourseNursingTestimonials section={course.testimonialsBlock} />
      ) : null}
      {course.retakeCost ? <CourseRetakeCost section={course.retakeCost} /> : null}
      <CourseFaq items={course.faq} />
      <FinalCta />
      <CoursePageEphemera
        course={course}
        path={PATH}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Nursing School', path: PATH },
        ]}
      />
    </CoursePageTint>
  );
}
