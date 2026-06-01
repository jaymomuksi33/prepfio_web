import { cacheLife, cacheTag } from 'next/cache';
import { CACHE_DURATION_CONTENT } from '@/modules/core/lib/cache';
import { executeGraphQLQuery } from '@/modules/cms/lib/graphql-client';
import { type EntryResult, type LabeledValue, lv, oneOf } from '@/modules/cms/lib/map';
import { GET_REFUND_PAGE_QUERY } from './queries/refund';
import { GET_AFFILIATES_PAGE_QUERY } from './queries/affiliates';
import { GET_FOR_SCHOOLS_PAGE_QUERY } from './queries/for-schools';
import { GET_ABOUT_PAGE_QUERY } from './queries/about';
import { GET_HOME_CONFIG_QUERY } from './queries/home';
import { GET_NCLEX_HUB_QUERY } from './queries/nclex-hub';
import { GET_PAGE_SEO_QUERY } from './queries/page-seo';
import type {
  CourseFeatureIcon,
  CourseTestimonialRating,
  CourseWhyChooseIcon,
} from '@/modules/courses/types';
import type { SubExamCard } from '@/modules/exams/components/sections/sub-exam-grid';
import type {
  AboutIcon,
  AboutMicroTone,
  AboutPage,
  AffiliateIcon,
  AffiliatesPage,
  ForSchoolsPage,
  HomeConfig,
  HomeSectionKey,
  NclexHubContent,
  PageMeta,
  PressLogoStyle,
  RefundPage,
  RefundStepIcon,
  SchoolIcon,
  SchoolTrustTone,
} from '../types';

const REFUND_STEP_ICONS = ['mail', 'calendar', 'dollar', 'shield', 'check', 'clock'] as const;

type LV = LabeledValue | null;

interface RefundStepResponse {
  readonly icon: LV;
  readonly title: string;
  readonly body: string;
}

interface RefundResponse {
  readonly seo_title: string;
  readonly meta_description: string;
  readonly hero_eyebrow: string;
  readonly hero_h1: string;
  readonly hero_h1_accent: string | null;
  readonly hero_lead: string;
  readonly hero_primary_label: string;
  readonly hero_primary_href: string;
  readonly hero_secondary_label: string;
  readonly hero_secondary_href: string;
  readonly hero_trust_line: string | null;
  readonly how_eyebrow: string;
  readonly how_headline: string;
  readonly how_headline_accent: string | null;
  readonly how_steps: ReadonlyArray<RefundStepResponse | null> | null;
  readonly fineprint_eyebrow: string;
  readonly fineprint_headline: string;
  readonly fineprint_headline_accent: string | null;
  readonly fineprint_lead: string | null;
  readonly covered: ReadonlyArray<string | null> | null;
  readonly not_covered: ReadonlyArray<string | null> | null;
  readonly guarantee_eyebrow: string;
  readonly guarantee_headline: string;
  readonly guarantee_headline_accent: string | null;
  readonly guarantee_body: string;
  readonly guarantee_cta_1_label: string | null;
  readonly guarantee_cta_1_href: string | null;
  readonly guarantee_cta_2_label: string | null;
  readonly guarantee_cta_2_href: string | null;
  readonly final_headline: string;
  readonly final_headline_accent: string | null;
  readonly final_body: string;
  readonly final_signup_label: string;
  readonly final_email_label: string | null;
  readonly final_email_href: string | null;
}

const strs = (a: ReadonlyArray<string | null> | null | undefined): string[] =>
  (a ?? []).filter((s): s is string => typeof s === 'string');

function mapRefund(e: RefundResponse): RefundPage {
  return {
    meta: { title: e.seo_title, description: e.meta_description },
    hero: {
      eyebrow: e.hero_eyebrow,
      h1: e.hero_h1,
      h1Accent: e.hero_h1_accent ?? '',
      lead: e.hero_lead,
      primaryLabel: e.hero_primary_label,
      primaryHref: e.hero_primary_href,
      secondaryLabel: e.hero_secondary_label,
      secondaryHref: e.hero_secondary_href,
      trustLine: e.hero_trust_line ?? '',
    },
    how: {
      eyebrow: e.how_eyebrow,
      headline: e.how_headline,
      headlineAccent: e.how_headline_accent ?? '',
      steps: (e.how_steps ?? [])
        .filter((s): s is RefundStepResponse => s !== null)
        .map((s) => ({
          icon: oneOf<RefundStepIcon>(REFUND_STEP_ICONS, lv(s.icon), 'mail'),
          title: s.title,
          body: s.body,
        })),
    },
    fineprint: {
      eyebrow: e.fineprint_eyebrow,
      headline: e.fineprint_headline,
      headlineAccent: e.fineprint_headline_accent ?? '',
      lead: e.fineprint_lead ?? '',
      covered: strs(e.covered),
      notCovered: strs(e.not_covered),
    },
    guarantee: {
      eyebrow: e.guarantee_eyebrow,
      headline: e.guarantee_headline,
      headlineAccent: e.guarantee_headline_accent ?? '',
      body: e.guarantee_body,
      cta1Label: e.guarantee_cta_1_label ?? '',
      cta1Href: e.guarantee_cta_1_href ?? '',
      cta2Label: e.guarantee_cta_2_label ?? '',
      cta2Href: e.guarantee_cta_2_href ?? '',
    },
    final: {
      headline: e.final_headline,
      headlineAccent: e.final_headline_accent ?? '',
      body: e.final_body,
      signupLabel: e.final_signup_label,
      emailLabel: e.final_email_label ?? '',
      emailHref: e.final_email_href ?? '',
    },
  };
}

