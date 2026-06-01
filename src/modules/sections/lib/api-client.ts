import { cacheLife, cacheTag } from 'next/cache';
import { CACHE_DURATION_CONTENT } from '@/modules/core/lib/cache';
import { executeGraphQLQuery } from '@/modules/cms/lib/graphql-client';
import { type EntryResult, type LabeledValue, lv, oneOf } from '@/modules/cms/lib/map';
import {
  GET_CREDENTIAL_STRIP_SECTION_QUERY,
  GET_FINAL_CTA_SECTION_QUERY,
  GET_OUTCOMES_SECTION_QUERY,
  GET_PASS_PREDICTION_SECTION_QUERY,
  GET_NGN_DEMO_SECTION_QUERY,
  GET_PROBLEM_SECTION_QUERY,
  GET_STEPS_SECTION_QUERY,
  GET_WHY_CHOOSE_SECTION_QUERY,
} from './queries';
import { NGN_LAYOUTS } from '../types';
import type {
  CourseNgnDemoCard,
} from '@/modules/courses/components/sections/course-ngn-demo-grid';
import type {
  CredentialStripContent,
  FinalCtaContent,
  FinalCtaIcon,
  NgnDemoContent,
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
  const result = await executeGraphQLQuery<EntryResult<ProblemRes>>(GET_PROBLEM_SECTION_QUERY);
  if (!result.entry) throw new Error('Missing CP content: sections/problem singleton not found.');
  return mapProblem(result.entry);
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
  const result = await executeGraphQLQuery<EntryResult<StepsRes>>(GET_STEPS_SECTION_QUERY);
  if (!result.entry) throw new Error('Missing CP content: sections/steps singleton not found.');
  return mapSteps(result.entry);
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
  const result = await executeGraphQLQuery<EntryResult<OutcomesRes>>(GET_OUTCOMES_SECTION_QUERY);
  if (!result.entry) throw new Error('Missing CP content: sections/outcomes singleton not found.');
  return mapOutcomes(result.entry);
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
  const result = await executeGraphQLQuery<EntryResult<WhyChooseRes>>(GET_WHY_CHOOSE_SECTION_QUERY);
  if (!result.entry) throw new Error('Missing CP content: sections/why-choose singleton not found.');
  return mapWhyChoose(result.entry);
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
  const result = await executeGraphQLQuery<EntryResult<FinalCtaRes>>(GET_FINAL_CTA_SECTION_QUERY);
  if (!result.entry) throw new Error('Missing CP content: sections/final-cta singleton not found.');
  return mapFinalCta(result.entry);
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
  const result = await executeGraphQLQuery<EntryResult<CredentialStripRes>>(GET_CREDENTIAL_STRIP_SECTION_QUERY);
  if (!result.entry) throw new Error('Missing CP content: sections/credential-strip singleton not found.');
  return mapCredentialStrip(result.entry);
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
  const result = await executeGraphQLQuery<EntryResult<PassPredictionRes>>(GET_PASS_PREDICTION_SECTION_QUERY);
  if (!result.entry) throw new Error('Missing CP content: sections/pass-prediction singleton not found.');
  return mapPassPrediction(result.entry);
}

/* ngn-demo */
interface NgnOptionRes { readonly text: string; readonly correct: boolean | null }
interface NgnMatrixRowRes { readonly label: string; readonly correct_column: number | null }
interface NgnTrendRes { readonly time: string; readonly value: string; readonly flag: boolean | null }
interface NgnClusterStepRes { readonly label: string; readonly outcome: string | null }
interface NgnCardRes {
  readonly layout: LV;
  readonly item_type_label: string;
  readonly bank_count: string | null;
  readonly category: string | null;
  readonly stem: string;
  readonly rationale: string;
  readonly bowtie_condition: string | null;
  readonly options: ReadonlyArray<NgnOptionRes | null> | null;
  readonly cloze_sentence: string | null;
  readonly cloze_blanks: ReadonlyArray<string | null> | null;
  readonly cloze_chips: ReadonlyArray<string | null> | null;
  readonly matrix_columns: ReadonlyArray<string | null> | null;
  readonly matrix_rows: ReadonlyArray<NgnMatrixRowRes | null> | null;
  readonly trend_series: ReadonlyArray<NgnTrendRes | null> | null;
  readonly highlight_text: string | null;
  readonly cluster_steps: ReadonlyArray<NgnClusterStepRes | null> | null;
}
interface NgnDemoRes {
  readonly eyebrow: string | null;
  readonly headline: string;
  readonly headline_accent: string | null;
  readonly headline_suffix: string | null;
  readonly subline: string | null;
  readonly ngn_cards: ReadonlyArray<NgnCardRes | null> | null;
}
function mapNgnCard(c: NgnCardRes, i: number): CourseNgnDemoCard {
  const options = (c.options ?? [])
    .filter((o): o is NgnOptionRes => o !== null)
    .map((o) => ({ text: o.text, correct: o.correct ?? false }));
  const matrixRows = (c.matrix_rows ?? [])
    .filter((r): r is NgnMatrixRowRes => r !== null)
    .map((r) => ({ label: r.label, correctColumn: num(r.correct_column) }));
  const trendSeries = (c.trend_series ?? [])
    .filter((t): t is NgnTrendRes => t !== null)
    .map((t) => ({ time: t.time, value: t.value, ...(t.flag ? { flag: true } : {}) }));
  const clusterSteps = (c.cluster_steps ?? [])
    .filter((s): s is NgnClusterStepRes => s !== null)
    .map((s) => ({ label: s.label, outcome: str(s.outcome) }));
  const clozeBlanks = strs(c.cloze_blanks);
  const clozeChips = strs(c.cloze_chips);
  const matrixColumns = strs(c.matrix_columns);
  return {
    id: `ngn-${i}`,
    layout: oneOf(NGN_LAYOUTS, lv(c.layout), 'multi-select'),
    itemTypeLabel: c.item_type_label,
    bankCount: str(c.bank_count),
    category: str(c.category),
    stem: c.stem,
    rationale: c.rationale,
    ...(options.length ? { options } : {}),
    ...(c.bowtie_condition ? { bowtieCondition: c.bowtie_condition } : {}),
    ...(c.cloze_sentence ? { clozeSentence: c.cloze_sentence } : {}),
    ...(clozeBlanks.length ? { clozeBlanks } : {}),
    ...(clozeChips.length ? { clozeChips } : {}),
    ...(matrixColumns.length ? { matrixColumns } : {}),
    ...(matrixRows.length ? { matrixRows } : {}),
    ...(trendSeries.length ? { trendSeries } : {}),
    ...(c.highlight_text ? { highlightText: c.highlight_text } : {}),
    ...(clusterSteps.length ? { clusterSteps } : {}),
  };
}
function mapNgnDemo(e: NgnDemoRes): NgnDemoContent {
  return {
    eyebrow: str(e.eyebrow),
    headline: e.headline,
    headlineAccent: str(e.headline_accent),
    headlineSuffix: str(e.headline_suffix),
    subline: str(e.subline),
    cards: (e.ngn_cards ?? [])
      .filter((c): c is NgnCardRes => c !== null)
      .map(mapNgnCard),
  };
}
export async function fetchNgnDemoSection(): Promise<NgnDemoContent> {
  'use cache';
  cacheTag('sections', 'section:ngn-demo');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });
  const result = await executeGraphQLQuery<EntryResult<NgnDemoRes>>(GET_NGN_DEMO_SECTION_QUERY);
  if (!result.entry) {
    throw new Error('Missing CP content: sections/ngn-demo singleton not found.');
  }
  return mapNgnDemo(result.entry);
}
