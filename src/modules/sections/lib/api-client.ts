import { cacheLife, cacheTag } from 'next/cache';
import { CACHE_DURATION_CONTENT } from '@/modules/core/lib/cache';
import { IS_CMS_MOCK } from '@/modules/cms/lib/mock-mode';
import { executeGraphQLQuery } from '@/modules/cms/lib/graphql-client';
import { type EntryResult, type LabeledValue, lv, oneOf } from '@/modules/cms/lib/map';
import {
  GET_CREDENTIAL_STRIP_SECTION_QUERY,
  GET_FINAL_CTA_SECTION_QUERY,
  GET_OUTCOMES_SECTION_QUERY,
  GET_PASS_PREDICTION_SECTION_QUERY,
  GET_PROBLEM_SECTION_QUERY,
  GET_STEPS_SECTION_QUERY,
  GET_WHY_CHOOSE_SECTION_QUERY,
} from './queries';
import {
  MOCK_CREDENTIAL_STRIP,
  MOCK_FINAL_CTA,
  MOCK_OUTCOMES,
  MOCK_PASS_PREDICTION,
  MOCK_PROBLEM,
  MOCK_STEPS,
  MOCK_WHY_CHOOSE,
} from './mock-data';
import type {
  CredentialStripContent,
  FinalCtaContent,
  FinalCtaIcon,
  OutcomeIcon,
  OutcomesContent,
  PassPredictionContent,
  ProblemContent,
  StepsContent,
  WhyChooseContent,
  WhyOthers,
} from '../types';

type LV = LabeledValue | null;

const str = (v: string | null | undefined): string => v ?? '';
const num = (v: number | null | undefined): number => v ?? 0;
const strs = (a: ReadonlyArray<string | null> | null | undefined): string[] =>
  (a ?? []).filter((s): s is string => typeof s === 'string');

/* problem */
interface ProblemPointRes { readonly label: string; readonly body: string }
interface ProblemRes {
  readonly eyebrow: string; readonly headline: string; readonly headline_accent: string | null; readonly lead: string | null;
  readonly ps_pain_points: ReadonlyArray<ProblemPointRes | null> | null;
  readonly image: string | null; readonly fail_value: string | null; readonly fail_label: string | null;
  readonly retake_value: string | null; readonly retake_label: string | null; readonly wait_value: string | null; readonly wait_label: string | null;
}
function mapProblem(e: ProblemRes): ProblemContent {
  return {
    eyebrow: e.eyebrow, headline: e.headline, headlineAccent: str(e.headline_accent), lead: str(e.lead),
    painPoints: (e.ps_pain_points ?? []).filter((p): p is ProblemPointRes => p !== null).map((p) => ({ label: p.label, body: p.body })),
    image: str(e.image), failValue: str(e.fail_value), failLabel: str(e.fail_label),
    retakeValue: str(e.retake_value), retakeLabel: str(e.retake_label), waitValue: str(e.wait_value), waitLabel: str(e.wait_label),
  };
}
export async function fetchProblemSection(): Promise<ProblemContent> {
  'use cache';
  cacheTag('sections', 'section:problem');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });
  if (IS_CMS_MOCK) return MOCK_PROBLEM;
  const result = await executeGraphQLQuery<EntryResult<ProblemRes>>(GET_PROBLEM_SECTION_QUERY);
  return result.entry ? mapProblem(result.entry) : MOCK_PROBLEM;
}

/* steps */
interface StepRes { readonly n: string; readonly title: string; readonly body: string }
interface StepsRes {
  readonly eyebrow: string; readonly headline: string; readonly headline_accent: string | null;
  readonly st_steps: ReadonlyArray<StepRes | null> | null; readonly cta_label: string | null; readonly cta_note: string | null;
}
function mapSteps(e: StepsRes): StepsContent {
  return {
    eyebrow: e.eyebrow, headline: e.headline, headlineAccent: str(e.headline_accent),
    steps: (e.st_steps ?? []).filter((s): s is StepRes => s !== null).map((s) => ({ n: s.n, title: s.title, body: s.body })),
    ctaLabel: str(e.cta_label), ctaNote: str(e.cta_note),
  };
}
export async function fetchStepsSection(): Promise<StepsContent> {
  'use cache';
  cacheTag('sections', 'section:steps');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });
  if (IS_CMS_MOCK) return MOCK_STEPS;
  const result = await executeGraphQLQuery<EntryResult<StepsRes>>(GET_STEPS_SECTION_QUERY);
  return result.entry ? mapSteps(result.entry) : MOCK_STEPS;
}

