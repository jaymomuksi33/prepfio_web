import { fetchAllCourses } from '@/modules/courses/lib/api-client';
import { fetchAllExams } from '@/modules/exams/lib/api-client';
import { fetchAllFaqs } from '@/modules/faqs/lib/api-client';
import { fetchAllFeatures } from '@/modules/features/lib/api-client';
import { fetchAllStats } from '@/modules/stats/lib/api-client';
import { fetchAllTestimonials } from '@/modules/testimonials/lib/api-client';
import { fetchSiteGlobals } from '@/modules/globals/lib/api-client';
import { Hero } from '@/modules/landing/components/sections/hero';
import { CredentialStrip } from '@/modules/landing/components/sections/credential-strip';
import { ProblemStatement } from '@/modules/landing/components/sections/problem-statement';
import { OutcomeBenefits } from '@/modules/landing/components/sections/outcome-benefits';
import { StepsSection } from '@/modules/landing/components/sections/steps-section';
import { ExamsSection } from '@/modules/landing/components/sections/exams-section';
import { WhyChoose } from '@/modules/landing/components/sections/why-choose';
import { FeaturesSection } from '@/modules/landing/components/sections/features-section';
import { NgnShowcase } from '@/modules/landing/components/sections/ngn-showcase';
import { PassPrediction } from '@/modules/landing/components/sections/pass-prediction';
import { StatsSection } from '@/modules/landing/components/sections/stats-section';
import { StudyPlanGenerator } from '@/modules/landing/components/sections/study-plan-generator';
import { TestimonialsSection } from '@/modules/landing/components/sections/testimonials-section';
import { CatalogTabs } from '@/modules/pricing/components/sections/catalog-tabs';
import { buildPricingCatalog } from '@/modules/pricing/lib/queries/pricing-catalog';
import { FaqSection } from '@/modules/landing/components/sections/faq-section';
import { FinalCta } from '@/modules/landing/components/sections/final-cta';
import { FaqJsonLd, OrganizationJsonLd } from '@/modules/seo/components/json-ld';

export default async function HomePage() {
  const [globals, exams, features, stats, testimonials, faqs, courses] = await Promise.all([
    fetchSiteGlobals(),
    fetchAllExams(),
    fetchAllFeatures(),
    fetchAllStats(),
    fetchAllTestimonials(),
    fetchAllFaqs(),
    fetchAllCourses(),
  ]);
  const catalog = buildPricingCatalog(courses);

  return (
    <>
      <OrganizationJsonLd brand={globals.brand} />
      <FaqJsonLd faqs={faqs} />

      {/* Block 1 — Hero */}
      <Hero hero={globals.hero} />

      {/* Block 2 — Consolidated trust strip (replaces LiveTicker + LogosStrip + RatedStrip) */}
      <CredentialStrip />

      {/* Block 3 — Problem statement · Fear driver */}
      <ProblemStatement />

      {/* Block 4 — Solution reveal · Exams catalog
          Placed directly after Problem so the reader moves fear → path. */}
      <ExamsSection exams={exams} />

      {/* Block 5 — Mechanism · How it works (answers "how do I pass?") */}
      <StepsSection />

      {/* Block 6 — Payoff · Outcome-led benefits (what life looks like after) */}
      <OutcomeBenefits />

      {/* Block 7 — Social proof · Real students who got those outcomes */}
      <TestimonialsSection testimonials={testimonials} />

      {/* Block 8 — Pricing · Scroll-driven vertical-tab catalog
          (Reuses the pricing page's CatalogTabs for one behavior site-wide.
          Placed directly under social proof — the high-commitment moment.) */}
      <CatalogTabs catalog={catalog} />

      {/* Block 9 — Competitive proof + product depth */}
      <WhyChoose />
      <FeaturesSection features={features} />
      <NgnShowcase />
      <PassPrediction />
      <StatsSection stats={stats} />
      <StudyPlanGenerator />

      {/* Block 10 — FAQ */}
      <FaqSection faqs={faqs} />

      {/* Block 11 — Final CTA */}
      <FinalCta />
    </>
  );
}
