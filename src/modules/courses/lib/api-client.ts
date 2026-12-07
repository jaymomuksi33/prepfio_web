import { cacheLife, cacheTag } from 'next/cache';
import { CACHE_DURATION_CONTENT } from '@/modules/core/lib/cache';
import { executeGraphQLQuery } from '@/modules/cms/lib/graphql-client';
import { type EntriesResult, type EntryResult, type LabeledValue, lv, oneOf, rows, filterStrings } from '@/modules/cms/lib/map';
import { GET_ALL_COURSES_QUERY, GET_COURSE_BY_SLUG_QUERY } from './queries/courses';
import { getServiceAvailability } from '@/modules/catalog/lib/service-availability';
import { toOgType, robotsFlags } from '@/modules/seo/lib/cms-seo';
import type {
  Course, CourseCta, CourseColor, CoursePricingDuration, CoursePriceMatrix, CoursePricingTier,
  CourseSlug, TrustBadgeId, CtaAction, CourseWhoForIcon, CourseFeatureIcon, CourseWhyChooseIcon,
  CourseRetakeCostTone, CourseCurriculumGroupId, CourseSubjectIcon, CourseSchoolTier,
  CourseStat, CourseSpecialtyTab, CourseSelfPacedIcon, CourseSectionHeader,
} from '../types';

const COLORS = ['blue', 'violet', 'emerald', 'amber', 'rose', 'sky'] as const;
const SLUGS = ['pre-nursing', 'teas-7', 'hesi-a2', 'nursing-school', 'nclex-rn', 'nclex-pn', 'nurse-practitioner', 'fnp', 'agnp', 'pmhnp', 'ccrn'] as const;
const DURATIONS = ['30', '60', '90', '180'] as const;
const TRUST_BADGES = ['secure-checkout', 'money-back', 'accreditation', 'as-seen-in'] as const;
const CTA_ACTIONS = ['signup-modal', 'href'] as const;
const BADGES = ['Most Popular', 'Recommended', 'Best Value', 'Free'] as const;
const WHOFOR_ICONS = ['graduate', 'repeat', 'globe', 'clock', 'briefcase', 'heart', 'shield', 'sparkles'] as const;
const FEATURE_ICONS = ['qbank', 'simulator', 'assessment', 'video', 'dashboard', 'guarantee', 'coaching', 'community', 'predictor', 'mobile', 'study-plan', 'exit-exam', 'flashcards', 'notebook', 'rationales'] as const;
const WHYCHOOSE_ICONS = ['target', 'clock', 'shield', 'sparkles', 'brain', 'compass'] as const;
const TONES = ['cost', 'success'] as const;
const GROUPS = ['prerequisites', 'introductory', 'core', 'transition'] as const;
const SUBJECT_ICONS = ['math', 'reading', 'vocab', 'grammar', 'biology', 'chemistry', 'anatomy', 'physics'] as const;
const SCHOOL_TIERS = ['reach', 'target', 'safety', 'ultra-competitive'] as const;
const SELF_PACED_ICONS = ['calendar-x', 'smartphone', 'rotate', 'replay'] as const;
const TAB_IDS = ['fnp', 'agnp', 'pmhnp'] as const;
const BOARDS = ['AANP', 'ANCC', 'AANP+ANCC'] as const;
const RATINGS = [1, 2, 3, 4, 5] as const;

type Mutable<T> = { -readonly [K in keyof T]: T[K] };