/* outcomes */
const OUTCOME_ICONS = ['dollar', 'timer', 'shield', 'briefcase'] as const;
interface OutcomeRes { readonly icon: LV; readonly stat: string; readonly stat_label: string | null; readonly headline: string; readonly body: string }
interface OutcomesRes {
  readonly eyebrow: string; readonly headline: string; readonly headline_accent: string | null; readonly lead: string | null;
  readonly oc_items: ReadonlyArray<OutcomeRes | null> | null;
}
function mapOutcomes(e: OutcomesRes): OutcomesContent {
  return {
    eyebrow: e.eyebrow, headline: e.headline, headlineAccent: str(e.headline_accent), lead: str(e.lead),
    items: (e.oc_items ?? []).filter((o): o is OutcomeRes => o !== null).map((o) => ({
      icon: oneOf<OutcomeIcon>(OUTCOME_ICONS, lv(o.icon), 'shield'), stat: o.stat, statLabel: str(o.stat_label), headline: o.headline, body: o.body,
    })),
  };
}
export async function fetchOutcomesSection(): Promise<OutcomesContent> {
  'use cache';
  cacheTag('sections', 'section:outcomes');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });
  if (IS_CMS_MOCK) return MOCK_OUTCOMES;
  const result = await executeGraphQLQuery<EntryResult<OutcomesRes>>(GET_OUTCOMES_SECTION_QUERY);
  return result.entry ? mapOutcomes(result.entry) : MOCK_OUTCOMES;
}

/* why-choose */
const WHY_OTHERS = ['No', 'Partial', 'Mixed', 'Some', 'Limited', 'Unknown', 'Text only'] as const;
interface WhyRowRes { readonly label: string; readonly others: LV }
interface WhyChooseRes {
  readonly eyebrow: string; readonly headline: string; readonly headline_accent: string | null; readonly lead: string | null;
  readonly wc_rows: ReadonlyArray<WhyRowRes | null> | null; readonly footnote: string | null;
}
function mapOthers(v: LV): WhyOthers {
  const value = lv(v);
  if (value === 'yes') return true;
  return oneOf<Exclude<WhyOthers, true>>(WHY_OTHERS, value, 'No');
}
function mapWhyChoose(e: WhyChooseRes): WhyChooseContent {
  return {
    eyebrow: e.eyebrow, headline: e.headline, headlineAccent: str(e.headline_accent), lead: str(e.lead),
    rows: (e.wc_rows ?? []).filter((r): r is WhyRowRes => r !== null).map((r) => ({ label: r.label, others: mapOthers(r.others) })),
    footnote: str(e.footnote),
  };
}
export async function fetchWhyChooseSection(): Promise<WhyChooseContent> {
  'use cache';
  cacheTag('sections', 'section:why-choose');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });
  if (IS_CMS_MOCK) return MOCK_WHY_CHOOSE;
  const result = await executeGraphQLQuery<EntryResult<WhyChooseRes>>(GET_WHY_CHOOSE_SECTION_QUERY);
  return result.entry ? mapWhyChoose(result.entry) : MOCK_WHY_CHOOSE;
}

/* final-cta */
const FINAL_CTA_ICONS = ['timer', 'shield', 'sparkles'] as const;
interface TrustBulletRes { readonly icon: LV; readonly label: string }
interface FinalCtaRes {
  readonly eyebrow: string; readonly headline: string; readonly headline_accent: string | null; readonly lead: string | null;
  readonly fc_trust_bullets: ReadonlyArray<TrustBulletRes | null> | null;
  readonly primary_label: string | null; readonly secondary_label: string | null; readonly secondary_href: string | null;
  readonly quote_text: string | null; readonly quote_name: string | null; readonly quote_outcome: string | null;
  readonly image: string | null; readonly stat1_label: string | null; readonly stat1_value: string | null; readonly stat2_label: string | null; readonly stat2_value: string | null;
}
function mapFinalCta(e: FinalCtaRes): FinalCtaContent {
  return {
    eyebrow: e.eyebrow, headline: e.headline, headlineAccent: str(e.headline_accent), lead: str(e.lead),
    trustBullets: (e.fc_trust_bullets ?? []).filter((b): b is TrustBulletRes => b !== null).map((b) => ({ icon: oneOf<FinalCtaIcon>(FINAL_CTA_ICONS, lv(b.icon), 'shield'), label: b.label })),
    primaryLabel: str(e.primary_label), secondaryLabel: str(e.secondary_label), secondaryHref: str(e.secondary_href),
    quoteText: str(e.quote_text), quoteName: str(e.quote_name), quoteOutcome: str(e.quote_outcome),
    image: str(e.image), stat1Label: str(e.stat1_label), stat1Value: str(e.stat1_value), stat2Label: str(e.stat2_label), stat2Value: str(e.stat2_value),
  };
}
export async function fetchFinalCtaSection(): Promise<FinalCtaContent> {
  'use cache';
  cacheTag('sections', 'section:final-cta');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });
  if (IS_CMS_MOCK) return MOCK_FINAL_CTA;
  const result = await executeGraphQLQuery<EntryResult<FinalCtaRes>>(GET_FINAL_CTA_SECTION_QUERY);
  return result.entry ? mapFinalCta(result.entry) : MOCK_FINAL_CTA;
}

