/**
 * Banner blocks — discriminated union of the 20 in-article banner kits.
 *
 * Every banner variant is a `kind`-tagged object that carries only the fields
 * it needs. The renderer (`BannerRenderer`) exhaustively switches on `kind`
 * so adding a new variant produces a type error until every site has been
 * handled. No `unknown`, no `any`, no `as` — the type IS the contract.
 *
 * Variants split into two cohorts:
 *
 *   Generic editorial (10) — Offer, Quote, Stat, Checklist, Diagnostic,
 *     Comparison, CohortUrgency, Roadmap, Video, Newsletter. Workhorse
 *     blocks that show up in most blog templates.
 *
 *   Niche-native (10) — PassGuarantee, ClinicalCase, DrugCard,
 *     LabValuePanel, PriorityFramework, CATBand, PriceTier, ExamCountdown,
 *     RetakerSupport, InstructorSpotlight. Patterns specific to NCLEX /
 *     nursing prep that would not belong on a non-nursing site.
 *
 * When Statamic Bard is wired in, the Bard JSON → `BannerBlock[]` adapter
 * lives in one place (`bard-to-blocks.ts`). Components stay untouched.
 */

/** Status pill used by the cohort-urgency board. */
export type CohortStatus = 'open' | 'filling' | 'few-left' | 'sold-out';

// ── GENERIC EDITORIAL ─────────────────────────────────────────────────────

/** Course/cohort pitch with one strong CTA. */
export interface OfferBannerBlock {
  readonly kind: 'offer';
  readonly eyebrow?: string;
  readonly headline: string;
  /** Optional accent fragment rendered in italics inside the headline. */
  readonly italicAccent?: string;
  readonly body: string;
  readonly ctaLabel: string;
  readonly ctaHref: string;
}

/** Student testimonial with credentials + optional exam score. */
export interface QuoteBannerBlock {
  readonly kind: 'quote';
  readonly quote: string;
  readonly name: string;
  readonly credentials?: string;
  readonly examScore?: string;
  readonly avatarInitials?: string;
  readonly cta: { readonly label: string; readonly href: string };
}

/** Oversized single-data-point banner ("95% pass rate"). */
export interface StatBannerBlock {
  readonly kind: 'stat';
  readonly eyebrow?: string;
  readonly value: string;
  readonly label: string;
  readonly caption: string;
  readonly cta: { readonly label: string; readonly href: string };
}

/** Numbered actionable checklist. */
export interface ChecklistBannerBlock {
  readonly kind: 'checklist';
  readonly eyebrow?: string;
  readonly title: string;
  readonly items: readonly string[];
  readonly cta: { readonly label: string; readonly href: string };
}

/** Free assessment / lead-gen with stamped badge. */
export interface DiagnosticBannerBlock {
  readonly kind: 'diagnostic';
  readonly badge: string;
  readonly headline: string;
  readonly italicAccent?: string;
  readonly bullets: readonly string[];
  readonly cta: { readonly label: string; readonly href: string };
  readonly disclaimer?: string;
}

/** Testavia vs traditional study (us/them columns). */
export interface ComparisonBannerBlock {
  readonly kind: 'comparison';
  readonly title: string;
  readonly us: { readonly label: string; readonly items: readonly string[] };
  readonly them: { readonly label: string; readonly items: readonly string[] };
  readonly cta: { readonly label: string; readonly href: string };
}

/** Live cohort availability board. */
export interface CohortUrgencyBannerBlock {
  readonly kind: 'cohort-urgency';
  readonly headline: string;
  readonly subline: string;
  readonly cohorts: readonly {
    readonly startDate: string;
    readonly label: string;
    readonly status: CohortStatus;
  }[];
  readonly cta: { readonly label: string; readonly href: string };
}

/** Multi-step study plan / preparation roadmap. */
export interface RoadmapBannerBlock {
  readonly kind: 'roadmap';
  readonly title: string;
  readonly subline?: string;
  readonly steps: readonly {
    readonly week: string;
    readonly label: string;
    readonly note: string;
  }[];
  readonly cta: { readonly label: string; readonly href: string };
}

/** Course-preview video link. */
export interface VideoBannerBlock {
  readonly kind: 'video';
  readonly eyebrow?: string;
  readonly title: string;
  readonly subject: string;
  readonly duration: string;
  readonly ctaHref: string;
  /** Optional thumbnail URL. Falls back to gradient cover when omitted. */
  readonly thumbnailSrc?: string;
}

/** Email-signup lead capture. */
export interface NewsletterBannerBlock {
  readonly kind: 'newsletter';
  readonly eyebrow?: string;
  readonly headline: string;
  readonly italicAccent?: string;
  readonly valueProps: readonly string[];
  readonly submitLabel: string;
}

// ── NICHE-NATIVE (NURSING / NCLEX) ────────────────────────────────────────

/**
 * Money-back / pass-guarantee trust banner. Cyan rosette stamp, refund
 * copy, links to pricing. Used at the foot of conversion-heavy posts.
 */
export interface PassGuaranteeBannerBlock {
  readonly kind: 'pass-guarantee';
  readonly headline: string;
  readonly italicAccent?: string;
  readonly body: string;
  readonly proofPoints: readonly string[];
  readonly cta: { readonly label: string; readonly href: string };
}

/**
 * NGN-style clinical case study with a 4-option answer reveal. The
 * `correctIndex` field marks the right answer for the reveal state in
 * the showcase; in real posts, the reveal is interactive (out of scope
 * for the visual mockup — the reveal here is static).
 */