type LV = LabeledValue | null;
interface GridStat { readonly value: string; readonly label: string; readonly emphasis: boolean | null }
interface SlugRef { readonly slug: string }
interface CourseResponse {
  readonly slug: string;
  readonly title: string;
  readonly meta_description: string | null;
  readonly seo_title: string | null;
  readonly og_title: string | null;
  readonly og_description: string | null;
  readonly og_type: LV | null;
  readonly last_modified: string | null;
  readonly robots_indexing: LV | null;
  readonly robots_follow_links: LV | null;
  readonly enable_structured_data: boolean | null;
  readonly color: LV;
  readonly parent_course: SlugRef | null;
  readonly hero_eyebrow: string | null;
  readonly hero_h1: string;
  readonly hero_h1_accent: string | null;
  readonly hero_credibility_subline: string;
  readonly hero_primary_label: string;
  readonly hero_primary_action: LV;
  readonly hero_primary_href: string | null;
  readonly hero_secondary_label: string;
  readonly hero_secondary_action: LV;
  readonly hero_secondary_href: string | null;
  readonly hero_video_url: string | null;
  readonly hero_video_poster: string | null;
  readonly hero_badges: ReadonlyArray<string | null> | null;
  readonly hero_free_trial_headline: string | null;
  readonly hero_free_trial_sublabel: string | null;
  readonly stats_strip: ReadonlyArray<GridStat | null> | null;
  readonly social_bold_value: string | null;
  readonly social_bold_label: string | null;
  readonly social_passrate_value: string | null;
  readonly social_passrate_label: string | null;
  readonly social_quote_name: string | null;
  readonly social_quote_credentials: string | null;
  readonly social_quote_title: string | null;
  readonly social_quote_text: string | null;
  readonly social_quote_photo: string | null;
  readonly guarantee_badge_text: string | null;
  readonly guarantee_headline: string | null;
  readonly guarantee_bullets: ReadonlyArray<string | null> | null;
  readonly guarantee_eligibility: ReadonlyArray<string | null> | null;
  readonly pricing_tiers: ReadonlyArray<PricingTierResponse | null> | null;
  readonly pricing_eyebrow: string | null;
  readonly pricing_headline: string | null;
  readonly pricing_headline_accent: string | null;
  readonly pricing_headline_suffix: string | null;
  readonly pricing_subline: string | null;
  readonly comparison_columns: ReadonlyArray<ComparisonColumnResponse | null> | null;
  readonly comparison_rows: ReadonlyArray<ComparisonRowResponse | null> | null;
  readonly instructors_eyebrow: string | null;
  readonly instructors_headline: string | null;
  readonly instructors_headline_accent: string | null;
  readonly instructors_headline_suffix: string | null;
  readonly instructors_subline: string | null;
  readonly case_studies_eyebrow: string | null;
  readonly case_studies_headline: string | null;
  readonly case_studies_headline_accent: string | null;
  readonly case_studies_headline_suffix: string | null;
  readonly case_studies_subline: string | null;
  readonly exit_headline: string | null;
  readonly exit_offer_label: string | null;
  readonly exit_discount_pct: number | null;
  readonly exit_disclaimer: string | null;
  readonly faq: ReadonlyArray<{ readonly question: string; readonly answer: string } | null> | null;
  readonly instructors: ReadonlyArray<InstructorResponse | null> | null;
  readonly case_studies: ReadonlyArray<CaseStudyResponse | null> | null;
  readonly related_courses: ReadonlyArray<{ readonly blurb: string | null; readonly course: { readonly slug: string; readonly title: string } } | null> | null;
  readonly whofor_headline: string | null;
  readonly whofor_eyebrow: string | null;
  readonly whofor_headline_accent: string | null;
  readonly whofor_headline_suffix: string | null;
  readonly whofor_subline: string | null;
  readonly whofor_personas: ReadonlyArray<PersonaResponse | null> | null;
  readonly feature_grid_headline: string | null;
  readonly feature_grid_eyebrow: string | null;
  readonly feature_grid_headline_accent: string | null;
  readonly feature_grid_headline_suffix: string | null;
  readonly feature_grid_subline: string | null;
  readonly feature_grid_features: ReadonlyArray<{ readonly icon: LV; readonly headline: string; readonly description: string | null } | null> | null;
  readonly why_choose_headline: string | null;
  readonly why_choose_eyebrow: string | null;
  readonly why_choose_headline_accent: string | null;
  readonly why_choose_headline_suffix: string | null;
  readonly why_choose_subline: string | null;
  readonly why_choose_benefits: ReadonlyArray<{ readonly icon: LV; readonly outcome: string; readonly explainer: string | null } | null> | null;
  readonly how_it_works_headline: string | null;
  readonly how_it_works_eyebrow: string | null;
  readonly how_it_works_headline_accent: string | null;
  readonly how_it_works_headline_suffix: string | null;
  readonly how_it_works_subline: string | null;
  readonly how_it_works_cta_label: string | null;
  readonly how_it_works_steps: ReadonlyArray<{ readonly title: string; readonly description: string | null; readonly meta: string | null } | null> | null;
  readonly testimonials_block_headline: string | null;
  readonly testimonials_block_eyebrow: string | null;
  readonly testimonials_block_headline_accent: string | null;
  readonly testimonials_block_headline_suffix: string | null;
  readonly testimonials_block_subline: string | null;
  readonly testimonials_block_items: ReadonlyArray<{ readonly name: string; readonly role: string; readonly outcome: string; readonly quote: string; readonly rating: number | null } | null> | null;
  readonly retake_eyebrow: string | null;
  readonly retake_headline: string | null;
  readonly retake_lead: string | null;
  readonly retake_items: ReadonlyArray<{ readonly amount: string; readonly label: string; readonly tone: LV } | null> | null;
  readonly authorship_headline: string | null;
  readonly authorship_eyebrow: string | null;
  readonly authorship_headline_accent: string | null;
  readonly authorship_headline_suffix: string | null;
  readonly authorship_subline: string | null;
  readonly authorship_qc_steps: ReadonlyArray<string | null> | null;
  readonly authorship_stats: ReadonlyArray<GridStat | null> | null;
  readonly pass_feed_events: ReadonlyArray<{ readonly name: string; readonly city: string; readonly outcome: string; readonly time: string } | null> | null;
  readonly sub_product_cards: ReadonlyArray<SubProductResponse | null> | null;
  readonly specialty_tabs: ReadonlyArray<SpecialtyTabResponse | null> | null;
  readonly curriculum: ReadonlyArray<CurriculumSectionResponse | null> | null;
  readonly ce_contact_hours: number | null;
  readonly ce_accreditation: string | null;
  readonly ce_badge_image_alt: string | null;
  readonly exam_diff_eyebrow: string | null;
  readonly exam_diff_intro: string | null;
  readonly exam_diff_why: string | null;
  readonly exam_diff_takeaway: string | null;
  readonly exam_diff_a_name: string | null;
  readonly exam_diff_b_name: string | null;
  readonly exam_diff_headline: string | null;
  readonly exam_diff_rows: ReadonlyArray<{ readonly attribute: string; readonly exam_a: string; readonly exam_b: string } | null> | null;
  readonly board_comparator_headline: string | null;
  readonly board_comparator_rows: ReadonlyArray<{ readonly attribute: string; readonly aanp: string; readonly ancc: string } | null> | null;
  readonly employer_headline: string | null;
  readonly employer_description: string | null;
  readonly employer_bullets: ReadonlyArray<string | null> | null;
  readonly employer_download_label: string | null;
  readonly employer_download_href: string | null;
  readonly career_headline: string | null;
  readonly career_avg_salary_lift: string | null;
  readonly career_description: string | null;
  readonly career_bullets: ReadonlyArray<string | null> | null;
  readonly subject_matrix_headline: string | null;
  readonly subject_matrix_eyebrow: string | null;
  readonly subject_matrix_headline_accent: string | null;
  readonly subject_matrix_headline_suffix: string | null;
  readonly subject_matrix_subline: string | null;
  readonly subject_matrix_subjects: ReadonlyArray<SubjectResponse | null> | null;
  readonly school_cutoffs_headline: string | null;
  readonly school_cutoffs_eyebrow: string | null;
  readonly school_cutoffs_headline_accent: string | null;
  readonly school_cutoffs_headline_suffix: string | null;
  readonly school_cutoffs_subline: string | null;
  readonly school_cutoffs_suffix: string | null;
  readonly school_cutoffs_schools: ReadonlyArray<SchoolResponse | null> | null;
  readonly ngn_angle_eyebrow: string | null;
  readonly ngn_angle_headline: string | null;
  readonly ngn_angle_headline_accent: string | null;
  readonly ngn_angle_headline_suffix: string | null;
  readonly ngn_angle_subline: string | null;
  readonly ngn_angle_why: string | null;
  readonly ngn_angle_items: ReadonlyArray<NgnAngleItemResponse | null> | null;
  readonly ngn_angle_takeaway: string | null;
  readonly test_plan_eyebrow: string | null;
  readonly test_plan_headline: string | null;
  readonly test_plan_headline_accent: string | null;
  readonly test_plan_headline_suffix: string | null;
  readonly test_plan_subline: string | null;
  readonly test_plan_rows: ReadonlyArray<TestPlanRowResponse | null> | null;
  readonly test_plan_takeaway: string | null;
  readonly self_paced_eyebrow: string | null;
  readonly self_paced_headline: string | null;
  readonly self_paced_headline_accent: string | null;
  readonly self_paced_headline_suffix: string | null;
  readonly self_paced_subline: string | null;
  readonly self_paced_items: ReadonlyArray<SelfPacedItemResponse | null> | null;
  readonly final_cta_eyebrow: string | null;
  readonly final_cta_headline: string | null;
  readonly final_cta_headline_accent: string | null;
  readonly final_cta_body: string | null;
  readonly final_cta_bullets: ReadonlyArray<string | null> | null;
  readonly final_cta_primary_label: string | null;
  readonly final_cta_primary_action: LV | null;
  readonly final_cta_primary_href: string | null;
  readonly final_cta_secondary_label: string | null;
  readonly final_cta_secondary_action: LV | null;
  readonly final_cta_secondary_href: string | null;
  readonly legal_disclaimer: string | null;
}
interface NgnAngleItemResponse { readonly item_type: string; readonly tests: string; readonly fail: string }
interface TestPlanRowResponse { readonly category: string; readonly weight: string; readonly items: string }
interface SelfPacedItemResponse { readonly icon: LV; readonly title: string; readonly description: string | null }
interface PriceResponse { readonly duration: LV; readonly sale: number; readonly original: number | null }
interface PricingTierResponse {
  readonly tier_id: string; readonly name: string; readonly badge: LV; readonly recommended_for: string | null;
  readonly description: string | null; readonly features: ReadonlyArray<string | null>; readonly recommended_duration: LV;
  readonly trust_badges: ReadonlyArray<LV> | null; readonly prices: ReadonlyArray<PriceResponse | null> | null;
  readonly cta_label: string; readonly cta_action: LV; readonly cta_href: string | null;
}
interface ComparisonColumnResponse { readonly col_id: string; readonly name: string; readonly badge: LV; readonly note: string | null; readonly description: string | null }
interface ComparisonRowResponse { readonly label: string; readonly cells: ReadonlyArray<{ readonly tier_id: string; readonly value: string } | null> | null }
interface InstructorResponse { readonly name: string; readonly credentials: string | null; readonly specialty: string | null; readonly profile_href: string | null; readonly photo: string | null; readonly bio: string | null }
interface CaseStudyResponse { readonly student_name: string; readonly weeks: number; readonly before_score: string; readonly after_score: string; readonly quote: string | null; readonly photo: string | null }
interface PersonaResponse { readonly icon: LV; readonly headline: string; readonly description: string | null; readonly recommended_tier_id: string; readonly recommended_label: string; readonly plan_meta: string | null; readonly testimonial_quote: string | null; readonly testimonial_attribution: string | null }
interface SubProductResponse { readonly href: string | null; readonly title: string; readonly price_from: number | null; readonly highlight: string | null; readonly description: string | null; readonly features: ReadonlyArray<string | null> | null; readonly course: SlugRef }
interface SpecialtyTabResponse { readonly tab_id: LV; readonly board: LV; readonly href: string | null; readonly label: string; readonly questions_count: number | null; readonly price_from: number | null; readonly description: string | null; readonly stats: ReadonlyArray<GridStat | null> | null; readonly course: SlugRef }
interface CurriculumSectionResponse { readonly group: LV; readonly title: string; readonly description: string | null; readonly bundle_price: number | null; readonly bundle_savings: number | null; readonly modules: ReadonlyArray<ModuleResponse | null> | null }
interface ModuleResponse { readonly name: string; readonly slug: string; readonly price: number | null; readonly video_count: number | null; readonly question_count: number | null; readonly outcome_proof: string | null }
interface SubjectResponse { readonly icon: LV; readonly name: string; readonly meta: string; readonly question_count: string; readonly video_hours: string; readonly tested: string; readonly school_note: string | null }
interface SchoolResponse { readonly school: string; readonly program_label: string; readonly location: string | null; readonly cutoff: number; readonly cutoff_label: string | null; readonly tier: LV; readonly note: string | null }

