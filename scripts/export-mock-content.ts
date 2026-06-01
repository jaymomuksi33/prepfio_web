/**
 * One-shot content exporter: serialises the typed MOCK_* fixtures (the same
 * data the app renders in mock mode) into Statamic-entry-ready JSON, written
 * to the testavia-cms-app import directory. The PHP `testavia:import-content`
 * command consumes these files and writes real Statamic entries.
 *
 * This is the single source of truth for the seed: the live CMS reproduces
 * the client-approved site byte-for-byte because both read the same fixtures.
 *
 * Run:  npx tsx scripts/export-mock-content.ts
 */
import { mkdirSync, writeFileSync } from 'node:fs';

import { MOCK_COURSES } from '@/modules/courses/lib/mock-data';
import { MOCK_EXAMS } from '@/modules/exams/lib/mock-data';
import { MOCK_TESTIMONIALS } from '@/modules/testimonials/lib/mock-data';
import { MOCK_FAQS } from '@/modules/faqs/lib/mock-data';
import { MOCK_FEATURES } from '@/modules/features/lib/mock-data';
import { MOCK_STATS } from '@/modules/stats/lib/mock-data';
import { MOCK_GLOBALS } from '@/modules/globals/lib/mock-data';
import { MOCK_BLOG_POSTS } from '@/modules/blog/lib/mock-data';
import { MOCK_AUTHORS } from '@/modules/blog/lib/mock-authors';
import { MOCK_REVIEWERS } from '@/modules/blog/lib/mock-reviewers';
import { MOCK_CATEGORIES } from '@/modules/blog/lib/mock-categories';
import type { Course, CourseCta } from '@/modules/courses/types';
import type { Block } from '@/modules/blog/types/blocks';
import type { BannerBlock } from '@/modules/blog/types/banners';

const OUT = '/var/www/testavia-cms-app/storage/app/import';

/* ─── generic helpers ─────────────────────────────────────────────────── */

type Json = unknown;

const snake = (k: string): string =>
  k
    .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1_$2')
    .toLowerCase();

/** Recursively snake_case every object key; arrays/scalars pass through. */
function deepSnake(value: Json): Json {
  if (Array.isArray(value)) return value.map(deepSnake);
  if (value && typeof value === 'object') {
    const out: Record<string, Json> = {};
    for (const [k, v] of Object.entries(value as Record<string, Json>)) {
      out[snake(k)] = deepSnake(v);
    }
    return out;
  }
  return value;
}

/** Course CTA → flat prefixed fields (label/action/href). */
function courseCta(prefix: string, c: CourseCta): Record<string, Json> {
  return {
    [`${prefix}label`]: c.label,
    [`${prefix}action`]: c.action,
    [`${prefix}href`]: c.href ?? null,
  };
}

/** Section header (eyebrow/headline/accent/suffix/subline) → flat prefixed. */
function header(
  prefix: string,
  h: {
    eyebrow?: string;
    headline: string;
    headlineAccent?: string;
    headlineSuffix?: string;
    subline?: string;
  },
): Record<string, Json> {
  return {
    [`${prefix}eyebrow`]: h.eyebrow ?? null,
    [`${prefix}headline`]: h.headline,
    [`${prefix}headline_accent`]: h.headlineAccent ?? null,
    [`${prefix}headline_suffix`]: h.headlineSuffix ?? null,
    [`${prefix}subline`]: h.subline ?? null,
  };
}

/* ─── Bard (blog body) ────────────────────────────────────────────────── */

interface BardNode {
  type: string;
  attrs?: Record<string, Json>;
  content?: BardNode[];
  text?: string;
  marks?: { type: string; attrs?: Record<string, Json> }[];
}

/** markdown-lite (`**b**`, `*i*`, `[label](href)`) → Bard text nodes. */
function mdText(s: string): BardNode[] {
  const nodes: BardNode[] = [];
  const re = /(\[([^\]]+)\]\(([^)]+)\))|(\*\*([^*]+)\*\*)|(\*([^*]+)\*)/;
  let rest = s;
  while (rest.length) {
    const m = re.exec(rest);
    if (!m) {
      nodes.push({ type: 'text', text: rest });
      break;
    }
    if (m.index > 0) nodes.push({ type: 'text', text: rest.slice(0, m.index) });
    if (m[1]) nodes.push({ type: 'text', text: m[2], marks: [{ type: 'link', attrs: { href: m[3] } }] });
    else if (m[4]) nodes.push({ type: 'text', text: m[5], marks: [{ type: 'bold' }] });
    else if (m[6]) nodes.push({ type: 'text', text: m[7], marks: [{ type: 'italic' }] });
    rest = rest.slice(m.index + m[0].length);
  }
  return nodes.length ? nodes : [{ type: 'text', text: s }];
}

