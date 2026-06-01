/**
 * Domain types for the structured marketing/legal pages that are edited as
 * single entries in the Statamic `pages` collection (one blueprint per page).
 *
 * Each page's layout, styling, and icon SVGs live in the page component; the
 * CMS owns every word plus icon *keys* (mapped to lucide components in code).
 * Mirrors the structured-entry pattern used by `courses` — see
 * `@/modules/courses/types`.
 */
import type {
  CourseFaqItem,
  CourseFeatureGrid,
  CourseHowItWorksSection,
  CourseTestimonialsBlock,
  CourseWhyChooseSection,
} from '@/modules/courses/types';
import type { SubExamCard } from '@/modules/exams/components/sections/sub-exam-grid';

/* ------------------------------------------------------------------
 * NCLEX hub (`pages/nclex-hub`) — the only landing page without its own
 * course entry; it composes live NCLEX-RN/PN pricing with its own bespoke
 * sections. Every word is CP-owned; layout + price interpolation stay in code.
 * ------------------------------------------------------------------ */

export interface NclexHubStat {
  readonly value: string;
  readonly label: string;
  readonly emphasis: boolean;
}
export interface NclexHubHero {
  readonly eyebrow: string;
  readonly headline: string;
  readonly headlineAccent: string;
  readonly lead: string;
  readonly ctaCaption: string;
  readonly ratingValue: string;
  readonly ratingCaption: string;
  readonly stats: readonly NclexHubStat[];
}
export interface NclexHubPassEvent {
  readonly name: string;
  readonly city: string;
  readonly outcome: string;
  readonly time: string;
}
export interface NclexHubSubExamSection {
  readonly eyebrow: string;
  readonly headline: string;
  readonly subline: string;
  readonly cards: readonly SubExamCard[];
}
/** Section header for the shared NGN demo grid (cards live in `sections/ngn-demo`). */
export interface NclexHubNgnHeader {
  readonly eyebrow: string;
  readonly headline: string;
  readonly headlineAccent: string;
  readonly headlineSuffix: string;
  readonly subline: string;
}
export interface NclexHubCostCard {
  readonly exam: string;
  readonly total: string;
  readonly rows: readonly { readonly value: string; readonly label: string }[];
}
export interface NclexHubCostOfFailing {
  readonly eyebrow: string;
  readonly headline: string;
  readonly headlineAccent: string;
  readonly lead: string;
  readonly cards: readonly NclexHubCostCard[];
}
/** A final-CTA routing card. The live `From $X/90 days` price is prepended in code. */
export interface NclexHubCtaCard {
  readonly eyebrow: string;
  readonly title: string;
  readonly statsSuffix: string;
}
export interface NclexHubFinalCta {
  readonly eyebrow: string;
  readonly headline: string;
  readonly headlineAccent: string;
  readonly lead: string;
  readonly footnote: string;
  readonly rnCard: NclexHubCtaCard;
  readonly pnCard: NclexHubCtaCard;
}
export interface NclexHubContent {
  readonly meta: PageMeta;
  readonly hero: NclexHubHero;
  readonly passFeed: readonly NclexHubPassEvent[];
  readonly subExam: NclexHubSubExamSection;
  readonly featureGrid: CourseFeatureGrid;
  readonly ngnHeader: NclexHubNgnHeader;
  readonly whyChoose: CourseWhyChooseSection;
  readonly howItWorks: CourseHowItWorksSection;
  readonly testimonials: CourseTestimonialsBlock;
  readonly costOfFailing: NclexHubCostOfFailing;
  readonly faq: readonly CourseFaqItem[];
  readonly finalCta: NclexHubFinalCta;
}

/** SEO metadata shared by every structured page (from the `seo_metadata` fieldset). */
export interface PageMeta {
  readonly title: string;
  readonly description: string;
}

/* ─── Refund policy page ──────────────────────────────────────────────── */

/** Icon key for a refund "how it works" step — mapped to a lucide icon in code. */
export type RefundStepIcon = 'mail' | 'calendar' | 'dollar' | 'shield' | 'check' | 'clock';

