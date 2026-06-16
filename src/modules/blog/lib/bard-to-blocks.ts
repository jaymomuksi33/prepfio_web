/**
 * Converts a Statamic Bard `body` GraphQL response into the app's `Block[]`.
 *
 * Statamic returns prose runs as an augmented HTML string (`BardText.text`)
 * and every banner/pullquote as a typed `Set_Body_*` object. This adapter
 * walks the node sequence, keeping each prose run as an `html` block (rendered
 * directly so tables/images/marks come through natively) and mapping each set
 * to its `BannerBlock` by `__typename`.
 */
import { filterStrings } from '@/modules/cms/lib/map';
import type { Block } from '../types/blocks';
import type { BannerBlock, CohortStatus, PriceTier } from '../types/banners';

interface Cta {
  readonly cta_label: string;
  readonly cta_href: string;
}

type BodyNode =
  | { readonly __typename: 'BardText'; readonly text: string }
  | ({ readonly __typename: 'Set_Body_Pullquote'; readonly pull_text: string; readonly attribution: string | null })
  | (Cta & { readonly __typename: 'Set_Body_Offer'; readonly eyebrow: string | null; readonly headline: string; readonly italic_accent: string | null; readonly body: string })
  | (Cta & { readonly __typename: 'Set_Body_Quote'; readonly quote: string; readonly name: string; readonly q_credentials: string | null; readonly exam_score: string | null; readonly avatar_initials: string | null })
  | (Cta & { readonly __typename: 'Set_Body_Stat'; readonly eyebrow: string | null; readonly value: string; readonly label: string; readonly caption: string })
  | (Cta & { readonly __typename: 'Set_Body_Checklist'; readonly eyebrow: string | null; readonly title: string; readonly items: ReadonlyArray<string | null> })
  | (Cta & { readonly __typename: 'Set_Body_Diagnostic'; readonly badge: string; readonly headline: string; readonly italic_accent: string | null; readonly bullets: ReadonlyArray<string | null>; readonly disclaimer: string | null })
  | (Cta & { readonly __typename: 'Set_Body_Comparison'; readonly title: string; readonly us_label: string; readonly us_items: ReadonlyArray<string | null>; readonly them_label: string; readonly them_items: ReadonlyArray<string | null> })
  | (Cta & { readonly __typename: 'Set_Body_CohortUrgency'; readonly headline: string; readonly cu_subline: string; readonly cohorts: ReadonlyArray<{ readonly start_date: string; readonly label: string; readonly status: { readonly value: string | null } | null } | null> | null })
  | (Cta & { readonly __typename: 'Set_Body_Roadmap'; readonly title: string; readonly rm_subline: string | null; readonly rm_steps: ReadonlyArray<{ readonly week: string; readonly label: string; readonly note: string } | null> | null })
  | { readonly __typename: 'Set_Body_Video'; readonly eyebrow: string | null; readonly title: string; readonly subject: string; readonly duration: string; readonly cta_href: string; readonly thumbnail_src: string | null }
  | { readonly __typename: 'Set_Body_Newsletter'; readonly eyebrow: string | null; readonly headline: string; readonly italic_accent: string | null; readonly value_props: ReadonlyArray<string | null>; readonly submit_label: string }
  | (Cta & { readonly __typename: 'Set_Body_PassGuarantee'; readonly headline: string; readonly italic_accent: string | null; readonly body: string; readonly proof_points: ReadonlyArray<string | null> })
  | (Cta & { readonly __typename: 'Set_Body_ClinicalCase'; readonly eyebrow: string | null; readonly case_title: string; readonly stem: string; readonly options: ReadonlyArray<string | null>; readonly correct_index: number; readonly rationale: string })
  | (Cta & { readonly __typename: 'Set_Body_DrugCard'; readonly drug: string; readonly drug_class: string; readonly mechanism: string; readonly key_teaching: ReadonlyArray<string | null>; readonly watch_for: ReadonlyArray<string | null> })
  | (Cta & { readonly __typename: 'Set_Body_LabPanel'; readonly title: string; readonly lp_subline: string | null; readonly rows: ReadonlyArray<{ readonly label: string; readonly normal: string; readonly critical: string } | null> | null })
  | (Cta & { readonly __typename: 'Set_Body_PriorityFramework'; readonly title: string; readonly pf_subline: string | null; readonly levels: ReadonlyArray<{ readonly label: string; readonly note: string } | null> | null })
  | (Cta & { readonly __typename: 'Set_Body_CatBand'; readonly title: string; readonly cb_subline: string; readonly current_band: number; readonly passing_line: number; readonly marker_caption: string })
  | (Cta & { readonly __typename: 'Set_Body_PriceTier'; readonly headline: string; readonly pt_subline: string | null; readonly tiers: ReadonlyArray<{ readonly name: string; readonly price: string; readonly tagline: string; readonly features: ReadonlyArray<string | null>; readonly highlight: boolean | null } | null> | null })
  | (Cta & { readonly __typename: 'Set_Body_ExamCountdown'; readonly headline: string; readonly italic_accent: string | null; readonly days_out: number; readonly exam_label: string; readonly exam_date: string; readonly body: string })
  | (Cta & { readonly __typename: 'Set_Body_RetakerSupport'; readonly eyebrow: string | null; readonly headline: string; readonly italic_accent: string | null; readonly body: string; readonly rs_steps: ReadonlyArray<string | null> })
  | (Cta & { readonly __typename: 'Set_Body_InstructorSpotlight'; readonly eyebrow: string | null; readonly name: string; readonly is_credentials: string; readonly role: string; readonly specialty: string; readonly quote: string; readonly author: { readonly slug: string } | null });

