/**
 * Domain types for the shared landing-section singletons. Each section is one
 * entry in the Statamic `sections` collection (one blueprint per section,
 * slug = section key) and is reused wherever the component appears (home page,
 * course pages, about). Layout/SVGs/icons stay in the components; the CMS owns
 * the copy + icon keys.
 */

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
