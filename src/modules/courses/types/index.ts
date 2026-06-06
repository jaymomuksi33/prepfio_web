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

import type { CmsSeoOverrides } from '@/modules/seo/lib/cms-seo';

/**
 * Generic CMS-driven section header (eyebrow + split headline + subline).
 * Used by sections whose copy was previously hardcoded in the component —
 * the frontend is a display shell, so this content lives in the CMS. Every
 * field is optional; a consuming component falls back to its own default only
 * for pages that have not yet had the header populated.
 */
export interface CourseSectionHeader {
  readonly eyebrow?: string;
  readonly headline?: string;
  readonly headlineAccent?: string;
  readonly headlineSuffix?: string;
  readonly subline?: string;
}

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

/**
 * A comparison-table column. Defaults to mirroring the purchasable pricing
 * tiers, but can be defined independently when the table needs a column that
 * isn't for sale — e.g. an aspirational "+ Tutor" column marked "Coming soon".
 * Comparison-row cells reference {@link id}.
 */
export interface CourseComparisonColumn {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly badge?: 'Most Popular' | 'Recommended' | 'Best Value' | 'Free';
  /** Optional sub-label, e.g. "Coming soon". */
  readonly note?: string;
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
  /**
   * Optional content-density signals rendered on the curriculum card
   * instead of the per-module price. The price still lives on the
   * pricing tiers below — duplicating it on every module card dilutes
   * the conversion ladder. Show what's IN the module (videos +
   * questions) on the curriculum block, charge for it on the pricing
   * block.
   */
  readonly videoCount?: number;
  readonly questionCount?: number;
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
  readonly eyebrow?: string;
  /** Framing paragraph above the table. */
  readonly intro?: string;
  /** "Why this matters" paragraph. */
  readonly why?: string;
  /** Closing takeaway line. */
  readonly takeaway?: string;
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
  /**
   * Optional study-time + best-fit line shown inside the persona's tab
   * (e.g. "Plan: 6 weeks, 15–20 hrs/wk. Best fit: 90-day Bundle.").
   */
  readonly planMeta?: string;
  /**
   * Optional per-persona testimonial swapped in when this tab is active.
   * Rendered only when both quote and attribution are present.
   */
  readonly testimonialQuote?: string;
  readonly testimonialAttribution?: string;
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
 * Why-Choose · Outcome-led benefits grid (conversion-blueprint block 4).
 * Stored as data so per-exam fixtures can populate four benefits each
 * without page files carrying copy.
 * ------------------------------------------------------------------ */

export type CourseWhyChooseIcon =
  | 'target'
  | 'clock'
  | 'shield'
  | 'sparkles'
  | 'brain'
  | 'compass';

export interface CourseWhyChooseBenefit {
  readonly id: string;
  readonly icon: CourseWhyChooseIcon;
  /** Outcome-led headline for the card (what the student GETS, not what we DO). */
  readonly outcome: string;
  readonly explainer: string;
}

export interface CourseWhyChooseSection {
  readonly eyebrow?: string;
  readonly headline: string;
  readonly headlineAccent?: string;
  /** Optional text rendered after the accent — used for mid-string accents like "Why prepare for {EXAM} with us?". */
  readonly headlineSuffix?: string;
  readonly subline?: string;
  readonly benefits: readonly CourseWhyChooseBenefit[];
}

/* ------------------------------------------------------------------
 * How-It-Works · 3-step mechanism (conversion-blueprint block 5).
 * ------------------------------------------------------------------ */

export interface CourseHowItWorksStep {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  /**
   * Optional short mono-tag caption rendered below the description
   * (e.g. "Takes 60 seconds · no credit card"). Adds a third beat per row.
   */
  readonly meta?: string;
}

export interface CourseHowItWorksSection {
  readonly eyebrow?: string;
  readonly headline: string;
  readonly headlineAccent?: string;
  /** Optional text rendered after the accent. */
  readonly headlineSuffix?: string;
  readonly subline?: string;
  readonly steps: readonly CourseHowItWorksStep[];
  /** Optional override for the inline CTA below the step list. */
  readonly ctaLabel?: string;
}

/* ------------------------------------------------------------------
 * Testimonials block · Short-form social proof distinct from
 * CourseBeforeAfterCaseStudies (which leads with score lift).
 * ------------------------------------------------------------------ */

export type CourseTestimonialRating = 1 | 2 | 3 | 4 | 5;

export interface CourseTestimonialItem {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly outcome: string;
  readonly quote: string;
  readonly rating?: CourseTestimonialRating;
}

export interface CourseTestimonialsBlock {
  readonly eyebrow?: string;
  readonly headline: string;
  readonly headlineAccent?: string;
  /** Optional text rendered after the accent. */
  readonly headlineSuffix?: string;
  readonly subline?: string;
  readonly testimonials: readonly CourseTestimonialItem[];
}

/* ------------------------------------------------------------------
 * Retake-cost · "Cost of failing" framing rendered between testimonials
 * and FAQ. Items render as a bullet list with cost-tone vs success-tone.
 * ------------------------------------------------------------------ */

export type CourseRetakeCostTone = 'cost' | 'success';

export interface CourseRetakeCostItem {
  readonly id: string;
  /** Bolded amount or label rendered as the leading strong text. */
  readonly amount: string;
  /** The rest of the line after the bolded amount. */
  readonly label: string;
  /** Defaults to 'cost' (accent dot). Use 'success' for the final positive line. */
  readonly tone?: CourseRetakeCostTone;
}

export interface CourseRetakeCostSection {
  readonly eyebrow?: string;
  readonly headline: string;
  readonly lead: string;
  readonly items: readonly CourseRetakeCostItem[];
}

/* ------------------------------------------------------------------
 * Live pass-feed · Recent-pass events rendered in the ExamPassFeed
 * ticker. For NCLEX this is "passed in X questions"; for HESI/TEAS
 * it's "accepted to school X".
 * ------------------------------------------------------------------ */

export interface CoursePassFeedEvent {
  readonly name: string;
  readonly city: string;
  readonly outcome: string;
  readonly time: string;
}

/* ------------------------------------------------------------------
 * Subject matrix · HESI A2 signature section. Eight subjects rendered
 * as an interactive grid where each subject is a Base UI Tabs.Tab and
 * the active subject expands a detail panel below the grid.
 * The icon set is intentionally subject-specific (math/reading/biology)
 * rather than the generic CourseFeatureIcon set used elsewhere.
 * ------------------------------------------------------------------ */

export type CourseSubjectIcon =
  | 'math'
  | 'reading'
  | 'vocab'
  | 'grammar'
  | 'biology'
  | 'chemistry'
  | 'anatomy'
  | 'physics';

export interface CourseSubjectMatrixSubject {
  readonly id: string;
  readonly icon: CourseSubjectIcon;
  readonly name: string;
  /** Short factual tag rendered as the mono micro-tag on the tile. */
  readonly meta: string;
  /** Plain prose describing what's tested in this subject. */
  readonly tested: string;
  /** Question-bank stat for this subject (e.g. "120 questions"). */
  readonly questionCount: string;
  /** Video stat for this subject (e.g. "4.5 hours"). */
  readonly videoHours: string;
  /** Optional school-context hint (e.g. "Required by ~90% of BSN programs"). */
  readonly schoolNote?: string;
}

export interface CourseSubjectMatrixSection {
  readonly eyebrow?: string;
  readonly headline: string;
  readonly headlineAccent?: string;
  readonly headlineSuffix?: string;
  readonly subline?: string;
  readonly subjects: readonly CourseSubjectMatrixSubject[];
}

/* ------------------------------------------------------------------
 * School cutoff explorer · TEAS 7 signature section. List of BSN/ABSN
 * programs with their TEAS minimum cutoffs so the reader can see exactly
 * "what score gets me where" before committing to a tier.
 * ------------------------------------------------------------------ */

export type CourseSchoolTier =
  | 'reach'
  | 'target'
  | 'safety'
  | 'ultra-competitive';

export interface CourseSchoolCutoff {
  readonly id: string;
  readonly school: string;
  readonly programLabel: string;
  /** Campus location. Empty for unnamed program-tier bands. */
  readonly location?: string;
  /** Whole-number cutoff anchor (lower bound for a band); used for ordering. */
  readonly cutoff: number;
  /**
   * Optional display override for ranges/bands (e.g. "85%+" or "70–78%").
   * When set, the UI shows this instead of the numeric cutoff + suffix.
   */
  readonly cutoffLabel?: string;
  readonly tier: CourseSchoolTier;
  /** Optional plain-language context shown on the active row. */
  readonly note?: string;
}

export interface CourseSchoolCutoffSection {
  readonly eyebrow?: string;
  readonly headline: string;
  readonly headlineAccent?: string;
  readonly headlineSuffix?: string;
  readonly subline?: string;
  /** Suffix appended to numeric cutoffs in the UI (e.g. "%" for TEAS). */
  readonly cutoffSuffix?: string;
  readonly schools: readonly CourseSchoolCutoff[];
}

/* ------------------------------------------------------------------
 * Authorship · Stats + optional QC steps for the content-credibility
 * block. Reuses CourseStat shape for the headline numbers.
 * ------------------------------------------------------------------ */

export interface CourseAuthorshipSection {
  readonly eyebrow?: string;
  readonly headline: string;
  readonly headlineAccent?: string;
  /** Optional text rendered after the accent. */
  readonly headlineSuffix?: string;
  readonly subline?: string;
  readonly stats: readonly CourseStat[];
  /** Optional override for the 4-step review checklist. */
  readonly qcSteps?: readonly string[];
}

/* ------------------------------------------------------------------
 * NGN Angle · NCLEX signature opener. Names the 2023 NGN redesign and
 * tables the 7 Next Gen item types (what each tests, where students
 * fail) so the visitor sees the differentiator before any pitch.
 * ------------------------------------------------------------------ */

export interface CourseNgnAngleItem {
  readonly id: string;
  /** Item-type name, e.g. "Bow-tie". */
  readonly itemType: string;
  /** What the item type tests. */
  readonly tests: string;
  /** The common failure mode for this item type. */
  readonly fail: string;
}

export interface CourseNgnAngleSection {
  readonly eyebrow?: string;
  readonly headline: string;
  readonly headlineAccent?: string;
  readonly headlineSuffix?: string;
  readonly subline?: string;
  /** Optional "why this matters" paragraph rendered under the intro. */
  readonly why?: string;
  readonly items: readonly CourseNgnAngleItem[];
  /** Optional closing takeaway line. */
  readonly takeaway?: string;
}

/* ------------------------------------------------------------------
 * Test-Plan Coverage · Item counts per Client Needs category against
 * the official test-plan weights — defuses the "you pad pharm" critique.
 * ------------------------------------------------------------------ */

export interface CourseTestPlanRow {
  readonly id: string;
  readonly category: string;
  /** Official weighting band, e.g. "17–23%". */
  readonly weight: string;
  /** Item count in the bank for this category, e.g. "600+". */
  readonly items: string;
}

export interface CourseTestPlanSection {
  readonly eyebrow?: string;
  readonly headline: string;
  readonly headlineAccent?: string;
  readonly headlineSuffix?: string;
  readonly subline?: string;
  readonly rows: readonly CourseTestPlanRow[];
  readonly takeaway?: string;
}

/* ------------------------------------------------------------------
 * Self-Paced Advantage · Reframes "no live cohort" as a positive.
 * CMS-driven so each exam can phrase the three advantages in its own
 * voice (was previously hardcoded in the component).
 * ------------------------------------------------------------------ */

export type CourseSelfPacedIcon = 'calendar-x' | 'smartphone' | 'rotate' | 'replay';

export interface CourseSelfPacedItem {
  readonly id: string;
  readonly icon: CourseSelfPacedIcon;
  readonly title: string;
  readonly description: string;
}

export interface CourseSelfPacedSection {
  readonly eyebrow?: string;
  readonly headline: string;
  readonly headlineAccent?: string;
  readonly headlineSuffix?: string;
  readonly subline?: string;
  readonly items: readonly CourseSelfPacedItem[];
}

/* ------------------------------------------------------------------
 * Final CTA · Per-course override of the shared sections/final-cta
 * singleton. When present, the page renders this exam-specific closing
 * block instead of the page-agnostic shared one.
 * ------------------------------------------------------------------ */

export interface CourseFinalCtaOverride {
  readonly eyebrow?: string;
  readonly headline: string;
  readonly headlineAccent?: string;
  readonly body?: string;
  readonly bullets: readonly string[];
  readonly primaryCta: CourseCta;
  readonly secondaryCta: CourseCta;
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
  /**
   * Per-entry SEO overrides from the course blueprint. `og_image` is omitted
   * because each course ships a dynamic `opengraph-image.tsx` that wins over
   * config — a CMS course og_image can't take effect. `description` lives on
   * `metaDescription` above (the seo_metadata `meta_description`). Common fields
   * come from {@link CmsSeoOverrides}.
   */
  readonly seo?: CmsSeoOverrides & {
    /** last_modified → schema.org Course `dateModified` (a freshness signal). */
    readonly lastModified?: string;
    /** enable_structured_data toggle — defaults to true when unset. */
    readonly structuredDataEnabled?: boolean;
  };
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
  /** Optional explicit comparison columns; when absent the table uses the pricing tiers. */
  readonly comparisonColumns?: readonly CourseComparisonColumn[];
  /** CMS-driven section headers for sections whose copy was once hardcoded. */
  readonly pricingHeader?: CourseSectionHeader;
  readonly instructorsHeader?: CourseSectionHeader;
  readonly caseStudiesHeader?: CourseSectionHeader;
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