export type PostBodyNode = BodyNode;

const COHORT_STATUSES = ['open', 'filling', 'few-left', 'sold-out'] as const;

const cta = (n: Cta): { readonly label: string; readonly href: string } => ({ label: n.cta_label, href: n.cta_href });

const opt = (v: string | null): { italicAccent?: string } => (v ? { italicAccent: v } : {});

/* ── Set node → BannerBlock ─────────────────────────────────────────────── */

function bannerFromNode(n: Exclude<BodyNode, { __typename: 'BardText' | 'Set_Body_Pullquote' }>): BannerBlock {
  switch (n.__typename) {
    case 'Set_Body_Offer':
      return { kind: 'offer', ...(n.eyebrow ? { eyebrow: n.eyebrow } : {}), headline: n.headline, ...opt(n.italic_accent), body: n.body, ctaLabel: n.cta_label, ctaHref: n.cta_href };
    case 'Set_Body_Quote':
      return { kind: 'quote', quote: n.quote, name: n.name, ...(n.q_credentials ? { credentials: n.q_credentials } : {}), ...(n.exam_score ? { examScore: n.exam_score } : {}), ...(n.avatar_initials ? { avatarInitials: n.avatar_initials } : {}), cta: cta(n) };
    case 'Set_Body_Stat':
      return { kind: 'stat', ...(n.eyebrow ? { eyebrow: n.eyebrow } : {}), value: n.value, label: n.label, caption: n.caption, cta: cta(n) };
    case 'Set_Body_Checklist':
      return { kind: 'checklist', ...(n.eyebrow ? { eyebrow: n.eyebrow } : {}), title: n.title, items: filterStrings(n.items), cta: cta(n) };
    case 'Set_Body_Diagnostic':
      return { kind: 'diagnostic', badge: n.badge, headline: n.headline, ...opt(n.italic_accent), bullets: filterStrings(n.bullets), cta: cta(n), ...(n.disclaimer ? { disclaimer: n.disclaimer } : {}) };
    case 'Set_Body_Comparison':
      return { kind: 'comparison', title: n.title, us: { label: n.us_label, items: filterStrings(n.us_items) }, them: { label: n.them_label, items: filterStrings(n.them_items) }, cta: cta(n) };
    case 'Set_Body_CohortUrgency':
      return {
        kind: 'cohort-urgency', headline: n.headline, subline: n.cu_subline,
        cohorts: (n.cohorts ?? []).filter((c): c is { start_date: string; label: string; status: { value: string | null } | null } => c !== null).map((c) => ({ startDate: c.start_date, label: c.label, status: (COHORT_STATUSES.find((s) => s === c.status?.value) ?? 'open') satisfies CohortStatus })),
        cta: cta(n),
      };
    case 'Set_Body_Roadmap':
      return { kind: 'roadmap', title: n.title, ...(n.rm_subline ? { subline: n.rm_subline } : {}), steps: (n.rm_steps ?? []).filter((s): s is { week: string; label: string; note: string } => s !== null).map((s) => ({ week: s.week, label: s.label, note: s.note })), cta: cta(n) };
    case 'Set_Body_Video':
      return { kind: 'video', ...(n.eyebrow ? { eyebrow: n.eyebrow } : {}), title: n.title, subject: n.subject, duration: n.duration, ctaHref: n.cta_href, ...(n.thumbnail_src ? { thumbnailSrc: n.thumbnail_src } : {}) };
    case 'Set_Body_Newsletter':
      return { kind: 'newsletter', ...(n.eyebrow ? { eyebrow: n.eyebrow } : {}), headline: n.headline, ...opt(n.italic_accent), valueProps: filterStrings(n.value_props), submitLabel: n.submit_label };
    case 'Set_Body_PassGuarantee':
      return { kind: 'pass-guarantee', headline: n.headline, ...opt(n.italic_accent), body: n.body, proofPoints: filterStrings(n.proof_points), cta: cta(n) };
    case 'Set_Body_ClinicalCase':
      return { kind: 'clinical-case', ...(n.eyebrow ? { eyebrow: n.eyebrow } : {}), caseTitle: n.case_title, stem: n.stem, options: filterStrings(n.options), correctIndex: n.correct_index, rationale: n.rationale, cta: cta(n) };
    case 'Set_Body_DrugCard':
      return { kind: 'drug-card', drug: n.drug, drugClass: n.drug_class, mechanism: n.mechanism, keyTeaching: filterStrings(n.key_teaching), watchFor: filterStrings(n.watch_for), cta: cta(n) };
    case 'Set_Body_LabPanel':
      return { kind: 'lab-panel', title: n.title, ...(n.lp_subline ? { subline: n.lp_subline } : {}), rows: (n.rows ?? []).filter((r): r is { label: string; normal: string; critical: string } => r !== null).map((r) => ({ label: r.label, normal: r.normal, critical: r.critical })), cta: cta(n) };
    case 'Set_Body_PriorityFramework': {
      const L = (n.levels ?? []).filter((t): t is { label: string; note: string } => t !== null).map((t) => ({ label: t.label, note: t.note }));
      const blank = { label: '', note: '' };
      const tiers: readonly [typeof blank, typeof blank, typeof blank, typeof blank, typeof blank] = [
        L[0] ?? blank, L[1] ?? blank, L[2] ?? blank, L[3] ?? blank, L[4] ?? blank,
      ];
      return { kind: 'priority-framework', title: n.title, ...(n.pf_subline ? { subline: n.pf_subline } : {}), tiers, cta: cta(n) };
    }
    case 'Set_Body_CatBand':
      return { kind: 'cat-band', title: n.title, subline: n.cb_subline, currentBand: n.current_band, passingLine: n.passing_line, markerCaption: n.marker_caption, cta: cta(n) };
    case 'Set_Body_PriceTier': {
      const t = (n.tiers ?? []).filter((x): x is { name: string; price: string; tagline: string; features: ReadonlyArray<string | null>; highlight: boolean | null } => x !== null).map((x): PriceTier => ({ name: x.name, price: x.price, tagline: x.tagline, features: filterStrings(x.features), ...(x.highlight ? { highlight: true } : {}) }));
      const blankTier: PriceTier = { name: '', price: '', tagline: '', features: [] };
      const tiers: readonly [PriceTier, PriceTier, PriceTier] = [t[0] ?? blankTier, t[1] ?? blankTier, t[2] ?? blankTier];
      return { kind: 'price-tier', headline: n.headline, ...(n.pt_subline ? { subline: n.pt_subline } : {}), tiers, cta: cta(n) };
    }
    case 'Set_Body_ExamCountdown':
      return { kind: 'exam-countdown', headline: n.headline, ...opt(n.italic_accent), daysOut: n.days_out, examLabel: n.exam_label, examDate: n.exam_date, body: n.body, cta: cta(n) };
    case 'Set_Body_RetakerSupport':
      return { kind: 'retaker-support', ...(n.eyebrow ? { eyebrow: n.eyebrow } : {}), headline: n.headline, ...opt(n.italic_accent), body: n.body, steps: filterStrings(n.rs_steps), cta: cta(n) };
    case 'Set_Body_InstructorSpotlight':
      return { kind: 'instructor-spotlight', ...(n.eyebrow ? { eyebrow: n.eyebrow } : {}), authorSlug: n.author?.slug ?? '', name: n.name, credentials: n.is_credentials, role: n.role, specialty: n.specialty, quote: n.quote, cta: cta(n) };
  }
}

/** Convert a Statamic Bard `body` array into the app's Block[]. */
export function bardToBlocks(body: ReadonlyArray<BodyNode | null> | null): Block[] {
  const blocks: Block[] = [];
  for (const node of body ?? []) {
    if (!node) continue;
    if (node.__typename === 'BardText') {
      blocks.push({ kind: 'html', html: node.text });
    } else if (node.__typename === 'Set_Body_Pullquote') {
      blocks.push({ kind: 'pullquote', text: node.pull_text, ...(node.attribution ? { attribution: node.attribution } : {}) });
    } else {
      blocks.push({ kind: 'banner', banner: bannerFromNode(node) });
    }
  }
  return blocks;
}