export async function fetchRefundPage(): Promise<RefundPage> {
  'use cache';
  cacheTag('pages');
  cacheTag('page:refund');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  const result = await executeGraphQLQuery<EntryResult<RefundResponse>>(GET_REFUND_PAGE_QUERY);
  if (!result.entry) throw new Error('Missing CP content: pages/refund entry not found.');
  return mapRefund(result.entry);
}

/* ─── Affiliates ──────────────────────────────────────────────────────── */

const AFFILIATE_ICONS = ['dollar', 'trend', 'wand', 'mail', 'book', 'headphones', 'users'] as const;

interface AffiliateCardResponse {
  readonly icon: LV;
  readonly label?: string;
  readonly title?: string;
  readonly body: string;
}
interface AffiliateStepResponse {
  readonly step: string;
  readonly title: string;
  readonly body: string;
}
interface AffiliateFairResponse {
  readonly bold: string;
  readonly body: string;
}
interface AffiliatesResponse {
  readonly seo_title: string;
  readonly meta_description: string;
  readonly hero_eyebrow: string;
  readonly hero_h1: string;
  readonly hero_h1_accent: string | null;
  readonly hero_lead: string;
  readonly hero_primary_label: string;
  readonly hero_primary_href: string;
  readonly hero_secondary_label: string;
  readonly hero_secondary_href: string;
  readonly af_perks: ReadonlyArray<AffiliateCardResponse | null> | null;
  readonly whofor_eyebrow: string;
  readonly whofor_headline: string;
  readonly whofor_headline_accent: string | null;
  readonly af_personas: ReadonlyArray<AffiliateCardResponse | null> | null;
  readonly how_eyebrow: string;
  readonly how_headline: string;
  readonly how_headline_accent: string | null;
  readonly af_steps: ReadonlyArray<AffiliateStepResponse | null> | null;
  readonly fairprint_heading: string;
  readonly af_fair: ReadonlyArray<AffiliateFairResponse | null> | null;
  readonly final_headline: string;
  readonly final_headline_accent: string | null;
  readonly final_body: string;
  readonly final_email_label: string | null;
  readonly final_email_href: string | null;
  readonly final_secondary_label: string | null;
  readonly final_secondary_href: string | null;
}

function mapAffiliates(e: AffiliatesResponse): AffiliatesPage {
  const icon = (lv0: LV): AffiliateIcon => oneOf<AffiliateIcon>(AFFILIATE_ICONS, lv(lv0), 'dollar');
  return {
    meta: { title: e.seo_title, description: e.meta_description },
    hero: {
      eyebrow: e.hero_eyebrow,
      h1: e.hero_h1,
      h1Accent: e.hero_h1_accent ?? '',
      lead: e.hero_lead,
      primaryLabel: e.hero_primary_label,
      primaryHref: e.hero_primary_href,
      secondaryLabel: e.hero_secondary_label,
      secondaryHref: e.hero_secondary_href,
      perks: (e.af_perks ?? [])
        .filter((p): p is AffiliateCardResponse => p !== null)
        .map((p) => ({ icon: icon(p.icon), label: p.label ?? '', body: p.body })),
    },
    whoFor: {
      eyebrow: e.whofor_eyebrow,
      headline: e.whofor_headline,
      headlineAccent: e.whofor_headline_accent ?? '',
      personas: (e.af_personas ?? [])
        .filter((p): p is AffiliateCardResponse => p !== null)
        .map((p) => ({ icon: icon(p.icon), title: p.title ?? '', body: p.body })),
    },
    how: {
      eyebrow: e.how_eyebrow,
      headline: e.how_headline,
      headlineAccent: e.how_headline_accent ?? '',
      steps: (e.af_steps ?? [])
        .filter((s): s is AffiliateStepResponse => s !== null)
        .map((s) => ({ step: s.step, title: s.title, body: s.body })),
    },
    fairPrint: {
      heading: e.fairprint_heading,
      items: (e.af_fair ?? [])
        .filter((i): i is AffiliateFairResponse => i !== null)
        .map((i) => ({ bold: i.bold, body: i.body })),
    },
    final: {
      headline: e.final_headline,
      headlineAccent: e.final_headline_accent ?? '',
      body: e.final_body,
      emailLabel: e.final_email_label ?? '',
      emailHref: e.final_email_href ?? '',
      secondaryLabel: e.final_secondary_label ?? '',
      secondaryHref: e.final_secondary_href ?? '',
    },
  };
}

export async function fetchAffiliatesPage(): Promise<AffiliatesPage> {
  'use cache';
  cacheTag('pages');
  cacheTag('page:affiliates');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  const result = await executeGraphQLQuery<EntryResult<AffiliatesResponse>>(GET_AFFILIATES_PAGE_QUERY);
  if (!result.entry) throw new Error('Missing CP content: pages/affiliates entry not found.');
  return mapAffiliates(result.entry);
}

/* ─── For Schools ─────────────────────────────────────────────────────── */

const SCHOOL_ICONS = ['chart', 'clipboard', 'graduation', 'calendar', 'shield', 'users', 'check'] as const;
const SCHOOL_TONES = ['success', 'accent', 'warning'] as const;