const slugOrNull = (s: string | null | undefined): CourseSlug | null => SLUGS.find((x) => x === s) ?? null;
const cta = (label: string, action: LV, href: string | null): CourseCta => ({ label, action: oneOf<CtaAction>(CTA_ACTIONS, lv(action), 'signup-modal'), ...(href ? { href } : {}) });
const stat = (s: GridStat): CourseStat => ({ value: s.value, label: s.label, ...(s.emphasis ? { emphasis: true } : {}) });

/**
 * Builds a {@link CourseSectionHeader} from prefixed CMS fields, or returns
 * undefined when every field is empty — letting the consuming component fall
 * back to its own default for pages that have not populated the header.
 */
function sectionHeader(
  eyebrow: string | null,
  headline: string | null,
  accent: string | null,
  suffix: string | null,
  subline: string | null,
): CourseSectionHeader | undefined {
  const header: CourseSectionHeader = {
    ...(eyebrow ? { eyebrow } : {}),
    ...(headline ? { headline } : {}),
    ...(accent ? { headlineAccent: accent } : {}),
    ...(suffix ? { headlineSuffix: suffix } : {}),
    ...(subline ? { subline } : {}),
  };
  return Object.keys(header).length > 0 ? header : undefined;
}

function pricesMatrix(list: ReadonlyArray<PriceResponse | null> | null): CoursePriceMatrix {
  const out: Record<string, { sale: number; original?: number }> = {};
  for (const p of list ?? []) {
    if (!p) continue;
    const dur = oneOf<CoursePricingDuration>(DURATIONS, lv(p.duration), '30');
    out[dur] = { sale: p.sale, ...(p.original !== null ? { original: p.original } : {}) };
  }
  return out;
}

