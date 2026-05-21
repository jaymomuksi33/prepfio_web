import type { BannerBlock } from '../../types';
import { OfferBanner } from '../banners/offer-banner';
import { QuoteBanner } from '../banners/quote-banner';
import { StatBanner } from '../banners/stat-banner';
import { ChecklistBanner } from '../banners/checklist-banner';
import { DiagnosticBanner } from '../banners/diagnostic-banner';
import { ComparisonBanner } from '../banners/comparison-banner';
import { CohortUrgencyBanner } from '../banners/cohort-urgency-banner';
import { RoadmapBanner } from '../banners/roadmap-banner';
import { VideoBanner } from '../banners/video-banner';
import { NewsletterBanner } from '../banners/newsletter-banner';
import { PassGuaranteeBanner } from '../banners/pass-guarantee-banner';
import { ClinicalCaseBanner } from '../banners/clinical-case-banner';
import { DrugCardBanner } from '../banners/drug-card-banner';
import { LabValuePanelBanner } from '../banners/lab-panel-banner';
import { PriorityFrameworkBanner } from '../banners/priority-framework-banner';
import { CATBandBanner } from '../banners/cat-band-banner';
import { PriceTierBanner } from '../banners/price-tier-banner';
import { ExamCountdownBanner } from '../banners/exam-countdown-banner';
import { RetakerSupportBanner } from '../banners/retaker-support-banner';
import { InstructorSpotlightBanner } from '../banners/instructor-spotlight-banner';

/**
 * `BannerRenderer` — dispatches a `BannerBlock` to its concrete component.
 *
 * Single exhaustive `switch` on `block.kind`. TypeScript infers the return
 * type from the union of branches, so adding a new variant to `BannerBlock`
 * without handling it here is a build-time error — no runtime fallback, no
 * silent rendering of nothing.
 *
 * Twenty cases as of writing:
 *   Generic editorial (10): offer, quote, stat, checklist, diagnostic,
 *     comparison, cohort-urgency, roadmap, video, newsletter.
 *   Niche-native (10): pass-guarantee, clinical-case, drug-card,
 *     lab-panel, priority-framework, cat-band, price-tier, exam-countdown,
 *     retaker-support, instructor-spotlight.
 */
export function BannerRenderer({ block }: { block: BannerBlock }) {
  switch (block.kind) {
    case 'offer':
      return <OfferBanner block={block} />;
    case 'quote':
      return <QuoteBanner block={block} />;
    case 'stat':
      return <StatBanner block={block} />;
    case 'checklist':
      return <ChecklistBanner block={block} />;
    case 'diagnostic':
      return <DiagnosticBanner block={block} />;
    case 'comparison':
      return <ComparisonBanner block={block} />;
    case 'cohort-urgency':
      return <CohortUrgencyBanner block={block} />;
    case 'roadmap':
      return <RoadmapBanner block={block} />;
    case 'video':
      return <VideoBanner block={block} />;
    case 'newsletter':
      return <NewsletterBanner block={block} />;
    case 'pass-guarantee':
      return <PassGuaranteeBanner block={block} />;
    case 'clinical-case':
      return <ClinicalCaseBanner block={block} />;
    case 'drug-card':
      return <DrugCardBanner block={block} />;
    case 'lab-panel':
      return <LabValuePanelBanner block={block} />;
    case 'priority-framework':
      return <PriorityFrameworkBanner block={block} />;
    case 'cat-band':
      return <CATBandBanner block={block} />;
    case 'price-tier':
      return <PriceTierBanner block={block} />;
    case 'exam-countdown':
      return <ExamCountdownBanner block={block} />;
    case 'retaker-support':
      return <RetakerSupportBanner block={block} />;
    case 'instructor-spotlight':
      return <InstructorSpotlightBanner block={block} />;
  }
}