interface SchoolStatResponse {
  readonly value: string;
  readonly label: string;
}
interface SchoolItemResponse {
  readonly icon: LV;
  readonly title: string;
  readonly body: string;
}
interface SchoolStepResponse {
  readonly step: string;
  readonly title: string;
  readonly body: string;
}
interface SchoolTrustResponse {
  readonly icon: LV;
  readonly tone: LV;
  readonly title: string;
  readonly body: string;
}
interface ForSchoolsResponse {
  readonly seo_title: string;
  readonly meta_description: string;
  readonly hero_eyebrow: string;
  readonly hero_h1: string;
  readonly hero_h1_accent: string | null;
  readonly hero_lead: string;
  readonly hero_primary_label: string;
  readonly hero_primary_href: string;
  readonly hero_secondary_label: string;
  readonly hero_secondary_href: string;
  readonly fs_stats: ReadonlyArray<SchoolStatResponse | null> | null;
  readonly valueprops_eyebrow: string;
  readonly valueprops_headline: string;
  readonly valueprops_headline_accent: string | null;
  readonly fs_values: ReadonlyArray<SchoolItemResponse | null> | null;
  readonly process_eyebrow: string;
  readonly process_headline: string;
  readonly process_headline_accent: string | null;
  readonly process_lead: string | null;
  readonly fs_steps: ReadonlyArray<SchoolStepResponse | null> | null;
  readonly fs_trust: ReadonlyArray<SchoolTrustResponse | null> | null;
  readonly contact_eyebrow: string;
  readonly contact_headline: string;
  readonly contact_headline_accent: string | null;
  readonly contact_body: string;
  readonly contact_email_label: string | null;
  readonly contact_email_href: string | null;
  readonly contact_secondary_label: string | null;
  readonly contact_secondary_href: string | null;
  readonly contact_footnote: string | null;
}

function mapForSchools(e: ForSchoolsResponse): ForSchoolsPage {
  const icon = (lv0: LV): SchoolIcon => oneOf<SchoolIcon>(SCHOOL_ICONS, lv(lv0), 'chart');
  return {
    meta: { title: e.seo_title, description: e.meta_description },
    hero: {
      eyebrow: e.hero_eyebrow,
      h1: e.hero_h1,
      h1Accent: e.hero_h1_accent ?? '',
      lead: e.hero_lead,
      primaryLabel: e.hero_primary_label,
      primaryHref: e.hero_primary_href,
      secondaryLabel: e.hero_secondary_label,
      secondaryHref: e.hero_secondary_href,
      stats: (e.fs_stats ?? [])
        .filter((s): s is SchoolStatResponse => s !== null)
        .map((s) => ({ value: s.value, label: s.label })),
    },
    valueProps: {
      eyebrow: e.valueprops_eyebrow,
      headline: e.valueprops_headline,
      headlineAccent: e.valueprops_headline_accent ?? '',
      items: (e.fs_values ?? [])
        .filter((i): i is SchoolItemResponse => i !== null)
        .map((i) => ({ icon: icon(i.icon), title: i.title, body: i.body })),
    },
    process: {
      eyebrow: e.process_eyebrow,
      headline: e.process_headline,
      headlineAccent: e.process_headline_accent ?? '',
      lead: e.process_lead ?? '',
      steps: (e.fs_steps ?? [])
        .filter((s): s is SchoolStepResponse => s !== null)
        .map((s) => ({ step: s.step, title: s.title, body: s.body })),
    },
    trust: {
      items: (e.fs_trust ?? [])
        .filter((t): t is SchoolTrustResponse => t !== null)
        .map((t) => ({
          icon: icon(t.icon),
          tone: oneOf<SchoolTrustTone>(SCHOOL_TONES, lv(t.tone), 'accent'),
          title: t.title,
          body: t.body,
        })),
    },
    contact: {
      eyebrow: e.contact_eyebrow,
      headline: e.contact_headline,
      headlineAccent: e.contact_headline_accent ?? '',
      body: e.contact_body,
      emailLabel: e.contact_email_label ?? '',
      emailHref: e.contact_email_href ?? '',
      secondaryLabel: e.contact_secondary_label ?? '',
      secondaryHref: e.contact_secondary_href ?? '',
      footnote: e.contact_footnote ?? '',
    },
  };
}

export async function fetchForSchoolsPage(): Promise<ForSchoolsPage> {
  'use cache';
  cacheTag('pages');
  cacheTag('page:for-schools');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  const result = await executeGraphQLQuery<EntryResult<ForSchoolsResponse>>(GET_FOR_SCHOOLS_PAGE_QUERY);
  if (!result.entry) throw new Error('Missing CP content: pages/for-schools entry not found.');
  return mapForSchools(result.entry);
}

/* ─── About ───────────────────────────────────────────────────────────── */

const ABOUT_ICONS = ['graduation', 'clipboard', 'trophy', 'microscope', 'heartpulse', 'stethoscope', 'pen', 'flask', 'shield'] as const;
const ABOUT_MICRO_TONES = ['success', 'accent', 'warning'] as const;
const PRESS_STYLES = ['serif-italic', 'display-black', 'mono', 'serif-bold', 'serif-light', 'display-caps'] as const;