function mapTier(t: PricingTierResponse): CoursePricingTier {
  const badge = lv(t.badge);
  return {
    id: t.tier_id,
    name: t.name,
    ...(badge ? { badge: oneOf(BADGES, badge, 'Recommended') } : {}),
    description: t.description ?? '',
    features: filterStrings(t.features),
    recommendedFor: t.recommended_for ?? '',
    prices: pricesMatrix(t.prices),
    recommendedDuration: oneOf<CoursePricingDuration>(DURATIONS, lv(t.recommended_duration), '30'),
    cta: cta(t.cta_label, t.cta_action, t.cta_href),
    ...(t.trust_badges && t.trust_badges.length
      ? { trustBadges: t.trust_badges.map((b) => oneOf<TrustBadgeId>(TRUST_BADGES, lv(b), 'secure-checkout')) }
      : {}),
  };
}

function mapSpecialty(t: SpecialtyTabResponse): CourseSpecialtyTab {
  return {
    id: oneOf(TAB_IDS, lv(t.tab_id), 'fnp'),
    slug: oneOf<CourseSlug>(SLUGS, t.course.slug, 'fnp'),
    href: t.href ?? '',
    label: t.label,
    board: oneOf(BOARDS, lv(t.board), 'AANP'),
    questionsCount: t.questions_count ?? 0,
    priceFrom: t.price_from ?? 0,
    description: t.description ?? '',
    stats: (t.stats ?? []).filter((s): s is GridStat => s !== null).map(stat),
  };
}

function mapCourseSeo(e: CourseResponse): Course['seo'] {
  const ogType = toOgType(e.og_type?.value);
  const seo = {
    ...(e.seo_title ? { title: e.seo_title } : {}),
    ...(e.og_title ? { ogTitle: e.og_title } : {}),
    ...(e.og_description ? { ogDescription: e.og_description } : {}),
    ...(ogType ? { ogType } : {}),
    ...(e.last_modified ? { lastModified: (e.last_modified ?? '').slice(0, 10) } : {}),
    ...robotsFlags(e.robots_indexing?.value, e.robots_follow_links?.value),
    ...(e.enable_structured_data === false ? { structuredDataEnabled: false } : {}),
  };
  return Object.keys(seo).length > 0 ? seo : undefined;
}

