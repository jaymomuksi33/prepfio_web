import type { Metadata } from 'next';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { fetchAllCourses } from '@/modules/courses/lib/api-client';
import { fetchPageSeo } from '@/modules/pages/lib/api-client';
import { buildPricingCatalog } from '@/modules/pricing/lib/queries/pricing-catalog';
import { PricingHero } from '@/modules/pricing/components/sections/pricing-hero';
import { CatalogTabs } from '@/modules/pricing/components/sections/catalog-tabs';
import { TestimonialsSection } from '@/modules/pricing/components/sections/testimonials-section';
import { WhyTestavia } from '@/modules/pricing/components/sections/why-testavia';
import { PricingComparisonDrawer } from '@/modules/pricing/components/sections/pricing-comparison-drawer';
import { PricingFaq } from '@/modules/pricing/components/sections/pricing-faq';
import { PricingFinalCta } from '@/modules/pricing/components/sections/pricing-final-cta';
import { CourseLegalDisclaimer } from '@/modules/courses/components/sections/course-legal-disclaimer';
import { PageEvent } from '@/modules/core/components/tracking/page-event';

/**
 * Claims footnote for the /pricing page. Every asterisked stat above
 * (94% blended pass rate, score lifts, student counts) resolves here, and
 * the trademark line keeps the catalog clear of implied endorsement.
 */
const PRICING_DISCLAIMER =
  "* Pass rates, score lifts, and student counts are based on Testavia's internal data, reflecting students who completed their assigned program and sat the official exam within the access window. The 94% blended first-try pass rate spans all exam families; per-exam rates vary and are listed on each course page. National comparison figures are drawn from publicly published NCSBN, ATI, AANP, and ANCC data for the stated years. Individual results vary based on starting ability, study time, and program completion. Guarantees require meeting the criteria listed on each course page. Student stories reflect individual experiences and may not be typical. Testavia is not affiliated with or endorsed by NCSBN, ATI, Elsevier, AANP, or ANCC.";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await fetchPageSeo('pricing');
  return buildMetadata({ title: seo.title, description: seo.description, path: '/pricing' });
}

export default async function PricingPage() {
  const courses = await fetchAllCourses();
  const catalog = buildPricingCatalog(courses);

  return (
    <>
      <PageEvent name="view_pricing" params={{ catalog_count: catalog.length }} />
      <PricingHero catalogCount={catalog.length} />
      <CatalogTabs catalog={catalog} />
      <TestimonialsSection courses={courses} />
      <WhyTestavia />
      <PricingComparisonDrawer catalog={catalog} />
      <PricingFaq />
      <PricingFinalCta />
      <CourseLegalDisclaimer text={PRICING_DISCLAIMER} />
    </>
  );
}