interface AboutMicroResponse { readonly tone: LV; readonly text: string }
interface PressLogoResponse { readonly name: string; readonly style: LV }
interface AboutActResponse { readonly year: string; readonly month: string; readonly title: string; readonly body: string }
interface AboutProductResponse { readonly href: string; readonly name: string; readonly stat: string; readonly blurb: string }
interface AboutFamilyResponse {
  readonly family_id: string;
  readonly eyebrow: string;
  readonly name: string;
  readonly body: string;
  readonly hub_href: string;
  readonly photo: string | null;
  readonly icon: LV;
  readonly ab_products: ReadonlyArray<AboutProductResponse | null> | null;
}
interface AboutPipelineResponse { readonly icon: LV; readonly step: string; readonly title: string; readonly body: string }
interface AboutPrincipleResponse { readonly icon: LV; readonly title: string; readonly body: string }
interface AboutTeamResponse { readonly photo: string | null; readonly role: string; readonly creds: string }
interface AboutReceiptResponse { readonly value: string; readonly label: string; readonly note: string }
interface AboutFaqResponse { readonly q: string; readonly a: string }

interface AboutResponse {
  readonly seo_title: string;
  readonly meta_description: string;
  readonly hero_eyebrow: string;
  readonly hero_h1_pre: string;
  readonly hero_h1_accent: string | null;
  readonly hero_h1_post: string | null;
  readonly hero_lead: string;
  readonly hero_primary_label: string;
  readonly hero_secondary_label: string;
  readonly hero_secondary_href: string;
  readonly hero_image: string | null;
  readonly hero_stat_value: string;
  readonly hero_stat_label: string;
  readonly hero_quote_text: string;
  readonly ab_hero_micro: ReadonlyArray<AboutMicroResponse | null> | null;
  readonly trust_rating: string;
  readonly trust_rating_label: string;
  readonly trust_review_count: string;
  readonly ab_trust_props: ReadonlyArray<string | null> | null;
  readonly press_eyebrow: string;
  readonly press_subline: string;
  readonly ab_press_logos: ReadonlyArray<PressLogoResponse | null> | null;
  readonly story_eyebrow: string;
  readonly story_headline: string;
  readonly story_headline_accent: string | null;
  readonly ab_story_acts: ReadonlyArray<AboutActResponse | null> | null;
  readonly programs_eyebrow: string;
  readonly programs_headline: string;
  readonly programs_headline_accent: string | null;
  readonly programs_body: string;
  readonly programs_cta_label: string;
  readonly programs_cta_href: string;
  readonly ab_families: ReadonlyArray<AboutFamilyResponse | null> | null;
  readonly letter_portrait: string | null;
  readonly letter_caption: string;
  readonly letter_stamp: string;
  readonly letter_eyebrow: string;
  readonly letter_headline: string;
  readonly letter_headline_accent: string | null;
  readonly ab_letter_paras: ReadonlyArray<string | null> | null;
  readonly letter_signature_names: string;
  readonly letter_signature_credentials: string;
  readonly letter_location_date: string;
  readonly video_eyebrow: string;
  readonly video_headline: string;
  readonly video_headline_accent: string | null;
  readonly video_lead: string;
  readonly video_poster: string | null;
  readonly video_duration: string;
  readonly video_chapters: string;
  readonly methodology_eyebrow: string;
  readonly methodology_headline: string;
  readonly methodology_headline_accent: string | null;
  readonly methodology_lead: string;
  readonly ab_pipeline: ReadonlyArray<AboutPipelineResponse | null> | null;
  readonly principles_eyebrow: string;
  readonly principles_headline: string;
  readonly principles_headline_accent: string | null;
  readonly ab_principles: ReadonlyArray<AboutPrincipleResponse | null> | null;
  readonly team_eyebrow: string;
  readonly team_headline: string;
  readonly team_headline_accent: string | null;
  readonly team_lead: string;
  readonly ab_team: ReadonlyArray<AboutTeamResponse | null> | null;
  readonly receipts_eyebrow: string;
  readonly receipts_headline: string;
  readonly receipts_headline_accent: string | null;
  readonly ab_receipts: ReadonlyArray<AboutReceiptResponse | null> | null;
  readonly receipts_footnote: string;
  readonly guarantee_eyebrow: string;
  readonly guarantee_headline: string;
  readonly guarantee_headline_accent: string | null;
  readonly guarantee_seal_text: string;
  readonly ab_guarantee_bullets: ReadonlyArray<string | null> | null;
  readonly guarantee_footnote: string;
  readonly testimonials_eyebrow: string;
  readonly testimonials_headline: string;
  readonly testimonials_headline_accent: string | null;
  readonly faq_eyebrow: string;
  readonly faq_headline: string;
  readonly faq_headline_accent: string | null;
  readonly faq_aside_note: string;
  readonly faq_contact_email: string;
  readonly ab_faq: ReadonlyArray<AboutFaqResponse | null> | null;
  readonly finalcta_image: string | null;
  readonly finalcta_eyebrow: string;
  readonly finalcta_headline: string;
  readonly finalcta_headline_accent: string | null;
  readonly finalcta_lead: string;
  readonly finalcta_primary_label: string;
  readonly finalcta_secondary_label: string;
  readonly finalcta_secondary_href: string;
  readonly finalcta_tertiary_label: string;
  readonly finalcta_tertiary_href: string;
}