export interface ClinicalCaseBannerBlock {
  readonly kind: 'clinical-case';
  readonly eyebrow?: string;
  readonly caseTitle: string;
  readonly stem: string;
  readonly options: readonly string[];
  readonly correctIndex: number;
  readonly rationale: string;
  readonly cta: { readonly label: string; readonly href: string };
}

/**
 * Rx-pad-style drug reference card. Drug name + class header, three
 * sections (mechanism, key teaching, watch-for). Mono labels.
 */
export interface DrugCardBannerBlock {
  readonly kind: 'drug-card';
  readonly drug: string;
  readonly drugClass: string;
  readonly mechanism: string;
  readonly keyTeaching: readonly string[];
  readonly watchFor: readonly string[];
  readonly cta: { readonly label: string; readonly href: string };
}

/**
 * Tabular lab-value panel — EHR-style critical-values grid. Each row
 * carries label + normal range + the critical-flag value.
 */
export interface LabValuePanelBannerBlock {
  readonly kind: 'lab-panel';
  readonly title: string;
  readonly subline?: string;
  readonly rows: readonly {
    readonly label: string;
    readonly normal: string;
    readonly critical: string;
  }[];
  readonly cta: { readonly label: string; readonly href: string };
}

/**
 * Visual priority-framework pyramid (ABC → Acute → Safety → Maslow →
 * Now-vs-delegate). Renders as a 5-tier stack with triage-tag colour
 * coding.
 */
export interface PriorityFrameworkBannerBlock {
  readonly kind: 'priority-framework';
  readonly title: string;
  readonly subline?: string;
  /** Always 5 tiers; explicit so the visual treatment can rely on it. */
  readonly tiers: readonly [
    { readonly label: string; readonly note: string },
    { readonly label: string; readonly note: string },
    { readonly label: string; readonly note: string },
    { readonly label: string; readonly note: string },
    { readonly label: string; readonly note: string },
  ];
  readonly cta: { readonly label: string; readonly href: string };
}

/**
 * Visualisation of the CAT engine ability-band. Renders a horizontal
 * scale with the passing line, the reader's current band marker, and a
 * trajectory arrow. Demystifies the engine in a glance.
 */
export interface CATBandBannerBlock {
  readonly kind: 'cat-band';
  readonly title: string;
  readonly subline: string;
  /** 0–100, where the reader's band currently sits on the scale. */
  readonly currentBand: number;
  /** 0–100, the passing threshold. */
  readonly passingLine: number;
  /** Optional caption next to the marker. */
  readonly markerCaption: string;
  readonly cta: { readonly label: string; readonly href: string };
}

/**
 * Inline 3-tier price-comparison banner. Pass-first is the highlighted
 * tier. Each tier has price + 3-4 feature bullets.
 */
export interface PriceTier {
  readonly name: string;
  readonly price: string;
  readonly tagline: string;
  readonly features: readonly string[];
  /** Marks this tier as the "Most popular" / inverted column. */
  readonly highlight?: boolean;
}

export interface PriceTierBannerBlock {
  readonly kind: 'price-tier';
  readonly headline: string;
  readonly subline?: string;
  readonly tiers: readonly [PriceTier, PriceTier, PriceTier];
  readonly cta: { readonly label: string; readonly href: string };
}

/**
 * Days-until-NCLEX countdown banner. Static in the visual mockup; will
 * be wired to a user-set exam date when auth is in place.
 */
export interface ExamCountdownBannerBlock {
  readonly kind: 'exam-countdown';
  readonly headline: string;
  readonly italicAccent?: string;
  readonly daysOut: number;
  readonly examLabel: string;
  readonly examDate: string;
  readonly body: string;
  readonly cta: { readonly label: string; readonly href: string };
}

/**
 * Sympathetic, lower-key banner for nurses returning after a failed
 * first attempt. Warm tone, no urgency, recovery-plan preview.
 */
export interface RetakerSupportBannerBlock {
  readonly kind: 'retaker-support';
  readonly eyebrow?: string;
  readonly headline: string;
  readonly italicAccent?: string;
  readonly body: string;
  readonly steps: readonly string[];
  readonly cta: { readonly label: string; readonly href: string };
}

/**
 * Featured nurse-educator card. Avatar (generated initials), name,
 * credentials, teaching specialty, and a short quote.
 */
export interface InstructorSpotlightBannerBlock {
  readonly kind: 'instructor-spotlight';
  readonly eyebrow?: string;
  readonly authorSlug: string;
  readonly name: string;
  readonly credentials: string;
  readonly role: string;
  readonly specialty: string;
  readonly quote: string;
  readonly cta: { readonly label: string; readonly href: string };
}

// ── UNION ─────────────────────────────────────────────────────────────────

/**
 * Discriminated union of every banner variant. The single source of truth
 * the `BannerRenderer` switches over. Add new variants by appending to this
 * union — TypeScript will force every consumer to handle them.
 */
export type BannerBlock =
  | OfferBannerBlock
  | QuoteBannerBlock
  | StatBannerBlock
  | ChecklistBannerBlock
  | DiagnosticBannerBlock
  | ComparisonBannerBlock
  | CohortUrgencyBannerBlock
  | RoadmapBannerBlock
  | VideoBannerBlock
  | NewsletterBannerBlock
  | PassGuaranteeBannerBlock
  | ClinicalCaseBannerBlock
  | DrugCardBannerBlock
  | LabValuePanelBannerBlock
  | PriorityFrameworkBannerBlock
  | CATBandBannerBlock
  | PriceTierBannerBlock
  | ExamCountdownBannerBlock
  | RetakerSupportBannerBlock
  | InstructorSpotlightBannerBlock;

/** The literal `kind` strings — handy for IDE autocomplete and exhaustive maps. */
export type BannerKind = BannerBlock['kind'];