export interface RefundStep {
  readonly icon: RefundStepIcon;
  readonly title: string;
  readonly body: string;
}

export interface RefundPage {
  readonly meta: PageMeta;
  readonly hero: {
    readonly eyebrow: string;
    readonly h1: string;
    readonly h1Accent: string;
    readonly lead: string;
    readonly primaryLabel: string;
    readonly primaryHref: string;
    readonly secondaryLabel: string;
    readonly secondaryHref: string;
    readonly trustLine: string;
  };
  readonly how: {
    readonly eyebrow: string;
    readonly headline: string;
    readonly headlineAccent: string;
    readonly steps: readonly RefundStep[];
  };
  readonly fineprint: {
    readonly eyebrow: string;
    readonly headline: string;
    readonly headlineAccent: string;
    readonly lead: string;
    readonly covered: readonly string[];
    readonly notCovered: readonly string[];
  };
  readonly guarantee: {
    readonly eyebrow: string;
    readonly headline: string;
    readonly headlineAccent: string;
    readonly body: string;
    readonly cta1Label: string;
    readonly cta1Href: string;
    readonly cta2Label: string;
    readonly cta2Href: string;
  };
  readonly final: {
    readonly headline: string;
    readonly headlineAccent: string;
    readonly body: string;
    readonly signupLabel: string;
    readonly emailLabel: string;
    readonly emailHref: string;
  };
}

/* ─── Affiliates page ─────────────────────────────────────────────────── */

/** Icon key for an affiliates card — mapped to a lucide icon in code. */
export type AffiliateIcon = 'dollar' | 'trend' | 'wand' | 'mail' | 'book' | 'headphones' | 'users';

export interface AffiliatePerk {
  readonly icon: AffiliateIcon;
  readonly label: string;
  readonly body: string;
}

export interface AffiliatePersona {
  readonly icon: AffiliateIcon;
  readonly title: string;
  readonly body: string;
}

export interface AffiliateStep {
  readonly step: string;
  readonly title: string;
  readonly body: string;
}

/** A "what we won't do" item: a bold lead clause followed by explanatory body. */
export interface AffiliateFairItem {
  readonly bold: string;
  readonly body: string;
}

export interface AffiliatesPage {
  readonly meta: PageMeta;
  readonly hero: {
    readonly eyebrow: string;
    readonly h1: string;
    readonly h1Accent: string;
    readonly lead: string;
    readonly primaryLabel: string;
    readonly primaryHref: string;
    readonly secondaryLabel: string;
    readonly secondaryHref: string;
    readonly perks: readonly AffiliatePerk[];
  };
  readonly whoFor: {
    readonly eyebrow: string;
    readonly headline: string;
    readonly headlineAccent: string;
    readonly personas: readonly AffiliatePersona[];
  };
  readonly how: {
    readonly eyebrow: string;
    readonly headline: string;
    readonly headlineAccent: string;
    readonly steps: readonly AffiliateStep[];
  };
  readonly fairPrint: {
    readonly heading: string;
    readonly items: readonly AffiliateFairItem[];
  };
  readonly final: {
    readonly headline: string;
    readonly headlineAccent: string;
    readonly body: string;
    readonly emailLabel: string;
    readonly emailHref: string;
    readonly secondaryLabel: string;
    readonly secondaryHref: string;
  };
}

/* ─── For Schools page ────────────────────────────────────────────────── */

/** Icon key for a for-schools card — mapped to a lucide icon in code. */
export type SchoolIcon = 'chart' | 'clipboard' | 'graduation' | 'calendar' | 'shield' | 'users' | 'check';

/** Accent tone for a trust-strip item. */
export type SchoolTrustTone = 'success' | 'accent' | 'warning';

export interface SchoolValueProp {
  readonly icon: SchoolIcon;
  readonly title: string;
  readonly body: string;
}

export interface SchoolStat {
  readonly value: string;
  readonly label: string;
}

export interface SchoolStep {
  readonly step: string;
  readonly title: string;
  readonly body: string;
}