function mapAbout(e: AboutResponse): AboutPage {
  const icon = (lv0: LV): AboutIcon => oneOf<AboutIcon>(ABOUT_ICONS, lv(lv0), 'shield');
  return {
    meta: { title: e.seo_title, description: e.meta_description },
    hero: {
      eyebrow: e.hero_eyebrow,
      h1Pre: e.hero_h1_pre,
      h1Accent: e.hero_h1_accent ?? '',
      h1Post: e.hero_h1_post ?? '',
      lead: e.hero_lead,
      primaryLabel: e.hero_primary_label,
      secondaryLabel: e.hero_secondary_label,
      secondaryHref: e.hero_secondary_href,
      micro: (e.ab_hero_micro ?? [])
        .filter((m): m is AboutMicroResponse => m !== null)
        .map((m) => ({ tone: oneOf<AboutMicroTone>(ABOUT_MICRO_TONES, lv(m.tone), 'accent'), text: m.text })),
      image: e.hero_image ?? '',
      statValue: e.hero_stat_value,
      statLabel: e.hero_stat_label,
      quoteText: e.hero_quote_text,
    },
    trustRibbon: {
      rating: e.trust_rating,
      ratingLabel: e.trust_rating_label,
      reviewCount: e.trust_review_count,
      props: strs(e.ab_trust_props),
    },
    press: {
      eyebrow: e.press_eyebrow,
      subline: e.press_subline,
      logos: (e.ab_press_logos ?? [])
        .filter((l): l is PressLogoResponse => l !== null)
        .map((l) => ({ name: l.name, style: oneOf<PressLogoStyle>(PRESS_STYLES, lv(l.style), 'mono') })),
    },
    story: {
      eyebrow: e.story_eyebrow,
      headline: e.story_headline,
      headlineAccent: e.story_headline_accent ?? '',
      acts: (e.ab_story_acts ?? [])
        .filter((a): a is AboutActResponse => a !== null)
        .map((a) => ({ year: a.year, month: a.month, title: a.title, body: a.body })),
    },
    programs: {
      eyebrow: e.programs_eyebrow,
      headline: e.programs_headline,
      headlineAccent: e.programs_headline_accent ?? '',
      body: e.programs_body,
      ctaLabel: e.programs_cta_label,
      ctaHref: e.programs_cta_href,
      families: (e.ab_families ?? [])
        .filter((f): f is AboutFamilyResponse => f !== null)
        .map((f) => ({
          id: f.family_id,
          eyebrow: f.eyebrow,
          name: f.name,
          body: f.body,
          hubHref: f.hub_href,
          photo: f.photo ?? '',
          icon: icon(f.icon),
          products: (f.ab_products ?? [])
            .filter((p): p is AboutProductResponse => p !== null)
            .map((p) => ({ href: p.href, name: p.name, stat: p.stat, blurb: p.blurb })),
        })),
    },
    letter: {
      portrait: e.letter_portrait ?? '',
      caption: e.letter_caption,
      stamp: e.letter_stamp,
      eyebrow: e.letter_eyebrow,
      headline: e.letter_headline,
      headlineAccent: e.letter_headline_accent ?? '',
      paragraphs: strs(e.ab_letter_paras),
      signatureNames: e.letter_signature_names,
      signatureCredentials: e.letter_signature_credentials,
      locationDate: e.letter_location_date,
    },
    video: {
      eyebrow: e.video_eyebrow,
      headline: e.video_headline,
      headlineAccent: e.video_headline_accent ?? '',
      lead: e.video_lead,
      poster: e.video_poster ?? '',
      duration: e.video_duration,
      chapters: e.video_chapters,
    },
    methodology: {
      eyebrow: e.methodology_eyebrow,
      headline: e.methodology_headline,
      headlineAccent: e.methodology_headline_accent ?? '',
      lead: e.methodology_lead,
      pipeline: (e.ab_pipeline ?? [])
        .filter((p): p is AboutPipelineResponse => p !== null)
        .map((p) => ({ icon: icon(p.icon), step: p.step, title: p.title, body: p.body })),
    },
    principles: {
      eyebrow: e.principles_eyebrow,
      headline: e.principles_headline,
      headlineAccent: e.principles_headline_accent ?? '',
      items: (e.ab_principles ?? [])
        .filter((p): p is AboutPrincipleResponse => p !== null)
        .map((p) => ({ icon: icon(p.icon), title: p.title, body: p.body })),
    },
    team: {
      eyebrow: e.team_eyebrow,
      headline: e.team_headline,
      headlineAccent: e.team_headline_accent ?? '',
      lead: e.team_lead,
      members: (e.ab_team ?? [])
        .filter((m): m is AboutTeamResponse => m !== null)
        .map((m) => ({ photo: m.photo ?? '', role: m.role, creds: m.creds })),
    },
    receipts: {
      eyebrow: e.receipts_eyebrow,
      headline: e.receipts_headline,
      headlineAccent: e.receipts_headline_accent ?? '',
      items: (e.ab_receipts ?? [])
        .filter((r): r is AboutReceiptResponse => r !== null)
        .map((r) => ({ value: r.value, label: r.label, note: r.note })),
      footnote: e.receipts_footnote,
    },
    guarantee: {
      eyebrow: e.guarantee_eyebrow,
      headline: e.guarantee_headline,
      headlineAccent: e.guarantee_headline_accent ?? '',
      sealText: e.guarantee_seal_text,
      bullets: strs(e.ab_guarantee_bullets),
      footnote: e.guarantee_footnote,
    },
    testimonials: {
      eyebrow: e.testimonials_eyebrow,
      headline: e.testimonials_headline,
      headlineAccent: e.testimonials_headline_accent ?? '',
    },
    faq: {
      eyebrow: e.faq_eyebrow,
      headline: e.faq_headline,
      headlineAccent: e.faq_headline_accent ?? '',
      asideNote: e.faq_aside_note,
      contactEmail: e.faq_contact_email,
      items: (e.ab_faq ?? [])
        .filter((f): f is AboutFaqResponse => f !== null)
        .map((f, i) => ({ id: `faq-${i}`, q: f.q, a: f.a })),
    },
    finalCta: {
      image: e.finalcta_image ?? '',
      eyebrow: e.finalcta_eyebrow,
      headline: e.finalcta_headline,
      headlineAccent: e.finalcta_headline_accent ?? '',
      lead: e.finalcta_lead,
      primaryLabel: e.finalcta_primary_label,
      secondaryLabel: e.finalcta_secondary_label,
      secondaryHref: e.finalcta_secondary_href,
      tertiaryLabel: e.finalcta_tertiary_label,
      tertiaryHref: e.finalcta_tertiary_href,
    },
  };
}