/* credential-strip */
interface LiveEventRes { readonly name: string; readonly city: string | null; readonly exam: string | null; readonly score: string | null; readonly time: string | null }
interface SchoolRes { readonly name: string; readonly sub: string | null }
interface CredentialStripRes {
  readonly rating: string; readonly rating_label: string | null; readonly review_count: string | null;
  readonly cs_platforms: ReadonlyArray<string | null> | null;
  readonly cs_live_events: ReadonlyArray<LiveEventRes | null> | null;
  readonly schools_label: string | null; readonly cs_schools: ReadonlyArray<SchoolRes | null> | null;
}
function mapCredentialStrip(e: CredentialStripRes): CredentialStripContent {
  return {
    rating: e.rating, ratingLabel: str(e.rating_label), reviewCount: str(e.review_count),
    platforms: strs(e.cs_platforms),
    liveEvents: (e.cs_live_events ?? []).filter((l): l is LiveEventRes => l !== null).map((l) => ({ name: l.name, city: str(l.city), exam: str(l.exam), score: str(l.score), time: str(l.time) })),
    schoolsLabel: str(e.schools_label),
    schools: (e.cs_schools ?? []).filter((s): s is SchoolRes => s !== null).map((s) => ({ name: s.name, sub: str(s.sub) })),
  };
}
export async function fetchCredentialStripSection(): Promise<CredentialStripContent> {
  'use cache';
  cacheTag('sections', 'section:credential-strip');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });
  if (IS_CMS_MOCK) return MOCK_CREDENTIAL_STRIP;
  const result = await executeGraphQLQuery<EntryResult<CredentialStripRes>>(GET_CREDENTIAL_STRIP_SECTION_QUERY);
  return result.entry ? mapCredentialStrip(result.entry) : MOCK_CREDENTIAL_STRIP;
}

/* pass-prediction */
interface FocusRes { readonly label: string; readonly value: number | null }
interface PassPredictionRes {
  readonly eyebrow: string; readonly headline: string; readonly headline_accent: string | null; readonly lead: string | null;
  readonly pp_bullets: ReadonlyArray<string | null> | null;
  readonly widget_title: string | null; readonly widget_meta: string | null; readonly widget_score: number | null; readonly widget_band_caption: string | null; readonly focus_label: string | null;
  readonly pp_focus: ReadonlyArray<FocusRes | null> | null;
}
function mapPassPrediction(e: PassPredictionRes): PassPredictionContent {
  return {
    eyebrow: e.eyebrow, headline: e.headline, headlineAccent: str(e.headline_accent), lead: str(e.lead),
    bullets: strs(e.pp_bullets),
    widgetTitle: str(e.widget_title), widgetMeta: str(e.widget_meta), widgetScore: num(e.widget_score),
    widgetBandCaption: str(e.widget_band_caption), focusLabel: str(e.focus_label),
    focus: (e.pp_focus ?? []).filter((f): f is FocusRes => f !== null).map((f) => ({ label: f.label, value: num(f.value) })),
  };
}
export async function fetchPassPredictionSection(): Promise<PassPredictionContent> {
  'use cache';
  cacheTag('sections', 'section:pass-prediction');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });
  if (IS_CMS_MOCK) return MOCK_PASS_PREDICTION;
  const result = await executeGraphQLQuery<EntryResult<PassPredictionRes>>(GET_PASS_PREDICTION_SECTION_QUERY);
  return result.entry ? mapPassPrediction(result.entry) : MOCK_PASS_PREDICTION;
}