export interface SchoolTrustItem {
  readonly icon: SchoolIcon;
  readonly tone: SchoolTrustTone;
  readonly title: string;
  readonly body: string;
}

export interface ForSchoolsPage {
  readonly meta: PageMeta;
  readonly hero: {
    readonly eyebrow: string;
    readonly h1: string;
    readonly h1Accent: string;
    readonly lead: string;
    readonly primaryLabel: string;
    readonly primaryHref: string;
    readonly secondaryLabel: string;
    readonly secondaryHref: string;
    readonly stats: readonly SchoolStat[];
  };
  readonly valueProps: {
    readonly eyebrow: string;
    readonly headline: string;
    readonly headlineAccent: string;
    readonly items: readonly SchoolValueProp[];
  };
  readonly process: {
    readonly eyebrow: string;
    readonly headline: string;
    readonly headlineAccent: string;
    readonly lead: string;
    readonly steps: readonly SchoolStep[];
  };
  readonly trust: {
    readonly items: readonly SchoolTrustItem[];
  };
  readonly contact: {
    readonly eyebrow: string;
    readonly headline: string;
    readonly headlineAccent: string;
    readonly body: string;
    readonly emailLabel: string;
    readonly emailHref: string;
    readonly secondaryLabel: string;
    readonly secondaryHref: string;
    readonly footnote: string;
  };
}

/* ─── About page ──────────────────────────────────────────────────────── */

/** Icon key for a program-family / pipeline / principle card. */
export type AboutIcon =
  | 'graduation' | 'clipboard' | 'trophy' | 'microscope' | 'heartpulse' | 'stethoscope'
  | 'pen' | 'flask' | 'shield';

/** Dot tone for a hero micro-credibility chip. */
export type AboutMicroTone = 'success' | 'accent' | 'warning';

/** Type treatment for a placeholder press-logo wordmark. */
export type PressLogoStyle = 'serif-italic' | 'display-black' | 'mono' | 'serif-bold' | 'serif-light' | 'display-caps';

export interface AboutMicroStat {
  readonly tone: AboutMicroTone;
  readonly text: string;
}

export interface PressLogo {
  readonly name: string;
  readonly style: PressLogoStyle;
}

export interface AboutStoryAct {
  readonly year: string;
  readonly month: string;
  readonly title: string;
  readonly body: string;
}

export interface AboutProduct {
  readonly href: string;
  readonly name: string;
  readonly stat: string;
  readonly blurb: string;
}

export interface AboutFamily {
  readonly id: string;
  readonly eyebrow: string;
  readonly name: string;
  readonly body: string;
  readonly hubHref: string;
  readonly photo: string;
  readonly icon: AboutIcon;
  readonly products: readonly AboutProduct[];
}

export interface AboutPipelineStep {
  readonly icon: AboutIcon;
  readonly step: string;
  readonly title: string;
  readonly body: string;
}

export interface AboutPrinciple {
  readonly icon: AboutIcon;
  readonly title: string;
  readonly body: string;
}

export interface AboutTeamMember {
  readonly photo: string;
  readonly role: string;
  readonly creds: string;
}

export interface AboutReceipt {
  readonly value: string;
  readonly label: string;
  readonly note: string;
}

export interface AboutFaqItem {
  readonly id: string;
  readonly q: string;
  readonly a: string;
}