  // Conversion-blueprint sections — populated for HESI A2, TEAS 7,
  // NCLEX-RN, and (when ready) NCLEX-PN. Optional means existing
  // fixtures that don't render these sections keep compiling.
  readonly whyChoose?: CourseWhyChooseSection;
  readonly howItWorks?: CourseHowItWorksSection;
  readonly testimonialsBlock?: CourseTestimonialsBlock;
  readonly retakeCost?: CourseRetakeCostSection;
  readonly authorship?: CourseAuthorshipSection;
  readonly passFeedEvents?: readonly CoursePassFeedEvent[];

  // Page-specific signature sections — distinct landing-page personality
  // per exam. HESI uses subjectMatrix; TEAS uses schoolCutoffs.
  readonly subjectMatrix?: CourseSubjectMatrixSection;
  readonly schoolCutoffs?: CourseSchoolCutoffSection;

  // NCLEX signature + shared conversion sections added for the human
  // content pass. All optional so courses that omit them keep compiling.
  readonly ngnAngle?: CourseNgnAngleSection;
  readonly testPlanCoverage?: CourseTestPlanSection;
  readonly selfPaced?: CourseSelfPacedSection;
  /** Per-course closing CTA; overrides the shared sections/final-cta block. */
  readonly finalCta?: CourseFinalCtaOverride;
  /** Fine-print footnote rendered near the footer (claims + trademark). */
  readonly legalDisclaimer?: string;
}
