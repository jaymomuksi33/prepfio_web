import { Fragment, type ReactNode } from 'react';
import type { Metadata } from 'next';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { fetchAllCourses } from '@/modules/courses/lib/api-client';
import { fetchLiveCatalog } from '@/modules/catalog/lib/api-client';
import { buildServiceAvailability } from '@/modules/courses/lib/service-availability';
import { fetchAllExams } from '@/modules/exams/lib/api-client';
import { fetchAllFaqs } from '@/modules/faqs/lib/api-client';
import { fetchAllFeatures } from '@/modules/features/lib/api-client';
import { fetchAllStats } from '@/modules/stats/lib/api-client';
import { fetchAllTestimonials } from '@/modules/testimonials/lib/api-client';
import { fetchSiteGlobals, fetchSeoGlobals } from '@/modules/globals/lib/api-client';
import { fetchHomeConfig } from '@/modules/pages/lib/api-client';
import type { HomeHeroOverride, HomeSectionKey } from '@/modules/pages/types';
import type { HeroContent } from '@/modules/globals/types';
import { Hero } from '@/modules/landing/components/sections/hero';
import { CredentialStrip } from '@/modules/landing/components/sections/credential-strip';
import { ProblemStatement } from '@/modules/landing/components/sections/problem-statement';
import { OutcomeBenefits } from '@/modules/landing/components/sections/outcome-benefits';
import { StepsSection } from '@/modules/landing/components/sections/steps-section';
import { ExamsSection } from '@/modules/landing/components/sections/exams-section';
import { WhyChoose } from '@/modules/landing/components/sections/why-choose';
import { FeaturesSection } from '@/modules/landing/components/sections/features-section';
import { PassPrediction } from '@/modules/landing/components/sections/pass-prediction';
import { StatsSection } from '@/modules/landing/components/sections/stats-section';
import { TestimonialsSection } from '@/modules/landing/components/sections/testimonials-section';
import { CatalogTabs } from '@/modules/pricing/components/sections/catalog-tabs';
import { buildPricingCatalog } from '@/modules/pricing/lib/queries/pricing-catalog';
import { FaqSection } from '@/modules/landing/components/sections/faq-section';
import { DiagnosticPromo } from '@/modules/diagnostic/components/diagnostic-promo';
import { FinalCta } from '@/modules/landing/components/sections/final-cta';
import { OrganizationJsonLd, WebSiteJsonLd } from '@/modules/seo/components/json-ld';

/** Apply non-empty homepage hero overrides onto the site-wide globals hero. */
function mergeHero(base: HeroContent, override: HomeHeroOverride): HeroContent {
  const pick = (value: string, fallback: string): string => (value.trim() ? value : fallback);
  return {
    ...base,
    eyebrow: pick(override.eyebrow, base.eyebrow),
    headline: pick(override.headline, base.headline),
    headlineAccent: pick(override.headlineAccent, base.headlineAccent),
    subheadline: pick(override.subheadline, base.subheadline),
    primaryCta: pick(override.primaryCta, base.primaryCta),
    secondaryCta: pick(override.secondaryCta, base.secondaryCta),
    secondaryHref: pick(override.secondaryHref, base.secondaryHref),
  };
}

export async function generateMetadata(): Promise<Metadata> {
  const home = await fetchHomeConfig();
  const base = await buildMetadata({ title: home.meta.title, description: home.meta.description, path: '/' });
  // Home keeps its full title verbatim (no "· PrepFio" template suffix), so
  // override with an absolute title; reuse buildMetadata for OG/Twitter/canonical.
  return { ...base, title: { absolute: home.meta.title } };
}

export default async function HomePage() {
  const [globals, seoGlobals, exams, features, stats, testimonials, faqs, courses, home, liveCatalog] = await Promise.all([
    fetchSiteGlobals(),
    fetchSeoGlobals(),
    fetchAllExams(),
    fetchAllFeatures(),
    fetchAllStats(),
    fetchAllTestimonials(),
    fetchAllFaqs(),
    fetchAllCourses(),
    fetchHomeConfig(),
    fetchLiveCatalog(),
  ]);
  // The app decides which services may be advertised — see service-availability.ts.
  const availability = buildServiceAvailability(liveCatalog);
  const catalog = buildPricingCatalog(courses);
  // Drop exam rows for services the app does not run. Courses are already
  // filtered in their fetcher.
  const liveExams = exams.filter((exam) => !availability.isHiddenServiceSlug(exam.slug));
  // Drop testimonials whose exam names a service the app does not run.
  const liveTestimonials = testimonials.filter(
    (testimonial) => !availability.isHiddenServiceExamLabel(testimonial.exam),
  );
  const hero = mergeHero(globals.hero, home.heroOverride);

  // Section components keyed by the CMS section key. The hero renders above the
  // ladder; everything below is ordered + toggled by the `home` entry.
  const sectionEls: Record<HomeSectionKey, ReactNode> = {
    'credential-strip': <CredentialStrip />,
    problem: <ProblemStatement />,
    exams: <ExamsSection exams={liveExams} catalog={liveCatalog} />,
    steps: <StepsSection />,
    outcomes: <OutcomeBenefits />,
    testimonials: <TestimonialsSection testimonials={liveTestimonials} />,
    pricing: <CatalogTabs catalog={catalog} />,
    'why-choose': <WhyChoose />,
    features: <FeaturesSection features={features} />,
    'pass-prediction': <PassPrediction />,
    stats: <StatsSection stats={stats} />,
    faq: <FaqSection faqs={faqs} />,
    'final-cta': <FinalCta />,
  };

  // Brand `sameAs` (the entity-verification signal AI engines check) is
  // single-sourced from the footer's social links — the one populated socials
  // list — rather than re-entered on the `seo` global.
  const organization = {
    ...seoGlobals.organization,
    sameAs: globals.footer.social.map((social) => social.href).filter(Boolean),
  };

  return (
    <>
      <OrganizationJsonLd org={organization} />
      <WebSiteJsonLd brand={globals.brand} />

      <Hero hero={hero} availability={availability} />
      <DiagnosticPromo />

      {home.sections
        .filter((section) => section.enabled)
        .map((section) => (
          <Fragment key={section.key}>{sectionEls[section.key]}</Fragment>
        ))}
    </>
  );
}