export async function fetchAboutPage(): Promise<AboutPage> {
  'use cache';
  cacheTag('pages');
  cacheTag('page:about');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  const result = await executeGraphQLQuery<EntryResult<AboutResponse>>(GET_ABOUT_PAGE_QUERY);
  if (!result.entry) throw new Error('Missing CP content: pages/about entry not found.');
  return mapAbout(result.entry);
}

/* ─── Home overlay ────────────────────────────────────────────────────── */

const HOME_SECTION_KEYS = [
  'credential-strip', 'problem', 'exams', 'steps', 'outcomes', 'testimonials',
  'pricing', 'why-choose', 'features', 'pass-prediction', 'stats', 'faq', 'final-cta',
] as const;

interface HomeSectionResponse { readonly key: LV; readonly enabled: boolean | null }
interface HomeResponse {
  readonly seo_title: string | null;
  readonly meta_description: string | null;
  readonly hero_eyebrow: string | null;
  readonly hero_headline: string | null;
  readonly hero_headline_accent: string | null;
  readonly hero_subheadline: string | null;
  readonly hero_primary_cta: string | null;
  readonly hero_secondary_cta: string | null;
  readonly hero_secondary_href: string | null;
  readonly hm_sections: ReadonlyArray<HomeSectionResponse | null> | null;
}

function mapHome(e: HomeResponse): HomeConfig {
  const sections = (e.hm_sections ?? [])
    .filter((s): s is HomeSectionResponse => s !== null)
    .map((s) => ({
      key: oneOf<HomeSectionKey>(HOME_SECTION_KEYS, lv(s.key), 'problem'),
      enabled: s.enabled ?? true,
    }));
  return {
    meta: { title: e.seo_title ?? '', description: e.meta_description ?? '' },
    heroOverride: {
      eyebrow: e.hero_eyebrow ?? '',
      headline: e.hero_headline ?? '',
      headlineAccent: e.hero_headline_accent ?? '',
      subheadline: e.hero_subheadline ?? '',
      primaryCta: e.hero_primary_cta ?? '',
      secondaryCta: e.hero_secondary_cta ?? '',
      secondaryHref: e.hero_secondary_href ?? '',
    },
    // The CP `pages/home` entry is the single source of truth for the section
    // ladder. An empty list is a content error surfaced loudly by the fetcher.
    sections,
  };
}

export async function fetchHomeConfig(): Promise<HomeConfig> {
  'use cache';
  cacheTag('pages');
  cacheTag('page:home');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  const result = await executeGraphQLQuery<EntryResult<HomeResponse>>(GET_HOME_CONFIG_QUERY);
  if (!result.entry) throw new Error('Missing CP content: pages/home entry not found.');
  const config = mapHome(result.entry);
  if (config.sections.length === 0) {
    throw new Error('Missing CP content: pages/home has no enabled sections.');
  }
  return config;
}

/* ------------------------------------------------------------------
 * NCLEX hub (`pages/nclex-hub`).
 * ------------------------------------------------------------------ */

const FEATURE_ICONS: readonly CourseFeatureIcon[] = [
  'qbank', 'simulator', 'assessment', 'video', 'dashboard', 'guarantee', 'coaching',
  'community', 'predictor', 'mobile', 'study-plan', 'exit-exam', 'flashcards', 'notebook', 'rationales',
];
const WHYCHOOSE_ICONS: readonly CourseWhyChooseIcon[] = ['target', 'clock', 'shield', 'sparkles', 'brain', 'compass'];
const RATINGS: readonly CourseTestimonialRating[] = [1, 2, 3, 4, 5];

const s = (v: string | null | undefined): string => v ?? '';
const list = (a: ReadonlyArray<string | null> | null | undefined): string[] =>
  (a ?? []).filter((x): x is string => typeof x === 'string');