function mapCourse(e: CourseResponse): Course {
  const seo = mapCourseSeo(e);
  const base = {
    id: `course-${e.slug}`,
    slug: oneOf<CourseSlug>(SLUGS, e.slug, 'nclex-rn'),
    parentSlug: slugOrNull(e.parent_course?.slug),
    title: e.title,
    metaDescription: e.meta_description ?? '',
    ...(seo ? { seo } : {}),
    color: oneOf<CourseColor>(COLORS, lv(e.color), 'blue'),
    hero: {
      ...(e.hero_eyebrow ? { eyebrow: e.hero_eyebrow } : {}),
      h1: e.hero_h1,
      ...(e.hero_h1_accent ? { h1Accent: e.hero_h1_accent } : {}),
      credibilitySubline: e.hero_credibility_subline,
      primaryCta: cta(e.hero_primary_label, e.hero_primary_action, e.hero_primary_href),
      secondaryCta: cta(e.hero_secondary_label, e.hero_secondary_action, e.hero_secondary_href),
      ...(e.hero_video_url ? { heroVideoUrl: e.hero_video_url } : {}),
      ...(e.hero_video_poster ? { heroVideoPoster: e.hero_video_poster } : {}),
      ...(e.hero_badges && e.hero_badges.length ? { badges: filterStrings(e.hero_badges) } : {}),
      ...(e.hero_free_trial_headline
        ? { freeTrialOffer: { headline: e.hero_free_trial_headline, sublabel: e.hero_free_trial_sublabel ?? '' } }
        : {}),
    },
    statsStrip: (e.stats_strip ?? []).filter((s): s is GridStat => s !== null).map(stat),
    socialProof: {
      boldNumber: { value: e.social_bold_value ?? '', label: e.social_bold_label ?? '' },
      passRate: { value: e.social_passrate_value ?? '', label: e.social_passrate_label ?? '' },
      featuredQuote: {
        name: e.social_quote_name ?? '',
        credentials: e.social_quote_credentials ?? '',
        title: e.social_quote_title ?? '',
        quote: e.social_quote_text ?? '',
        photoSrc: e.social_quote_photo ?? '',
      },
    },
    pricingTiers: (e.pricing_tiers ?? []).filter((t): t is PricingTierResponse => t !== null).map(mapTier),
    comparisonRows: (e.comparison_rows ?? [])
      .filter((r): r is ComparisonRowResponse => r !== null)
      .map((r) => ({
        id: r.label,
        label: r.label,
        cells: (r.cells ?? []).filter((x): x is { tier_id: string; value: string } => x !== null).map((x) => ({ tierId: x.tier_id, value: x.value })),
      })),
    faq: (e.faq ?? [])
      .filter((f): f is { question: string; answer: string } => f !== null)
      .map((f, i) => ({ id: `faq-${i}`, question: f.question, answer: f.answer })),
    instructors: (e.instructors ?? [])
      .filter((i): i is InstructorResponse => i !== null)
      .map((i, idx) => ({ id: `instructor-${idx}`, name: i.name, credentials: i.credentials ?? '', specialty: i.specialty ?? '', photoSrc: i.photo ?? '', profileHref: i.profile_href ?? '', bio: i.bio ?? '' })),
    caseStudies: (e.case_studies ?? [])
      .filter((cs): cs is CaseStudyResponse => cs !== null)
      .map((cs, idx) => ({ id: `case-${idx}`, studentName: cs.student_name, beforeScore: cs.before_score, afterScore: cs.after_score, weeks: cs.weeks, quote: cs.quote ?? '', photoSrc: cs.photo ?? '' })),
    relatedCourses: (e.related_courses ?? [])
      .filter((r): r is { blurb: string | null; course: { slug: string; title: string } } => r !== null)
      .map((r) => ({ slug: oneOf<CourseSlug>(SLUGS, r.course.slug, 'nclex-rn'), title: r.course.title, blurb: r.blurb ?? '' })),
    exitIntent: {
      headline: e.exit_headline ?? '',
      offerLabel: e.exit_offer_label ?? '',
      discountPct: e.exit_discount_pct ?? 0,
      ...(e.exit_disclaimer ? { disclaimer: e.exit_disclaimer } : {}),
    },
  };

  const out: Mutable<Course> = { ...base };

  if (e.guarantee_headline) {
    out.guarantee = {
      badgeText: e.guarantee_badge_text ?? '',
      headline: e.guarantee_headline,
      bullets: filterStrings(e.guarantee_bullets),
      ...(e.guarantee_eligibility && e.guarantee_eligibility.length ? { eligibility: filterStrings(e.guarantee_eligibility) } : {}),
    };
  }
  if (e.whofor_headline) {
    out.whoFor = {
      eyebrow: e.whofor_eyebrow ?? '',
      headline: e.whofor_headline,
      ...(e.whofor_headline_accent ? { headlineAccent: e.whofor_headline_accent } : {}),
      ...(e.whofor_subline ? { subline: e.whofor_subline } : {}),
      personas: (e.whofor_personas ?? []).filter((p): p is PersonaResponse => p !== null).map((p, i) => ({ id: `persona-${i}`, icon: oneOf<CourseWhoForIcon>(WHOFOR_ICONS, lv(p.icon), 'graduate'), headline: p.headline, description: p.description ?? '', recommendedTierId: p.recommended_tier_id, recommendedLabel: p.recommended_label, ...(p.plan_meta ? { planMeta: p.plan_meta } : {}), ...(p.testimonial_quote ? { testimonialQuote: p.testimonial_quote } : {}), ...(p.testimonial_attribution ? { testimonialAttribution: p.testimonial_attribution } : {}) })),
    };
  }
  if (e.feature_grid_headline) {
    out.featureGrid = {
      eyebrow: e.feature_grid_eyebrow ?? '',
      headline: e.feature_grid_headline,
      ...(e.feature_grid_headline_accent ? { headlineAccent: e.feature_grid_headline_accent } : {}),
      ...(e.feature_grid_subline ? { subline: e.feature_grid_subline } : {}),
      features: (e.feature_grid_features ?? []).filter((f): f is { icon: LV; headline: string; description: string | null } => f !== null).map((f, i) => ({ id: `feat-${i}`, icon: oneOf<CourseFeatureIcon>(FEATURE_ICONS, lv(f.icon), 'qbank'), headline: f.headline, description: f.description ?? '' })),
    };
  }
  if (e.why_choose_headline) {
    out.whyChoose = {
      ...(e.why_choose_eyebrow ? { eyebrow: e.why_choose_eyebrow } : {}),
      headline: e.why_choose_headline,
      ...(e.why_choose_headline_accent ? { headlineAccent: e.why_choose_headline_accent } : {}),
      ...(e.why_choose_headline_suffix ? { headlineSuffix: e.why_choose_headline_suffix } : {}),
      ...(e.why_choose_subline ? { subline: e.why_choose_subline } : {}),
      benefits: (e.why_choose_benefits ?? []).filter((b): b is { icon: LV; outcome: string; explainer: string | null } => b !== null).map((b, i) => ({ id: `why-${i}`, icon: oneOf<CourseWhyChooseIcon>(WHYCHOOSE_ICONS, lv(b.icon), 'target'), outcome: b.outcome, explainer: b.explainer ?? '' })),
    };
  }
  if (e.how_it_works_headline) {
    out.howItWorks = {
      ...(e.how_it_works_eyebrow ? { eyebrow: e.how_it_works_eyebrow } : {}),
      headline: e.how_it_works_headline,
      ...(e.how_it_works_headline_accent ? { headlineAccent: e.how_it_works_headline_accent } : {}),
      ...(e.how_it_works_headline_suffix ? { headlineSuffix: e.how_it_works_headline_suffix } : {}),
      ...(e.how_it_works_subline ? { subline: e.how_it_works_subline } : {}),
      ...(e.how_it_works_cta_label ? { ctaLabel: e.how_it_works_cta_label } : {}),
      steps: (e.how_it_works_steps ?? []).filter((s): s is { title: string; description: string | null; meta: string | null } => s !== null).map((s, i) => ({ id: `step-${i}`, title: s.title, description: s.description ?? '', ...(s.meta ? { meta: s.meta } : {}) })),
    };
  }
  if (e.testimonials_block_headline) {
    out.testimonialsBlock = {
      ...(e.testimonials_block_eyebrow ? { eyebrow: e.testimonials_block_eyebrow } : {}),
      headline: e.testimonials_block_headline,
      ...(e.testimonials_block_headline_accent ? { headlineAccent: e.testimonials_block_headline_accent } : {}),
      ...(e.testimonials_block_subline ? { subline: e.testimonials_block_subline } : {}),
      testimonials: (e.testimonials_block_items ?? []).filter((t): t is { name: string; role: string; outcome: string; quote: string; rating: number | null } => t !== null).map((t, i) => ({ id: `tb-${i}`, name: t.name, role: t.role, outcome: t.outcome, quote: t.quote, ...(t.rating ? { rating: RATINGS.find((r) => r === t.rating) ?? 5 } : {}) })),
    };
  }
  if (e.retake_headline) {
    out.retakeCost = {
      ...(e.retake_eyebrow ? { eyebrow: e.retake_eyebrow } : {}),
      headline: e.retake_headline,
      lead: e.retake_lead ?? '',
      items: (e.retake_items ?? []).filter((r): r is { amount: string; label: string; tone: LV } => r !== null).map((r, i) => ({ id: `rc-${i}`, amount: r.amount, label: r.label, tone: oneOf<CourseRetakeCostTone>(TONES, lv(r.tone), 'cost') })),
    };
  }
  if (e.authorship_headline) {
    out.authorship = {
      ...(e.authorship_eyebrow ? { eyebrow: e.authorship_eyebrow } : {}),
      headline: e.authorship_headline,
      ...(e.authorship_headline_accent ? { headlineAccent: e.authorship_headline_accent } : {}),
      ...(e.authorship_subline ? { subline: e.authorship_subline } : {}),
      stats: (e.authorship_stats ?? []).filter((s): s is GridStat => s !== null).map(stat),
      ...(e.authorship_qc_steps && e.authorship_qc_steps.length ? { qcSteps: filterStrings(e.authorship_qc_steps) } : {}),
    };
  }
  if (e.pass_feed_events && e.pass_feed_events.length) {
    out.passFeedEvents = e.pass_feed_events.filter((p): p is { name: string; city: string; outcome: string; time: string } => p !== null);
  }
  if (e.sub_product_cards && e.sub_product_cards.length) {
    out.subProductCards = e.sub_product_cards.filter((s): s is SubProductResponse => s !== null).map((s, i) => ({ id: `sp-${i}`, slug: oneOf<CourseSlug>(SLUGS, s.course.slug, 'teas-7'), href: s.href ?? '', title: s.title, description: s.description ?? '', priceFrom: s.price_from ?? 0, ...(s.highlight ? { highlight: s.highlight } : {}), features: filterStrings(s.features) }));
  }
  if (e.specialty_tabs && e.specialty_tabs.length) {
    out.specialtyTabs = e.specialty_tabs.filter((t): t is SpecialtyTabResponse => t !== null).map(mapSpecialty);
  }
  if (e.curriculum && e.curriculum.length) {
    out.curriculum = e.curriculum.filter((s): s is CurriculumSectionResponse => s !== null).map((s) => ({
      group: oneOf<CourseCurriculumGroupId>(GROUPS, lv(s.group), 'core'),
      title: s.title,
      description: s.description ?? '',
      ...(s.bundle_price !== null ? { bundlePrice: s.bundle_price } : {}),
      ...(s.bundle_savings !== null ? { bundleSavings: s.bundle_savings } : {}),
      modules: (s.modules ?? []).filter((m): m is ModuleResponse => m !== null).map((m, i) => ({ id: `mod-${i}`, name: m.name, slug: m.slug, price: m.price ?? 0, ...(m.video_count !== null ? { videoCount: m.video_count } : {}), ...(m.question_count !== null ? { questionCount: m.question_count } : {}), ...(m.outcome_proof ? { outcomeProof: m.outcome_proof } : {}) })),
    }));
  }
  if (e.ce_accreditation) {
    out.ceCredits = { contactHours: e.ce_contact_hours ?? 0, accreditation: e.ce_accreditation, badgeImageAlt: e.ce_badge_image_alt ?? '' };
  }
  if (e.exam_diff_headline) {
    out.examDifferentiator = {
      examAName: e.exam_diff_a_name ?? '',
      examBName: e.exam_diff_b_name ?? '',
      headline: e.exam_diff_headline,
      rows: (e.exam_diff_rows ?? []).filter((r): r is { attribute: string; exam_a: string; exam_b: string } => r !== null).map((r) => ({ attribute: r.attribute, examA: r.exam_a, examB: r.exam_b })),
      ...(e.exam_diff_eyebrow ? { eyebrow: e.exam_diff_eyebrow } : {}),
      ...(e.exam_diff_intro ? { intro: e.exam_diff_intro } : {}),
      ...(e.exam_diff_why ? { why: e.exam_diff_why } : {}),
      ...(e.exam_diff_takeaway ? { takeaway: e.exam_diff_takeaway } : {}),
    };
  }
  if (e.board_comparator_headline) {
    out.boardComparator = { headline: e.board_comparator_headline, rows: (e.board_comparator_rows ?? []).filter((r): r is { attribute: string; aanp: string; ancc: string } => r !== null).map((r) => ({ attribute: r.attribute, aanp: r.aanp, ancc: r.ancc })) };
  }
  if (e.employer_headline) {
    out.employerReimbursement = { headline: e.employer_headline, description: e.employer_description ?? '', bullets: filterStrings(e.employer_bullets), downloadLabel: e.employer_download_label ?? '', downloadHref: e.employer_download_href ?? '' };
  }
  if (e.career_headline) {
    out.careerRoi = { headline: e.career_headline, avgSalaryLift: e.career_avg_salary_lift ?? '', description: e.career_description ?? '', bullets: filterStrings(e.career_bullets) };
  }
  if (e.subject_matrix_headline) {
    out.subjectMatrix = {
      ...(e.subject_matrix_eyebrow ? { eyebrow: e.subject_matrix_eyebrow } : {}),
      headline: e.subject_matrix_headline,
      ...(e.subject_matrix_headline_accent ? { headlineAccent: e.subject_matrix_headline_accent } : {}),
      ...(e.subject_matrix_subline ? { subline: e.subject_matrix_subline } : {}),
      subjects: (e.subject_matrix_subjects ?? []).filter((s): s is SubjectResponse => s !== null).map((s, i) => ({ id: `subj-${i}`, icon: oneOf<CourseSubjectIcon>(SUBJECT_ICONS, lv(s.icon), 'math'), name: s.name, meta: s.meta, tested: s.tested, questionCount: s.question_count, videoHours: s.video_hours, ...(s.school_note ? { schoolNote: s.school_note } : {}) })),
    };
  }
  if (e.school_cutoffs_headline) {
    out.schoolCutoffs = {
      ...(e.school_cutoffs_eyebrow ? { eyebrow: e.school_cutoffs_eyebrow } : {}),
      headline: e.school_cutoffs_headline,
      ...(e.school_cutoffs_headline_accent ? { headlineAccent: e.school_cutoffs_headline_accent } : {}),
      ...(e.school_cutoffs_subline ? { subline: e.school_cutoffs_subline } : {}),
      ...(e.school_cutoffs_suffix ? { cutoffSuffix: e.school_cutoffs_suffix } : {}),
      schools: (e.school_cutoffs_schools ?? []).filter((s): s is SchoolResponse => s !== null).map((s, i) => ({ id: `school-${i}`, school: s.school, programLabel: s.program_label, cutoff: s.cutoff, tier: oneOf<CourseSchoolTier>(SCHOOL_TIERS, lv(s.tier), 'target'), ...(s.location ? { location: s.location } : {}), ...(s.cutoff_label ? { cutoffLabel: s.cutoff_label } : {}), ...(s.note ? { note: s.note } : {}) })),
    };
  }

  if (e.ngn_angle_headline) {
    out.ngnAngle = {
      ...(e.ngn_angle_eyebrow ? { eyebrow: e.ngn_angle_eyebrow } : {}),
      headline: e.ngn_angle_headline,
      ...(e.ngn_angle_headline_accent ? { headlineAccent: e.ngn_angle_headline_accent } : {}),
      ...(e.ngn_angle_headline_suffix ? { headlineSuffix: e.ngn_angle_headline_suffix } : {}),
      ...(e.ngn_angle_subline ? { subline: e.ngn_angle_subline } : {}),
      ...(e.ngn_angle_why ? { why: e.ngn_angle_why } : {}),
      items: (e.ngn_angle_items ?? []).filter((i): i is NgnAngleItemResponse => i !== null).map((i, idx) => ({ id: `ngn-${idx}`, itemType: i.item_type, tests: i.tests, fail: i.fail })),
      ...(e.ngn_angle_takeaway ? { takeaway: e.ngn_angle_takeaway } : {}),
    };
  }
  if (e.test_plan_headline) {
    out.testPlanCoverage = {
      ...(e.test_plan_eyebrow ? { eyebrow: e.test_plan_eyebrow } : {}),
      headline: e.test_plan_headline,
      ...(e.test_plan_headline_accent ? { headlineAccent: e.test_plan_headline_accent } : {}),
      ...(e.test_plan_headline_suffix ? { headlineSuffix: e.test_plan_headline_suffix } : {}),
      ...(e.test_plan_subline ? { subline: e.test_plan_subline } : {}),
      rows: (e.test_plan_rows ?? []).filter((r): r is TestPlanRowResponse => r !== null).map((r, idx) => ({ id: `tpc-${idx}`, category: r.category, weight: r.weight, items: r.items })),
      ...(e.test_plan_takeaway ? { takeaway: e.test_plan_takeaway } : {}),
    };
  }
  if (e.self_paced_headline) {
    out.selfPaced = {
      ...(e.self_paced_eyebrow ? { eyebrow: e.self_paced_eyebrow } : {}),
      headline: e.self_paced_headline,
      ...(e.self_paced_headline_accent ? { headlineAccent: e.self_paced_headline_accent } : {}),
      ...(e.self_paced_headline_suffix ? { headlineSuffix: e.self_paced_headline_suffix } : {}),
      ...(e.self_paced_subline ? { subline: e.self_paced_subline } : {}),
      items: (e.self_paced_items ?? []).filter((i): i is SelfPacedItemResponse => i !== null).map((i, idx) => ({ id: `sp-${idx}`, icon: oneOf<CourseSelfPacedIcon>(SELF_PACED_ICONS, lv(i.icon), 'smartphone'), title: i.title, description: i.description ?? '' })),
    };
  }
  if (e.final_cta_headline) {
    out.finalCta = {
      ...(e.final_cta_eyebrow ? { eyebrow: e.final_cta_eyebrow } : {}),
      headline: e.final_cta_headline,
      ...(e.final_cta_headline_accent ? { headlineAccent: e.final_cta_headline_accent } : {}),
      ...(e.final_cta_body ? { body: e.final_cta_body } : {}),
      bullets: filterStrings(e.final_cta_bullets),
      primaryCta: cta(e.final_cta_primary_label ?? 'Get started free', e.final_cta_primary_action, e.final_cta_primary_href),
      secondaryCta: cta(e.final_cta_secondary_label ?? 'See pricing', e.final_cta_secondary_action, e.final_cta_secondary_href),
    };
  }
  if (e.legal_disclaimer) {
    out.legalDisclaimer = e.legal_disclaimer;
  }
  const pricingHeader = sectionHeader(e.pricing_eyebrow, e.pricing_headline, e.pricing_headline_accent, e.pricing_headline_suffix, e.pricing_subline);
  if (pricingHeader) out.pricingHeader = pricingHeader;
  const instructorsHeader = sectionHeader(e.instructors_eyebrow, e.instructors_headline, e.instructors_headline_accent, e.instructors_headline_suffix, e.instructors_subline);
  if (instructorsHeader) out.instructorsHeader = instructorsHeader;
  const caseStudiesHeader = sectionHeader(e.case_studies_eyebrow, e.case_studies_headline, e.case_studies_headline_accent, e.case_studies_headline_suffix, e.case_studies_subline);
  if (caseStudiesHeader) out.caseStudiesHeader = caseStudiesHeader;
  if (e.comparison_columns && e.comparison_columns.length) {
    out.comparisonColumns = e.comparison_columns
      .filter((c): c is ComparisonColumnResponse => c !== null)
      .map((c) => ({
        id: c.col_id,
        name: c.name,
        description: c.description ?? '',
        ...(lv(c.badge) ? { badge: oneOf(BADGES, lv(c.badge), 'Recommended') } : {}),
        ...(c.note ? { note: c.note } : {}),
      }));
  }

  return out;
}

