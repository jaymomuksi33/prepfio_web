/**
 * Course landing page data shapes.
 *
 * Modeled to capture every field the conversion-optimized course pages need
 * (hero, social proof, guarantee, pricing tiers with monthly toggles, comparison
 * rows, FAQ, instructors, case studies) plus optional page-specific extensions
 * for sub-product hubs (Pre-Nursing), specialty tabs (NP), curriculum
 * navigator (Nursing School), CE credits (CCRN), and the score-predictor
 * widget (NCLEX-RN).
 */

export type CourseSlug =
  | 'pre-nursing'
  | 'teas-7'
  | 'hesi-a2'
  | 'nursing-school'
  | 'nclex-rn'
  | 'nclex-pn'
  | 'nurse-practitioner'
  | 'fnp'
  | 'agnp'
  | 'pmhnp'
  | 'ccrn';

export type CourseColor =
  | 'cyan'
  | 'violet'
  | 'emerald'
  | 'amber'
  | 'rose'
  | 'sky';

export type CoursePricingDuration = '30' | '60' | '90' | '180';

export type TrustBadgeId =
  | 'secure-checkout'
  | 'money-back'
  | 'accreditation'
  | 'as-seen-in';

export type CtaAction = 'signup-modal' | 'href';

export interface CourseCta {
  readonly label: string;
  readonly action: CtaAction;
  readonly href?: string;
}

export interface CourseStat {
  readonly value: string;
  readonly label: string;
  readonly emphasis?: boolean;
}

export interface CourseHeroFreeTrialOffer {
  readonly headline: string;
  readonly sublabel: string;
}

export interface CourseHero {
  /**
   * Optional small label rendered above the H1. Omit when the H1 is strong
   * enough on its own — eyebrows that just repeat the exam name waste prime
   * above-the-fold space.
   */
  readonly eyebrow?: string;
  readonly h1: string;
  readonly h1Accent?: string;
  readonly credibilitySubline: string;
  readonly primaryCta: CourseCta;
  readonly secondaryCta: CourseCta;
  readonly heroVideoUrl?: string;
  readonly heroVideoPoster?: string;
  /**
   * Optional chip-style credibility badges rendered between the eyebrow and
   * the H1. Use 1–3 short factual claims that strengthen the eyebrow without
   * duplicating it (e.g. "April 2026 NCSBN test plan", "Every NGN item type").
   */
  readonly badges?: readonly string[];
  /**
   * Quantified free-trial offer rendered directly under the primary CTA — the
   * conversion-blueprint mandate that the "free" promise be specific (how many
   * questions, how many days, what's required). When absent, no chip renders.
   */
  readonly freeTrialOffer?: CourseHeroFreeTrialOffer;
}

export interface CourseSocialProofQuote {
  readonly name: string;
  readonly credentials: string;
  readonly title: string;
  readonly quote: string;
  readonly photoSrc: string;
}

export interface CourseSocialProof {
  readonly boldNumber: { value: string; label: string };
  readonly passRate: { value: string; label: string };
  readonly featuredQuote: CourseSocialProofQuote;
}

export interface CourseGuarantee {
  readonly badgeText: string;
  readonly headline: string;
  readonly bullets: readonly string[];
  /**
   * Optional plain-English qualifying conditions that, when met, redeem the
   * guarantee. Specificity is the trust signal — vague guarantees ("if you
   * fail, contact us") perform worse than tight, falsifiable conditions.
   * Rendered as a separate "How to qualify" checklist below the guarantee
   * headline on pricing-placement renders.
   */
  readonly eligibility?: readonly string[];
}

export interface CoursePriceCell {
  readonly sale: number;
  readonly original?: number;
}

export type CoursePriceMatrix = Readonly<
  Partial<Record<CoursePricingDuration, CoursePriceCell>>
>;

export interface CoursePricingTier {
  readonly id: string;
  readonly name: string;
  readonly badge?: 'Most Popular' | 'Recommended' | 'Best Value' | 'Free';
  readonly description: string;
  readonly features: readonly string[];
  readonly recommendedFor: string;
  readonly prices: CoursePriceMatrix;
  readonly recommendedDuration: CoursePricingDuration;
  readonly cta: CourseCta;
  readonly trustBadges?: readonly TrustBadgeId[];
}

export interface CourseComparisonCell {
  readonly tierId: string;
  readonly value: string;
}

export interface CourseComparisonRow {
  readonly id: string;
  readonly label: string;
  readonly cells: readonly CourseComparisonCell[];
}

export interface CourseFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export interface CourseInstructor {
  readonly id: string;
  readonly name: string;
  readonly credentials: string;
  readonly specialty: string;
  readonly photoSrc: string;
  readonly profileHref: string;
  readonly bio: string;
}

export interface CourseCaseStudy {
  readonly id: string;
  readonly studentName: string;
  readonly beforeScore: string;
  readonly afterScore: string;
  readonly weeks: number;
  readonly quote: string;
  readonly photoSrc: string;
}

export interface CourseRelatedCourse {
  readonly slug: CourseSlug;
  readonly title: string;
  readonly blurb: string;
}

export interface CourseExitIntent {
  readonly headline: string;
  readonly offerLabel: string;
  readonly discountPct: number;
  readonly disclaimer?: string;
}

/* ------------------------------------------------------------------
 * Page-specific extensions
 * ------------------------------------------------------------------ */