interface HubStatRes { readonly value: string; readonly label: string; readonly emphasis: boolean | null }
interface HubPassEventRes { readonly name: string; readonly city: string | null; readonly outcome: string; readonly time: string | null }
interface HubCardStatRes { readonly value: string; readonly label: string }
interface HubSubExamCardRes {
  readonly eyebrow: string | null; readonly title: string; readonly badge: string | null;
  readonly href: string; readonly image: string | null; readonly image_alt: string | null;
  readonly description: string | null; readonly cta_label: string | null;
  readonly card_stats: ReadonlyArray<HubCardStatRes | null> | null;
  readonly bullets: ReadonlyArray<string | null> | null;
}
interface HubFeatureRes { readonly icon: LV; readonly headline: string; readonly description: string | null }
interface HubBenefitRes { readonly icon: LV; readonly outcome: string; readonly explainer: string | null }
interface HubStepRes { readonly title: string; readonly description: string | null; readonly meta: string | null }
interface HubTestimonialRes { readonly name: string; readonly role: string | null; readonly outcome: string | null; readonly rating: number | null; readonly quote: string }
interface HubCostRowRes { readonly value: string; readonly label: string }
interface HubCostCardRes { readonly exam: string; readonly total: string; readonly rows: ReadonlyArray<HubCostRowRes | null> | null }
interface HubFaqRes { readonly question: string; readonly answer: string }
interface NclexHubResponse {
  readonly seo_title: string | null; readonly meta_description: string | null;
  readonly hero_eyebrow: string | null; readonly hero_h: string; readonly hero_h_accent: string | null;
  readonly hero_lead: string | null; readonly hero_cta_caption: string | null;
  readonly hero_rating_value: string | null; readonly hero_rating_caption: string | null;
  readonly hero_stats: ReadonlyArray<HubStatRes | null> | null;
  readonly pf_events: ReadonlyArray<HubPassEventRes | null> | null;
  readonly se_eyebrow: string | null; readonly se_headline: string; readonly se_subline: string | null;
  readonly se_cards: ReadonlyArray<HubSubExamCardRes | null> | null;
  readonly fg_eyebrow: string | null; readonly fg_headline: string; readonly fg_headline_accent: string | null; readonly fg_subline: string | null;
  readonly fg_features: ReadonlyArray<HubFeatureRes | null> | null;
  readonly ngn_eyebrow: string | null; readonly ngn_headline: string | null; readonly ngn_headline_accent: string | null; readonly ngn_headline_suffix: string | null; readonly ngn_subline: string | null;
  readonly wc_eyebrow: string | null; readonly wc_headline: string; readonly wc_headline_accent: string | null; readonly wc_headline_suffix: string | null; readonly wc_subline: string | null;
  readonly wc_benefits: ReadonlyArray<HubBenefitRes | null> | null;
  readonly hiw_eyebrow: string | null; readonly hiw_headline: string; readonly hiw_headline_accent: string | null; readonly hiw_headline_suffix: string | null; readonly hiw_subline: string | null;
  readonly hiw_steps: ReadonlyArray<HubStepRes | null> | null;
  readonly tst_eyebrow: string | null; readonly tst_headline: string; readonly tst_headline_accent: string | null; readonly tst_headline_suffix: string | null; readonly tst_subline: string | null;
  readonly tst_items: ReadonlyArray<HubTestimonialRes | null> | null;
  readonly cof_eyebrow: string | null; readonly cof_headline: string; readonly cof_headline_accent: string | null; readonly cof_lead: string | null;
  readonly cof_cards: ReadonlyArray<HubCostCardRes | null> | null;
  readonly faq: ReadonlyArray<HubFaqRes | null> | null;
  readonly cta_eyebrow: string | null; readonly cta_headline: string; readonly cta_headline_accent: string | null; readonly cta_lead: string | null; readonly cta_footnote: string | null;
  readonly cta_rn_eyebrow: string | null; readonly cta_rn_title: string | null; readonly cta_rn_stats_suffix: string | null;
  readonly cta_pn_eyebrow: string | null; readonly cta_pn_title: string | null; readonly cta_pn_stats_suffix: string | null;
}

function mapSubExamCard(c: HubSubExamCardRes): SubExamCard {
  const stats = (c.card_stats ?? []).filter((x): x is HubCardStatRes => x !== null).map((x) => ({ value: x.value, label: x.label }));
  const bullets = list(c.bullets);
  return {
    eyebrow: s(c.eyebrow),
    title: c.title,
    description: s(c.description),
    href: c.href,
    ...(bullets.length ? { bullets } : {}),
    ...(c.image ? { imageSrc: c.image } : {}),
    ...(c.image_alt ? { imageAlt: c.image_alt } : {}),
    ...(c.badge ? { badge: c.badge } : {}),
    ...(stats.length ? { stats } : {}),
    ...(c.cta_label ? { ctaLabel: c.cta_label } : {}),
  };
}