export interface AboutPage {
  readonly meta: PageMeta;
  readonly hero: {
    readonly eyebrow: string;
    readonly h1Pre: string;
    readonly h1Accent: string;
    readonly h1Post: string;
    readonly lead: string;
    readonly primaryLabel: string;
    readonly secondaryLabel: string;
    readonly secondaryHref: string;
    readonly micro: readonly AboutMicroStat[];
    readonly image: string;
    readonly statValue: string;
    readonly statLabel: string;
    readonly quoteText: string;
  };
  readonly trustRibbon: {
    readonly rating: string;
    readonly ratingLabel: string;
    readonly reviewCount: string;
    readonly props: readonly string[];
  };
  readonly press: {
    readonly eyebrow: string;
    readonly subline: string;
    readonly logos: readonly PressLogo[];
  };
  readonly story: {
    readonly eyebrow: string;
    readonly headline: string;
    readonly headlineAccent: string;
    readonly acts: readonly AboutStoryAct[];
  };
  readonly programs: {
    readonly eyebrow: string;
    readonly headline: string;
    readonly headlineAccent: string;
    readonly body: string;
    readonly ctaLabel: string;
    readonly ctaHref: string;
    readonly families: readonly AboutFamily[];
  };
  readonly letter: {
    readonly portrait: string;
    readonly caption: string;
    readonly stamp: string;
    readonly eyebrow: string;
    readonly headline: string;
    readonly headlineAccent: string;
    readonly paragraphs: readonly string[];
    readonly signatureNames: string;
    readonly signatureCredentials: string;
    readonly locationDate: string;
  };
  readonly video: {
    readonly eyebrow: string;
    readonly headline: string;
    readonly headlineAccent: string;
    readonly lead: string;
    readonly poster: string;
    readonly duration: string;
    readonly chapters: string;
  };
  readonly methodology: {
    readonly eyebrow: string;
    readonly headline: string;
    readonly headlineAccent: string;
    readonly lead: string;
    readonly pipeline: readonly AboutPipelineStep[];
  };
  readonly principles: {
    readonly eyebrow: string;
    readonly headline: string;
    readonly headlineAccent: string;
    readonly items: readonly AboutPrinciple[];
  };
  readonly team: {
    readonly eyebrow: string;
    readonly headline: string;
    readonly headlineAccent: string;
    readonly lead: string;
    readonly members: readonly AboutTeamMember[];
  };
  readonly receipts: {
    readonly eyebrow: string;
    readonly headline: string;
    readonly headlineAccent: string;
    readonly items: readonly AboutReceipt[];
    readonly footnote: string;
  };
  readonly guarantee: {
    readonly eyebrow: string;
    readonly headline: string;
    readonly headlineAccent: string;
    readonly sealText: string;
    readonly bullets: readonly string[];
    readonly footnote: string;
  };
  readonly testimonials: {
    readonly eyebrow: string;
    readonly headline: string;
    readonly headlineAccent: string;
  };
  readonly faq: {
    readonly eyebrow: string;
    readonly headline: string;
    readonly headlineAccent: string;
    readonly asideNote: string;
    readonly contactEmail: string;
    readonly items: readonly AboutFaqItem[];
  };
  readonly finalCta: {
    readonly image: string;
    readonly eyebrow: string;
    readonly headline: string;
    readonly headlineAccent: string;
    readonly lead: string;
    readonly primaryLabel: string;
    readonly secondaryLabel: string;
    readonly secondaryHref: string;
    readonly tertiaryLabel: string;
    readonly tertiaryHref: string;
  };
}

/* ─── Home overlay ────────────────────────────────────────────────────── */

/**
 * The reorderable / toggleable homepage blocks. The hero is always rendered
 * first (with optional overrides) and is not part of this list. Each key maps
 * to a section component in src/app/page.tsx.
 */
export type HomeSectionKey =
  | 'credential-strip'
  | 'problem'
  | 'exams'
  | 'steps'
  | 'outcomes'
  | 'testimonials'
  | 'pricing'
  | 'why-choose'
  | 'features'
  | 'pass-prediction'
  | 'stats'
  | 'faq'
  | 'final-cta';

export interface HomeSection {
  readonly key: HomeSectionKey;
  readonly enabled: boolean;
}

/**
 * Optional per-homepage hero overrides. Empty strings mean "fall back to the
 * site-wide globals hero" — the homepage doesn't have to restate hero copy.
 */
export interface HomeHeroOverride {
  readonly eyebrow: string;
  readonly headline: string;
  readonly headlineAccent: string;
  readonly subheadline: string;
  readonly primaryCta: string;
  readonly secondaryCta: string;
  readonly secondaryHref: string;
}

export interface HomeConfig {
  readonly meta: PageMeta;
  readonly heroOverride: HomeHeroOverride;
  readonly sections: readonly HomeSection[];
}
