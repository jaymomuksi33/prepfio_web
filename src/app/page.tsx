import { fetchAllExams } from '@/modules/exams/lib/api-client';
import { fetchAllFaqs } from '@/modules/faqs/lib/api-client';
import { fetchAllFeatures } from '@/modules/features/lib/api-client';
import { fetchAllPricingPlans } from '@/modules/pricing/lib/api-client';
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
import { PricingSection } from '@/modules/landing/components/sections/pricing-section';
import { FaqSection } from '@/modules/landing/components/sections/faq-section';
import { FinalCta } from '@/modules/landing/components/sections/final-cta';
import { FaqJsonLd, OrganizationJsonLd } from '@/modules/seo/components/json-ld';

export default async function HomePage() {
  const [globals, exams, features, stats, testimonials, plans, faqs] = await Promise.all([
    fetchSiteGlobals(),
    fetchAllExams(),
    fetchAllFeatures(),
    fetchAllStats(),
    fetchAllTestimonials(),
    fetchAllPricingPlans(),
    fetchAllFaqs(),
  ]);

  return (
    <>
      <OrganizationJsonLd brand={globals.brand} />
      <FaqJsonLd faqs={faqs} />

      {/* Block 1 — Hero */}
      <Hero hero={globals.hero} />

      {/* Block 2 — Consolidated trust strip (replaces LiveTicker + LogosStrip + RatedStrip) */}
      <CredentialStrip />

      {/* Block 3 — Problem statement */}
      <ProblemStatement />

      {/* Block 4 — Outcome-led benefits */}
      <OutcomeBenefits />

      {/* Block 5 — How it works */}
      <StepsSection />

      {/* Block 6+7 — Exams & product depth */}
      <ExamsSection exams={exams} />
      <WhyChoose />
      <FeaturesSection features={features} />
      <NgnShowcase />
      <PassPrediction />
      <StatsSection stats={stats} />
      <StudyPlanGenerator />

      {/* Block 8 — Social proof */}
      <TestimonialsSection testimonials={testimonials} />

      {/* Block 9 — Pricing / risk reversal */}
      <PricingSection plans={plans} />

      {/* Block 10 — FAQ */}
      <FaqSection faqs={faqs} />

      {/* Block 11 — Final CTA */}
      <FinalCta />
    </>
  );
}