/** Banner block → Statamic set `values` (type + snake_case fields, CTA flattened). */
function bannerValues(b: BannerBlock): Record<string, Json> {
  const rec = b as unknown as Record<string, Json>;
  const { kind, cta, us, them, ...rest } = rec;
  const v: Record<string, Json> = { type: String(kind).replace(/-/g, '_') };
  if (us && typeof us === 'object') {
    const u = us as { label: string; items: string[] };
    v.us_label = u.label;
    v.us_items = u.items;
  }
  if (them && typeof them === 'object') {
    const t = them as { label: string; items: string[] };
    v.them_label = t.label;
    v.them_items = t.items;
  }
  if (cta && typeof cta === 'object') {
    const c = cta as { label: string; href: string };
    v.cta_label = c.label;
    v.cta_href = c.href;
  }
  for (const [k, val] of Object.entries(rest)) v[snake(k)] = deepSnake(val);
  // priority-framework's grid handle is `levels` in the blueprint (renamed to
  // avoid a GraphQL type collision with price-tier's `tiers` grid).
  if (v.type === 'priority_framework' && 'tiers' in v) {
    v.levels = v.tiers;
    delete v.tiers;
  }
  return v;
}

function setNode(slug: string, i: number, values: Record<string, Json>): BardNode {
  return { type: 'set', attrs: { id: `${slug}-${i}`, values } };
}

/** Block[] → Statamic Bard value array. */
function blocksToBard(slug: string, blocks: readonly Block[]): BardNode[] {
  return blocks.map((block, i): BardNode => {
    switch (block.kind) {
      case 'heading':
        return { type: 'heading', attrs: { level: block.level }, content: mdText(block.text) };
      case 'paragraph':
        return { type: 'paragraph', content: mdText(block.text) };
      case 'list':
        return {
          type: block.ordered ? 'orderedList' : 'bulletList',
          content: block.items.map((it) => ({
            type: 'listItem',
            content: [{ type: 'paragraph', content: mdText(it) }],
          })),
        };
      case 'divider':
        return { type: 'horizontalRule' };
      case 'image':
        // No image blocks in the current fixtures; represent defensively as a paragraph link.
        return { type: 'paragraph', content: mdText(`[${block.alt}](${block.src})`) };
      case 'pullquote':
        return setNode(slug, i, { type: 'pullquote', text: block.text, attribution: block.attribution ?? null });
      case 'banner':
        return setNode(slug, i, bannerValues(block.banner));
    }
  });
}

/* ─── per-collection adapters ─────────────────────────────────────────── */

interface EntryRow {
  slug: string;
  published: boolean;
  date?: string;
  data: Record<string, Json>;
}

const exams = (): EntryRow[] =>
  MOCK_EXAMS.map((e) => ({
    slug: e.slug,
    published: true,
    data: { title: e.title, code: e.code, meta: e.meta, mockup: e.mockup, color: e.color, features: e.features },
  }));

const testimonials = (): EntryRow[] =>
  MOCK_TESTIMONIALS.map((t) => ({
    slug: t.id,
    published: true,
    data: {
      title: t.name,
      name: t.name,
      role: t.role ?? null,
      exam: t.exam,
      quote: t.quote,
      score: t.score,
      initial: t.initial,
      photo: t.photo ?? null,
    },
  }));

const faqs = (): EntryRow[] =>
  MOCK_FAQS.map((f) => ({
    slug: f.id,
    published: true,
    data: { title: f.question, question: f.question, answer: f.answer, scope: 'site' },
  }));

const features = (): EntryRow[] =>
  MOCK_FEATURES.map((f) => ({
    slug: f.id,
    published: true,
    data: { title: f.title, icon: f.icon, body: f.body },
  }));

const stats = (): EntryRow[] =>
  MOCK_STATS.map((s) => ({
    slug: s.id,
    published: true,
    data: { title: s.label, label: s.label, value: s.value, suffix: s.suffix, format: s.format },
  }));

const authors = (): EntryRow[] =>
  MOCK_AUTHORS.map((a) => ({
    slug: a.slug,
    published: true,
    data: {
      title: a.name,
      credentials: a.credentials,
      role: a.role,
      bio: a.bio,
      avatar_src: a.avatarSrc ?? null,
      linkedin_url: a.linkedinUrl ?? null,
      stats: (a.stats ?? []).map((s) => ({ label: s.label, value: s.value })),
    },
  }));

