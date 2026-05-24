import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { fetchCourseBySlug } from '@/modules/courses/lib/api-client';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { CoursePageTint } from '@/modules/courses/components/page-tint';
import { CourseHero } from '@/modules/courses/components/sections/course-hero';
import { CourseHeroPortrait } from '@/modules/courses/components/sections/course-hero-portrait';
import { CourseSocialProofBar } from '@/modules/courses/components/sections/course-social-proof-bar';
import { CourseVideoEmbed } from '@/modules/courses/components/sections/course-video-embed';
import { CourseNclexWhoFor } from '@/modules/courses/components/sections/course-nclex-who-for';
import { CourseFeatureGrid } from '@/modules/courses/components/sections/course-feature-grid';
import { CourseNclexWhyPrepare } from '@/modules/courses/components/sections/course-nclex-why-prepare';
import { CourseNclexHowItWorks } from '@/modules/courses/components/sections/course-nclex-how-it-works';
import { CourseSelfPacedAdvantage } from '@/modules/courses/components/sections/course-self-paced-advantage';
import { CourseAuthorship } from '@/modules/courses/components/sections/course-authorship';
import { CoursePricingTiers } from '@/modules/courses/components/sections/course-pricing-tiers';
import { CourseComparisonTable } from '@/modules/courses/components/sections/course-comparison-table';
import { CourseInstructorProfiles } from '@/modules/courses/components/sections/course-instructor-profiles';
import { CourseBeforeAfterCaseStudies } from '@/modules/courses/components/sections/course-before-after-case-studies';
import { CourseTestimonials } from '@/modules/courses/components/sections/course-testimonials';
import { CourseRetakeCost } from '@/modules/courses/components/sections/course-retake-cost';
import { CourseFaq } from '@/modules/courses/components/sections/course-faq';
import { CoursePageEphemera } from '@/modules/courses/components/sections/course-page-ephemera';
import { CourseNgnDemoGrid } from '@/modules/courses/components/sections/course-ngn-demo-grid';
import { NGN_DEMO_CARDS } from '@/modules/courses/lib/ngn-demo-cards';
import { ExamPassFeed } from '@/modules/exams/components/sections/exam-pass-feed';
import { FinalCta } from '@/modules/landing/components/sections/final-cta';

const SLUG = 'nclex-rn' as const;
const PATH = '/nclex-rn';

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
 * NCLEX-RN landing page.
 *
 * Page personality: "the authority on NGN." The signature move is
 * `CourseNgnDemoGrid` placed high in the ladder (after pass-feed, before
 * everything else) — the visitor sees worked examples of all 7 NGN item
 * types and rationales before they're asked to buy. This is what RN
 * candidates are anxious about and what no competitor demonstrates.
 *
 * Ladder order is intentionally different from HESI / TEAS — NCLEX leads
 * with item-type authority and CAT mechanics, not with "what's covered"
 * (because the test plan is fixed) or "where will I get in" (because
 * licensure is binary).
 */
export default async function NclexRnPage() {
  const course = await fetchCourseBySlug(SLUG);
  if (!course) notFound();

  return (
    <CoursePageTint color={course.color}>
      <CourseHero
        hero={course.hero}
        statsStrip={course.statsStrip}
        visualSlot={
          <CourseHeroPortrait
            src="/images/exams/teas.png"
            alt="A Testavia student practicing on the NCLEX-RN question bank"
            stat={{ value: '3,400', label: 'NGN-aligned questions' }}
            badge="2026 NGN"
          />
        }
      />
      <CourseSocialProofBar proof={course.socialProof} />
      {course.passFeedEvents ? <ExamPassFeed events={course.passFeedEvents} /> : null}

      {/* Signature section — placed high so visitors see what NGN actually
          looks like before any pricing or feature pitch. */}
      <CourseNgnDemoGrid
        eyebrow="See the test, not just hear about it"
        headline={
          <>
            Every NGN item type — <span className="display-accent">demoed</span>.
          </>
        }
        subline="The April 2026 NCLEX-RN includes 7 distinct NGN formats. Each card below is a worked example with the correct answer marked and the clinical-judgment rationale beneath."
        cards={NGN_DEMO_CARDS}
      />

      {course.hero.heroVideoUrl && course.hero.heroVideoPoster ? (
        <CourseVideoEmbed
          url={course.hero.heroVideoUrl}
          posterSrc={course.hero.heroVideoPoster}
          title={course.title}
        />
      ) : null}
      {course.whyChoose ? (
        <CourseNclexWhyPrepare section={course.whyChoose} />
      ) : null}
      {course.howItWorks ? (
        <CourseNclexHowItWorks section={course.howItWorks} />
      ) : null}
      {course.whoFor ? <CourseNclexWhoFor whoFor={course.whoFor} /> : null}
      {course.featureGrid ? <CourseFeatureGrid featureGrid={course.featureGrid} /> : null}
      <CourseSelfPacedAdvantage />
      <CoursePricingTiers tiers={course.pricingTiers} />
      <CourseComparisonTable tiers={course.pricingTiers} rows={course.comparisonRows} />
      {course.authorship ? <CourseAuthorship {...course.authorship} /> : null}
      <CourseInstructorProfiles
        instructors={course.instructors}
        headline="Taught by US-licensed RNs, NPs, and DNP-credentialed educators."
        subline="Every question and rationale is authored by a board-certified clinician who has sat (and passed) NCLEX-RN — not a test-prep generalist."
      />
      <CourseBeforeAfterCaseStudies caseStudies={course.caseStudies} />
      {course.testimonialsBlock ? <CourseTestimonials {...course.testimonialsBlock} /> : null}
      {course.retakeCost ? <CourseRetakeCost section={course.retakeCost} /> : null}
      <CourseFaq items={course.faq} />
      <FinalCta />
      <CoursePageEphemera
        course={course}
        path={PATH}
        breadcrumbs={[
          { name: 'Courses', path: '/courses' },
          { name: 'NCLEX-RN', path: PATH },
        ]}
      />
    </CoursePageTint>
  );
}