export interface CourseSubProductCard {
  readonly id: string;
  readonly slug: CourseSlug;
  readonly href: string;
  readonly title: string;
  readonly description: string;
  readonly priceFrom: number;
  readonly highlight?: string;
  readonly features: readonly string[];
}

export interface CourseSpecialtyTab {
  readonly id: 'fnp' | 'agnp' | 'pmhnp';
  readonly slug: CourseSlug;
  readonly href: string;
  readonly label: string;
  readonly board: 'AANP' | 'ANCC' | 'AANP+ANCC';
  readonly questionsCount: number;
  readonly priceFrom: number;
  readonly description: string;
  readonly stats: readonly CourseStat[];
}

export interface CourseCurriculumModule {
  readonly id: string;
  readonly name: string;
  readonly slug: string;
  readonly price: number;
  readonly outcomeProof?: string;
}

export type CourseCurriculumGroupId =
  | 'prerequisites'
  | 'introductory'
  | 'core'
  | 'transition';

export interface CourseCurriculumSection {
  readonly group: CourseCurriculumGroupId;
  readonly title: string;
  readonly description: string;
  readonly modules: readonly CourseCurriculumModule[];
  readonly bundlePrice?: number;
  readonly bundleSavings?: number;
}

export interface CourseCeCredits {
  readonly contactHours: number;
  readonly accreditation: string;
  readonly badgeImageAlt: string;
}

export interface CourseExamDifferentiatorRow {
  readonly attribute: string;
  readonly examA: string;
  readonly examB: string;
}

export interface CourseExamDifferentiator {
  readonly examAName: string;
  readonly examBName: string;
  readonly headline: string;
  readonly rows: readonly CourseExamDifferentiatorRow[];
}

export interface CourseBoardComparatorRow {
  readonly attribute: string;
  readonly aanp: string;
  readonly ancc: string;
}

export interface CourseBoardComparator {
  readonly headline: string;
  readonly rows: readonly CourseBoardComparatorRow[];
}

export interface CourseEmployerReimbursement {
  readonly headline: string;
  readonly description: string;
  readonly bullets: readonly string[];
  readonly downloadLabel: string;
  readonly downloadHref: string;
}

export interface CourseCareerRoi {
  readonly headline: string;
  readonly avgSalaryLift: string;
  readonly description: string;
  readonly bullets: readonly string[];
}

export type CourseWhoForIcon =
  | 'graduate'
  | 'repeat'
  | 'globe'
  | 'clock'
  | 'briefcase'
  | 'heart'
  | 'shield'
  | 'sparkles';

export interface CourseWhoForPersona {
  readonly id: string;
  readonly icon: CourseWhoForIcon;
  readonly headline: string;
  readonly description: string;
  readonly recommendedTierId: string;
  readonly recommendedLabel: string;
}

export interface CourseWhoFor {
  readonly eyebrow: string;
  readonly headline: string;
  readonly headlineAccent?: string;
  readonly subline?: string;
  readonly personas: readonly CourseWhoForPersona[];
}

export type CourseFeatureIcon =
  | 'qbank'
  | 'simulator'
  | 'assessment'
  | 'video'
  | 'dashboard'
  | 'guarantee'
  | 'coaching'
  | 'community'
  | 'predictor'
  | 'mobile'
  | 'study-plan'
  | 'exit-exam'
  | 'flashcards'
  | 'notebook'
  | 'rationales';

export interface CourseFeature {
  readonly id: string;
  readonly icon: CourseFeatureIcon;
  readonly headline: string;
  readonly description: string;
}

export interface CourseFeatureGrid {
  readonly eyebrow: string;
  readonly headline: string;
  readonly headlineAccent?: string;
  readonly subline?: string;
  readonly features: readonly CourseFeature[];
}

/* ------------------------------------------------------------------
 * Top-level Course
 * ------------------------------------------------------------------ */

export interface Course {
  readonly id: string;
  readonly slug: CourseSlug;
  readonly parentSlug: CourseSlug | null;
  readonly title: string;
  readonly metaDescription: string;
  readonly color: CourseColor;
  readonly hero: CourseHero;
  readonly statsStrip: readonly CourseStat[];
  readonly socialProof: CourseSocialProof;
  /**
   * Optional refund / pass-guarantee terms. When set, the page may render the
   * `CourseGuaranteeBadge` and pass it to `CoursePricingTiers`. When omitted,
   * those sections render nothing — used by courses that don't make
   * pass-guarantee commitments.
   */
  readonly guarantee?: CourseGuarantee;
  readonly pricingTiers: readonly CoursePricingTier[];
  readonly comparisonRows: readonly CourseComparisonRow[];
  readonly faq: readonly CourseFaqItem[];
  readonly instructors: readonly CourseInstructor[];
  readonly caseStudies: readonly CourseCaseStudy[];
  readonly relatedCourses: readonly CourseRelatedCourse[];
  readonly exitIntent: CourseExitIntent;

  // Page-specific extensions — one per use case.
  readonly subProductCards?: readonly CourseSubProductCard[];
  readonly specialtyTabs?: readonly CourseSpecialtyTab[];
  readonly curriculum?: readonly CourseCurriculumSection[];
  readonly ceCredits?: CourseCeCredits;
  readonly examDifferentiator?: CourseExamDifferentiator;
  readonly boardComparator?: CourseBoardComparator;
  readonly employerReimbursement?: CourseEmployerReimbursement;
  readonly careerRoi?: CourseCareerRoi;
  readonly whoFor?: CourseWhoFor;
  readonly featureGrid?: CourseFeatureGrid;
}