const reviewers = (): EntryRow[] =>
  MOCK_REVIEWERS.map((r) => ({
    slug: r.slug,
    published: true,
    data: {
      title: r.name,
      credentials: r.credentials,
      specialty: r.specialty,
      role: r.role,
      bio: r.bio ?? null,
    },
  }));

const posts = (): EntryRow[] =>
  MOCK_BLOG_POSTS.map((p) => ({
    slug: p.slug,
    published: true,
    date: p.publishedAt,
    data: {
      title: p.title,
      excerpt: p.excerpt,
      cover_image: p.coverImage ?? null,
      reading_minutes: p.readingMinutes,
      featured: p.featured ?? false,
      // relations (resolved slug→id in importer pass B)
      category: p.categorySlug,
      author: p.authorSlug,
      reviewers: (p.reviewers ?? []).map((r) => ({ reviewer: r.reviewerSlug, reviewed_at: r.reviewedAt })),
      // SEO
      meta_description: p.seo?.description ?? p.excerpt,
      body: blocksToBard(p.slug, p.blocks),
    },
  }));

function courseRow(c: Course): EntryRow {
  const d: Record<string, Json> = {
    title: c.title,
    color: c.color,
    meta_description: c.metaDescription,
    parent_course: c.parentSlug, // relation slug (pass B); null stays null
    // hero
    hero_eyebrow: c.hero.eyebrow ?? null,
    hero_h1: c.hero.h1,
    hero_h1_accent: c.hero.h1Accent ?? null,
    hero_credibility_subline: c.hero.credibilitySubline,
    ...courseCta('hero_primary_', c.hero.primaryCta),
    ...courseCta('hero_secondary_', c.hero.secondaryCta),
    hero_video_url: c.hero.heroVideoUrl ?? null,
    hero_video_poster: c.hero.heroVideoPoster ?? null,
    hero_badges: c.hero.badges ?? [],
    hero_free_trial_headline: c.hero.freeTrialOffer?.headline ?? null,
    hero_free_trial_sublabel: c.hero.freeTrialOffer?.sublabel ?? null,
    // stats strip
    stats_strip: c.statsStrip.map((s) => ({ value: s.value, label: s.label, emphasis: s.emphasis ?? false })),
    // social proof
    social_bold_value: c.socialProof.boldNumber.value,
    social_bold_label: c.socialProof.boldNumber.label,
    social_passrate_value: c.socialProof.passRate.value,
    social_passrate_label: c.socialProof.passRate.label,
    social_quote_name: c.socialProof.featuredQuote.name,
    social_quote_credentials: c.socialProof.featuredQuote.credentials,
    social_quote_title: c.socialProof.featuredQuote.title,
    social_quote_text: c.socialProof.featuredQuote.quote,
    social_quote_photo: c.socialProof.featuredQuote.photoSrc,
    // pricing tiers
    pricing_tiers: c.pricingTiers.map((t) => ({
      tier_id: t.id,
      name: t.name,
      badge: t.badge ?? null,
      recommended_for: t.recommendedFor,
      description: t.description,
      features: t.features,
      recommended_duration: t.recommendedDuration,
      trust_badges: t.trustBadges ?? [],
      prices: Object.entries(t.prices).map(([duration, cell]) => ({
        duration,
        sale: cell?.sale ?? null,
        original: cell?.original ?? null,
      })),
      ...courseCta('cta_', t.cta),
    })),
    // comparison rows
    comparison_rows: c.comparisonRows.map((r) => ({
      label: r.label,
      cells: r.cells.map((cell) => ({ tier_id: cell.tierId, value: cell.value })),
    })),
    // exit intent
    exit_headline: c.exitIntent.headline,
    exit_offer_label: c.exitIntent.offerLabel,
    exit_discount_pct: c.exitIntent.discountPct,
    exit_disclaimer: c.exitIntent.disclaimer ?? null,
    // faq
    faq: c.faq.map((f) => ({ question: f.question, answer: f.answer })),
    // instructors
    instructors: c.instructors.map((i) => ({
      name: i.name,
      credentials: i.credentials,
      specialty: i.specialty,
      profile_href: i.profileHref,
      photo: i.photoSrc,
      bio: i.bio,
    })),
    // case studies
    case_studies: c.caseStudies.map((cs) => ({
      student_name: cs.studentName,
      weeks: cs.weeks,
      before_score: cs.beforeScore,
      after_score: cs.afterScore,
      quote: cs.quote,
      photo: cs.photoSrc,
    })),
    // related (relation slugs)
    related_courses: c.relatedCourses.map((r) => ({ course: r.slug, blurb: r.blurb })),
  };

  if (c.guarantee) {
    d.guarantee_badge_text = c.guarantee.badgeText;
    d.guarantee_headline = c.guarantee.headline;
    d.guarantee_bullets = c.guarantee.bullets;
    d.guarantee_eligibility = c.guarantee.eligibility ?? [];
  }
  if (c.whoFor) {
    Object.assign(d, header('whofor_', c.whoFor));
    d.whofor_personas = c.whoFor.personas.map((p) => ({
      icon: p.icon,
      headline: p.headline,
      description: p.description,
      recommended_tier_id: p.recommendedTierId,
      recommended_label: p.recommendedLabel,
    }));
  }
  if (c.featureGrid) {
    Object.assign(d, header('feature_grid_', c.featureGrid));
    d.feature_grid_features = c.featureGrid.features.map((f) => ({
      icon: f.icon,
      headline: f.headline,
      description: f.description,
    }));
  }
  if (c.whyChoose) {
    Object.assign(d, header('why_choose_', c.whyChoose));
    d.why_choose_benefits = c.whyChoose.benefits.map((b) => ({
      icon: b.icon,
      outcome: b.outcome,
      explainer: b.explainer,
    }));
  }
  if (c.howItWorks) {
    Object.assign(d, header('how_it_works_', c.howItWorks));
    d.how_it_works_cta_label = c.howItWorks.ctaLabel ?? null;
    d.how_it_works_steps = c.howItWorks.steps.map((s) => ({
      title: s.title,
      description: s.description,
      meta: s.meta ?? null,
    }));
  }
  if (c.testimonialsBlock) {
    Object.assign(d, header('testimonials_block_', c.testimonialsBlock));
    d.testimonials_block_items = c.testimonialsBlock.testimonials.map((t) => ({
      name: t.name,
      role: t.role,
      outcome: t.outcome,
      quote: t.quote,
      rating: t.rating ?? null,
    }));
  }
  if (c.retakeCost) {
    d.retake_eyebrow = c.retakeCost.eyebrow ?? null;
    d.retake_headline = c.retakeCost.headline;
    d.retake_lead = c.retakeCost.lead;
    d.retake_items = c.retakeCost.items.map((i) => ({ amount: i.amount, label: i.label, tone: i.tone ?? 'cost' }));
  }
  if (c.authorship) {
    Object.assign(d, header('authorship_', c.authorship));
    d.authorship_stats = c.authorship.stats.map((s) => ({ value: s.value, label: s.label, emphasis: s.emphasis ?? false }));
    d.authorship_qc_steps = c.authorship.qcSteps ?? [];
  }
  if (c.passFeedEvents) {
    d.pass_feed_events = c.passFeedEvents.map((e) => ({ name: e.name, city: e.city, outcome: e.outcome, time: e.time }));
  }
  if (c.subProductCards) {
    d.sub_product_cards = c.subProductCards.map((s) => ({
      course: s.slug,
      href: s.href,
      title: s.title,
      price_from: s.priceFrom,
      highlight: s.highlight ?? null,
      description: s.description,
      features: s.features,
    }));
  }
  if (c.specialtyTabs) {
    d.specialty_tabs = c.specialtyTabs.map((t) => ({
      tab_id: t.id,
      course: t.slug,
      board: t.board,
      href: t.href,
      label: t.label,
      questions_count: t.questionsCount,
      price_from: t.priceFrom,
      description: t.description,
      stats: t.stats.map((s) => ({ value: s.value, label: s.label, emphasis: s.emphasis ?? false })),
    }));
  }
  if (c.curriculum) {
    d.curriculum = c.curriculum.map((sec) => ({
      type: 'section',
      group: sec.group,
      title: sec.title,
      description: sec.description,
      bundle_price: sec.bundlePrice ?? null,
      bundle_savings: sec.bundleSavings ?? null,
      modules: sec.modules.map((m) => ({
        name: m.name,
        slug: m.slug,
        price: m.price,
        video_count: m.videoCount ?? null,
        question_count: m.questionCount ?? null,
        outcome_proof: m.outcomeProof ?? null,
      })),
    }));
  }
  if (c.ceCredits) {
    d.ce_contact_hours = c.ceCredits.contactHours;
    d.ce_accreditation = c.ceCredits.accreditation;
    d.ce_badge_image_alt = c.ceCredits.badgeImageAlt;
  }
  if (c.examDifferentiator) {
    d.exam_diff_a_name = c.examDifferentiator.examAName;
    d.exam_diff_b_name = c.examDifferentiator.examBName;
    d.exam_diff_headline = c.examDifferentiator.headline;
    d.exam_diff_rows = c.examDifferentiator.rows.map((r) => ({ attribute: r.attribute, exam_a: r.examA, exam_b: r.examB }));
  }
  if (c.boardComparator) {
    d.board_comparator_headline = c.boardComparator.headline;
    d.board_comparator_rows = c.boardComparator.rows.map((r) => ({ attribute: r.attribute, aanp: r.aanp, ancc: r.ancc }));
  }
  if (c.employerReimbursement) {
    d.employer_headline = c.employerReimbursement.headline;
    d.employer_description = c.employerReimbursement.description;
    d.employer_bullets = c.employerReimbursement.bullets;
    d.employer_download_label = c.employerReimbursement.downloadLabel;
    d.employer_download_href = c.employerReimbursement.downloadHref;
  }
  if (c.careerRoi) {
    d.career_headline = c.careerRoi.headline;
    d.career_avg_salary_lift = c.careerRoi.avgSalaryLift;
    d.career_description = c.careerRoi.description;
    d.career_bullets = c.careerRoi.bullets;
  }
  if (c.subjectMatrix) {
    Object.assign(d, header('subject_matrix_', c.subjectMatrix));
    d.subject_matrix_subjects = c.subjectMatrix.subjects.map((s) => ({
      icon: s.icon,
      name: s.name,
      meta: s.meta,
      question_count: s.questionCount,
      video_hours: s.videoHours,
      tested: s.tested,
      school_note: s.schoolNote ?? null,
    }));
  }
  if (c.schoolCutoffs) {
    Object.assign(d, header('school_cutoffs_', c.schoolCutoffs));
    d.school_cutoffs_suffix = c.schoolCutoffs.cutoffSuffix ?? null;
    d.school_cutoffs_schools = c.schoolCutoffs.schools.map((s) => ({
      school: s.school,
      program_label: s.programLabel,
      location: s.location,
      cutoff: s.cutoff,
      tier: s.tier,
      note: s.note ?? null,
    }));
  }

  return { slug: c.slug, published: true, data: d };
}