function mapNclexHub(e: NclexHubResponse): NclexHubContent {
  return {
    meta: { title: s(e.seo_title), description: s(e.meta_description) },
    hero: {
      eyebrow: s(e.hero_eyebrow),
      headline: e.hero_h,
      headlineAccent: s(e.hero_h_accent),
      lead: s(e.hero_lead),
      ctaCaption: s(e.hero_cta_caption),
      ratingValue: s(e.hero_rating_value),
      ratingCaption: s(e.hero_rating_caption),
      stats: (e.hero_stats ?? []).filter((x): x is HubStatRes => x !== null).map((x) => ({ value: x.value, label: x.label, emphasis: x.emphasis ?? false })),
    },
    passFeed: (e.pf_events ?? []).filter((x): x is HubPassEventRes => x !== null).map((x) => ({ name: x.name, city: s(x.city), outcome: x.outcome, time: s(x.time) })),
    subExam: {
      eyebrow: s(e.se_eyebrow),
      headline: e.se_headline,
      subline: s(e.se_subline),
      cards: (e.se_cards ?? []).filter((c): c is HubSubExamCardRes => c !== null).map(mapSubExamCard),
    },
    featureGrid: {
      eyebrow: s(e.fg_eyebrow),
      headline: e.fg_headline,
      ...(e.fg_headline_accent ? { headlineAccent: e.fg_headline_accent } : {}),
      ...(e.fg_subline ? { subline: e.fg_subline } : {}),
      features: (e.fg_features ?? []).filter((f): f is HubFeatureRes => f !== null).map((f, i) => ({
        id: `hub-feat-${i}`, icon: oneOf(FEATURE_ICONS, lv(f.icon), 'qbank'), headline: f.headline, description: s(f.description),
      })),
    },
    ngnHeader: {
      eyebrow: s(e.ngn_eyebrow),
      headline: s(e.ngn_headline),
      headlineAccent: s(e.ngn_headline_accent),
      headlineSuffix: s(e.ngn_headline_suffix),
      subline: s(e.ngn_subline),
    },
    whyChoose: {
      ...(e.wc_eyebrow ? { eyebrow: e.wc_eyebrow } : {}),
      headline: e.wc_headline,
      ...(e.wc_headline_accent ? { headlineAccent: e.wc_headline_accent } : {}),
      ...(e.wc_headline_suffix ? { headlineSuffix: e.wc_headline_suffix } : {}),
      ...(e.wc_subline ? { subline: e.wc_subline } : {}),
      benefits: (e.wc_benefits ?? []).filter((b): b is HubBenefitRes => b !== null).map((b, i) => ({
        id: `hub-why-${i}`, icon: oneOf(WHYCHOOSE_ICONS, lv(b.icon), 'target'), outcome: b.outcome, explainer: s(b.explainer),
      })),
    },
    howItWorks: {
      ...(e.hiw_eyebrow ? { eyebrow: e.hiw_eyebrow } : {}),
      headline: e.hiw_headline,
      ...(e.hiw_headline_accent ? { headlineAccent: e.hiw_headline_accent } : {}),
      ...(e.hiw_headline_suffix ? { headlineSuffix: e.hiw_headline_suffix } : {}),
      ...(e.hiw_subline ? { subline: e.hiw_subline } : {}),
      steps: (e.hiw_steps ?? []).filter((st): st is HubStepRes => st !== null).map((st, i) => ({
        id: `hub-step-${i}`, title: st.title, description: s(st.description), ...(st.meta ? { meta: st.meta } : {}),
      })),
    },
    testimonials: {
      ...(e.tst_eyebrow ? { eyebrow: e.tst_eyebrow } : {}),
      headline: e.tst_headline,
      ...(e.tst_headline_accent ? { headlineAccent: e.tst_headline_accent } : {}),
      ...(e.tst_headline_suffix ? { headlineSuffix: e.tst_headline_suffix } : {}),
      ...(e.tst_subline ? { subline: e.tst_subline } : {}),
      testimonials: (e.tst_items ?? []).filter((t): t is HubTestimonialRes => t !== null).map((t, i) => ({
        id: `hub-tst-${i}`, name: t.name, role: s(t.role), outcome: s(t.outcome), quote: t.quote,
        ...(t.rating ? { rating: RATINGS.find((r) => r === t.rating) ?? 5 } : {}),
      })),
    },
    costOfFailing: {
      eyebrow: s(e.cof_eyebrow),
      headline: e.cof_headline,
      headlineAccent: s(e.cof_headline_accent),
      lead: s(e.cof_lead),
      cards: (e.cof_cards ?? []).filter((c): c is HubCostCardRes => c !== null).map((c) => ({
        exam: c.exam, total: c.total,
        rows: (c.rows ?? []).filter((r): r is HubCostRowRes => r !== null).map((r) => ({ value: r.value, label: r.label })),
      })),
    },
    faq: (e.faq ?? []).filter((f): f is HubFaqRes => f !== null).map((f, i) => ({ id: `nclex-hub-${i}`, question: f.question, answer: f.answer })),
    finalCta: {
      eyebrow: s(e.cta_eyebrow),
      headline: e.cta_headline,
      headlineAccent: s(e.cta_headline_accent),
      lead: s(e.cta_lead),
      footnote: s(e.cta_footnote),
      rnCard: { eyebrow: s(e.cta_rn_eyebrow), title: s(e.cta_rn_title), statsSuffix: s(e.cta_rn_stats_suffix) },
      pnCard: { eyebrow: s(e.cta_pn_eyebrow), title: s(e.cta_pn_title), statsSuffix: s(e.cta_pn_stats_suffix) },
    },
  };
}

export async function fetchNclexHub(): Promise<NclexHubContent> {
  'use cache';
  cacheTag('pages');
  cacheTag('page:nclex-hub');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  const result = await executeGraphQLQuery<EntryResult<NclexHubResponse>>(GET_NCLEX_HUB_QUERY);
  if (!result.entry) {
    throw new Error('Missing CP content: pages/nclex-hub entry not found.');
  }
  return mapNclexHub(result.entry);
}

/* ------------------------------------------------------------------
 * SEO-only index pages (pricing, courses, blog) — body composed elsewhere,
 * metadata owned by a `page_seo` entry in the pages collection.
 * ------------------------------------------------------------------ */

interface PageSeoResponse {
  readonly seo_title: string | null;
  readonly meta_description: string | null;
}

export async function fetchPageSeo(slug: string): Promise<PageMeta> {
  'use cache';
  cacheTag('pages', `page:${slug}`);
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  const result = await executeGraphQLQuery<EntryResult<PageSeoResponse>>(GET_PAGE_SEO_QUERY, { slug });
  if (!result.entry) {
    throw new Error(`Missing CP content: pages/${slug} SEO entry not found.`);
  }
  return { title: result.entry.seo_title ?? '', description: result.entry.meta_description ?? '' };
}
