/**
 * Domain types for the shared landing-section singletons. Each section is one
 * entry in the Statamic `sections` collection (one blueprint per section,
 * slug = section key) and is reused wherever the component appears (home page,
 * course pages, about). Layout/SVGs/icons stay in the components; the CMS owns
 * the copy + icon keys.
 */
import type {
  CourseNgnDemoCard,
  CourseNgnLayout,
} from '@/modules/courses/components/sections/course-ngn-demo-grid';

/* ngn-demo */

/**
 * The seven NGN item-type layouts, in option order. Used to narrow the GraphQL
 * `layout` select value to {@link CourseNgnLayout} without an `as` cast.
 */
export const NGN_LAYOUTS: readonly CourseNgnLayout[] = [
  'multi-select',
  'bowtie',
  'cloze',
  'matrix',
  'trend',
  'highlight',
  'cluster',
];

/**
 * The shared NGN demo grid singleton (`sections/ngn-demo`). The worked-example
 * cards are family-wide reference material reused on `/nclex` and `/nclex-rn`;
 * the per-page section header is sourced separately (page entry / singleton).
 */
export interface NgnDemoContent {
  readonly eyebrow: string;
  readonly headline: string;
  readonly headlineAccent: string;
  readonly headlineSuffix: string;
  readonly subline: string;
  readonly cards: readonly CourseNgnDemoCard[];
}

/* problem */
export interface ProblemPoint {
  readonly label: string;
  readonly body: string;
}
export interface ProblemContent {
  readonly eyebrow: string;
  readonly headline: string;
  readonly headlineAccent: string;
  readonly lead: string;
  readonly painPoints: readonly ProblemPoint[];
  readonly image: string;
  readonly failValue: string;
  readonly failLabel: string;
  readonly retakeValue: string;
  readonly retakeLabel: string;
  readonly waitValue: string;
  readonly waitLabel: string;
}

/* steps */
export interface Step {
  readonly n: string;
  readonly title: string;
  readonly body: string;
}
export interface StepsContent {
  readonly eyebrow: string;
  readonly headline: string;
  readonly headlineAccent: string;
  readonly steps: readonly Step[];
  readonly ctaLabel: string;
  readonly ctaNote: string;
}

/* outcomes */
export type OutcomeIcon = 'dollar' | 'timer' | 'shield' | 'briefcase';
export interface Outcome {
  readonly icon: OutcomeIcon;
  readonly stat: string;
  readonly statLabel: string;
  readonly headline: string;
  readonly body: string;
}
export interface OutcomesContent {
  readonly eyebrow: string;
  readonly headline: string;
  readonly headlineAccent: string;
  readonly lead: string;
  readonly items: readonly Outcome[];
}

/* why-choose */
export type WhyOthers = true | 'No' | 'Partial' | 'Mixed' | 'Some' | 'Limited' | 'Unknown' | 'Text only';
export interface WhyRow {
  readonly label: string;
  readonly others: WhyOthers;
}
export interface WhyChooseContent {
  readonly eyebrow: string;
  readonly headline: string;
  readonly headlineAccent: string;
  readonly lead: string;
  readonly rows: readonly WhyRow[];
  readonly footnote: string;
}

/* final-cta */
export type FinalCtaIcon = 'timer' | 'shield' | 'sparkles';
export interface TrustBullet {
  readonly icon: FinalCtaIcon;
  readonly label: string;
}
export interface FinalCtaContent {
  readonly eyebrow: string;
  readonly headline: string;
  readonly headlineAccent: string;
  readonly lead: string;
  readonly trustBullets: readonly TrustBullet[];
  readonly primaryLabel: string;
  readonly secondaryLabel: string;
  readonly secondaryHref: string;
  readonly quoteText: string;
  readonly quoteName: string;
  readonly quoteOutcome: string;
  readonly image: string;
  readonly stat1Label: string;
  readonly stat1Value: string;
  readonly stat2Label: string;
  readonly stat2Value: string;
}

/* credential-strip */
export interface LiveEvent {
  readonly name: string;
  readonly city: string;
  readonly exam: string;
  readonly score: string;
  readonly time: string;
}
export interface School {
  readonly name: string;
  readonly sub: string;
}
export interface CredentialStripContent {
  readonly rating: string;
  readonly ratingLabel: string;
  readonly reviewCount: string;
  readonly platforms: readonly string[];
  readonly liveEvents: readonly LiveEvent[];
  readonly schoolsLabel: string;
  readonly schools: readonly School[];
}

/* pass-prediction */
export interface FocusTopic {
  readonly label: string;
  readonly value: number;
}
export interface PassPredictionContent {
  readonly eyebrow: string;
  readonly headline: string;
  readonly headlineAccent: string;
  readonly lead: string;
  readonly bullets: readonly string[];
  readonly widgetTitle: string;
  readonly widgetMeta: string;
  readonly widgetScore: number;
  readonly widgetBandCaption: string;
  readonly focusLabel: string;
  readonly focus: readonly FocusTopic[];
}