/** Every course in the CMS, cached for a week. Not filtered: what may be advertised changes faster than that. */
async function fetchEveryCourse(): Promise<readonly Course[]> {
  'use cache';
  cacheTag('courses');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  const result = await executeGraphQLQuery<EntriesResult<CourseResponse>>(GET_ALL_COURSES_QUERY);
  return rows(result).map(mapCourse);
}

async function fetchCmsCourse(slug: CourseSlug): Promise<Course | null> {
  'use cache';
  cacheTag('courses');
  cacheTag(`course:${slug}`);
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  const result = await executeGraphQLQuery<EntryResult<CourseResponse>>(GET_COURSE_BY_SLUG_QUERY, { slug });
  return result.entry ? mapCourse(result.entry) : null;
}

/**
 * The courses PrepFio may sell today. Services the app does not run are left out — see service-availability.ts.
 * Cascades to every listing (courses hub, pricing catalog) and the sitemap-derived feeds.
 */
export async function fetchAllCourses(): Promise<readonly Course[]> {
  const [courses, availability] = await Promise.all([fetchEveryCourse(), getServiceAvailability()]);
  return courses.filter((course) => availability.isCourseLive(course.slug));
}

/**
 * One course by slug, or null when it does not exist or the app does not run it: its bespoke route then 404s rather
 * than render a page for something that cannot be studied.
 */
export async function fetchCourseBySlug(slug: CourseSlug): Promise<Course | null> {
  const availability = await getServiceAvailability();
  if (!availability.isCourseLive(slug)) return null;

  const course = await fetchCmsCourse(slug);
  if (!course?.subProductCards) return course;

  // A hub page lists its services as cards; a card for one the app does not run is not shown.
  return { ...course, subProductCards: course.subProductCards.filter((card) => !availability.isHiddenServicePath(card.href)) };
}