const courses = (): EntryRow[] => MOCK_COURSES.map(courseRow);

const categories = () =>
  MOCK_CATEGORIES.map((c) => ({
    slug: c.slug,
    data: { title: c.name, tagline: c.tagline, description: c.description },
  }));

function globals(): Record<string, Json> {
  const g = MOCK_GLOBALS;
  return {
    brand_name: g.brand.name,
    brand_mark: g.brand.mark,
    brand_tagline: g.brand.tagline,
    brand_contact_email: g.brand.contactEmail,
    nav: g.nav.map((n) => ({ label: n.label, href: n.href })),
    hero_eyebrow: g.hero.eyebrow,
    hero_headline: g.hero.headline,
    hero_headline_accent: g.hero.headlineAccent,
    hero_subheadline: g.hero.subheadline,
    hero_primary_cta: g.hero.primaryCta,
    hero_secondary_cta: g.hero.secondaryCta,
    hero_secondary_href: g.hero.secondaryHref,
    hero_trust: g.hero.trust.map((t) => ({ icon: t.icon, text: t.text })),
    footer_description: g.footer.description,
    footer_legal: g.footer.legal,
    footer_columns: g.footer.columns.map((col) => ({
      type: 'column',
      title: col.title,
      links: col.links.map((l) => ({ label: l.label, href: l.href })),
    })),
  };
}

/* ─── write ───────────────────────────────────────────────────────────── */

mkdirSync(OUT, { recursive: true });
const write = (name: string, payload: unknown): void => {
  writeFileSync(`${OUT}/${name}.json`, JSON.stringify(payload, null, 2));
  const count = Array.isArray(payload) ? payload.length : 1;
  console.log(`  ${name}.json — ${count} record(s)`);
};

console.log('Exporting mock content →', OUT);
write('courses', courses());
write('exams', exams());
write('posts', posts());
write('authors', authors());
write('reviewers', reviewers());
write('testimonials', testimonials());
write('faqs', faqs());
write('features', features());
write('stats', stats());
write('categories', categories());
write('globals', globals());
console.log('Done.');
