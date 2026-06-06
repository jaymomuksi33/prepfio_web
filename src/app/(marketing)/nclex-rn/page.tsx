import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { fetchCourseBySlug } from '@/modules/courses/lib/api-client';
import { buildCourseMetadata } from '@/modules/courses/lib/course-metadata';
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
import { CourseNgnAngle } from '@/modules/courses/components/sections/course-ngn-angle';
import { CourseTestPlanCoverage } from '@/modules/courses/components/sections/course-test-plan-coverage';
import { CourseGuaranteeBadge } from '@/modules/courses/components/sections/course-guarantee-badge';
import { CourseFinalCta } from '@/modules/courses/components/sections/course-final-cta';
import { CourseLegalDisclaimer } from '@/modules/courses/components/sections/course-legal-disclaimer';
import { fetchNgnDemoSection } from '@/modules/sections/lib/api-client';
import { ExamPassFeed } from '@/modules/exams/components/sections/exam-pass-feed';
import { FinalCta } from '@/modules/landing/components/sections/final-cta';

const SLUG = 'nclex-rn' as const;
const PATH = '/nclex-rn';

export async function generateMetadata(): Promise<Metadata> {
  const course = await fetchCourseBySlug(SLUG);
  if (!course) return {};
  return buildCourseMetadata(course, PATH);
}

/**
 * NCLEX-RN landing page.
 *
 * Page personality: "the authority on NGN." The signature move is the NGN
 * angle high in the ladder — `CourseNgnAngle` names the 2023 redesign and
 * tables the 7 item types (the differentiator no competitor states out loud),
 * immediately reinforced by `CourseNgnDemoGrid`'s worked examples. The visitor
 * understands what NGN actually is, and that our bank is native to it, before
 * any pricing or feature pitch.
 *
 * Ladder order follows the human content spec: NGN angle → test-plan coverage
 * → why-prepare → how-it-works → who-for → what's-included → self-paced →
 * guarantee → pricing → authorship → instructors → results → cost-of-failing
 * → FAQ → closing CTA. Distinct from HESI / TEAS, which lead with coverage and
 * school cutoffs respectively.
 */
export default async function NclexRnPage() {
  const [course, ngn] = await Promise.all([
    fetchCourseBySlug(SLUG),
    fetchNgnDemoSection(),
  ]);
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
            stat={{ value: '3,500+', label: 'NGN-native questions' }}
            badge="2026 NGN"
          />
        }
      />
      <CourseSocialProofBar proof={course.socialProof} />
      {course.passFeedEvents ? <ExamPassFeed events={course.passFeedEvents} /> : null}

      {/* Signature opener — name NGN out loud, then show worked examples. */}
      {course.ngnAngle ? <CourseNgnAngle section={course.ngnAngle} /> : null}
      <CourseNgnDemoGrid
        eyebrow={ngn.eyebrow}
        headline={
          <>
            {ngn.headline} <span className="display-accent">{ngn.headlineAccent}</span>
            {ngn.headlineSuffix}
          </>
        }
        subline={ngn.subline}
        cards={ngn.cards}
      />
      {course.testPlanCoverage ? (
        <CourseTestPlanCoverage section={course.testPlanCoverage} />
      ) : null}

      {course.hero.heroVideoUrl && course.hero.heroVideoPoster ? (
        <CourseVideoEmbed
          url={course.hero.heroVideoUrl}
          posterSrc={course.hero.heroVideoPoster}
          title={course.title}
        />
      ) : null}
      {course.whyChoose ? <CourseNclexWhyPrepare section={course.whyChoose} /> : null}
      {course.howItWorks ? <CourseNclexHowItWorks section={course.howItWorks} /> : null}
      {course.whoFor ? <CourseNclexWhoFor whoFor={course.whoFor} /> : null}
      {course.featureGrid ? <CourseFeatureGrid featureGrid={course.featureGrid} /> : null}
      {course.selfPaced ? <CourseSelfPacedAdvantage section={course.selfPaced} /> : null}

      {course.guarantee ? (
        <section className="section">
          <div className="container max-w-5xl">
            <CourseGuaranteeBadge guarantee={course.guarantee} placement="pricing" />
          </div>
        </section>
      ) : null}

      <CoursePricingTiers
        tiers={course.pricingTiers}
        guarantee={course.guarantee}
        header={course.pricingHeader}
      />
      {course.comparisonRows.length > 0 ? (
        <CourseComparisonTable
          tiers={course.pricingTiers}
          rows={course.comparisonRows}
          columns={course.comparisonColumns}
        />
      ) : null}
      {course.authorship ? <CourseAuthorship {...course.authorship} /> : null}
      <CourseInstructorProfiles
        instructors={course.instructors}
        header={course.instructorsHeader}
      />
      <CourseBeforeAfterCaseStudies
        caseStudies={course.caseStudies}
        header={course.caseStudiesHeader}
      />
      {course.testimonialsBlock ? <CourseTestimonials {...course.testimonialsBlock} /> : null}
      {course.retakeCost ? <CourseRetakeCost section={course.retakeCost} /> : null}
      <CourseFaq items={course.faq} />
      {course.finalCta ? <CourseFinalCta cta={course.finalCta} /> : <FinalCta />}
      {course.legalDisclaimer ? (
        <CourseLegalDisclaimer text={course.legalDisclaimer} />
      ) : null}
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
