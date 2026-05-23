import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  ClipboardCheck,
  FlaskConical,
  GraduationCap,
  HeartPulse,
  Microscope,
  PenLine,
  PlayCircle,
  ShieldCheck,
  Stethoscope,
  Trophy,
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/modules/core/components/ui/accordion';
import { Button } from '@/modules/core/components/ui/button';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import { WhyChoose } from '@/modules/landing/components/sections/why-choose';
import { MOCK_TESTIMONIALS } from '@/modules/testimonials/lib/mock-data';
import { buildMetadata } from '@/modules/seo/lib/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'About Testavia',
  description:
    'Testavia is built by practicing US RNs and NPs for the next generation of nurses preparing for the NCLEX, TEAS, HESI, NP boards, and CCRN. 94% first-try pass, 120k+ students.',
  path: '/about',
});

/* ---------------------------------------------------------------------------
 * About page — editorial redesign.
 *
 * Aesthetic direction: editorial-clinical. Big serif moments (Fraunces via
 * .display-h1/.display-h2), asymmetric photo collages, rotated stamp-style
 * badges, hand-drawn SVG flourishes between sections, polaroid-style team
 * avatars, drop caps, and grain overlays. Photography is treated as a design
 * object — not decoration.
 *
 * Server-rendered. No hooks, no client state. CSS-only motion.
 * Engineering rules: no `any`, no `as` (other than `as const`), no inline
 * lint disables, no `!`. Lucide icon components stored directly on tuples.
 * ------------------------------------------------------------------------- */

/**
 * PLACEHOLDER press logos. Real wordmarks + legal sign-off required before
 * launch. Each entry pairs a publication name with a deliberately distinct
 * type treatment so the row reads as a logo wall, not a list. Replace with
 * SVG wordmarks once partnerships are confirmed.
 */
const PRESS_LOGOS = [
  { name: 'NurseWise', className: 'font-serif italic text-xl sm:text-2xl' },
  {
    name: 'ALLIED HEALTH WEEKLY',
    className: 'font-display font-black text-[0.7rem] sm:text-sm tracking-widest leading-tight',
  },
  { name: 'Clinical · Edge', className: 'font-mono text-sm sm:text-base tracking-wider' },
  { name: 'RN Today', className: 'font-serif font-bold text-xl sm:text-2xl tracking-tight' },
  { name: 'Bedside', className: 'font-serif italic font-light text-2xl sm:text-3xl' },
  {
    name: 'THE MEDICAL STUDENT',
    className: 'font-display text-[0.65rem] sm:text-xs font-semibold tracking-[0.25em] leading-tight',
  },
] as const;

const TRUST_PROPS = [
  'Built by practicing US RNs',
  'NGN-aligned from question 1',
  'Pass-first or full refund',
  '120k+ first-try passes',
] as const;

const STORY_ACTS = [
  {
    year: '2023',
    month: 'April',
    title: 'The exam everyone studied for stopped existing.',
    body:
      'NCSBN replaced the NCLEX with the Next Generation NCLEX — case-based items, bowtie matrices, drag-and-drop sequences, an entirely new clinical-judgment scoring model. Every legacy provider patched. Bolted a new chapter on. Called it done.',
  },
  {
    year: '2023',
    month: 'May → July',
    title: 'Students kept failing on the wrong item types.',
    body:
      'Our founders were practicing RNs precepting new grads on the floor. We watched bright students sit a test they had not actually prepared for, because the prep banks they paid for were drilling them on a 2014 exam. The break point was a friend failing for the second time on a bowtie she had never seen modeled.',
  },
  {
    year: '2026',
    month: 'August 2023 → today',
    title: 'So we rebuilt the question bank from scratch.',
    body:
      "Every item authored by a currently-licensed US RN, NP, or specialty-cert clinician. Every clinical-judgment scenario field-tested against a live student cohort before it ships. Three years later, 120,000+ first-try passes and we're still the only major prep platform that didn't retrofit old content.",
  },
] as const;

/**
 * PLACEHOLDER identifiers per the codebase convention (see
 * `credential-strip.tsx`, `testimonials/lib/mock-data.ts`). Replace with
 * verified bios + consent before launch.
 */
const FOUNDER_SIGNATURE = {
  names: 'Mara, Priya & Sam',
  credentials: 'Co-founders · all currently licensed RNs · all sat the NGN',
  portrait: '/images/about/sarah.png',
} as const;

const QUESTION_PIPELINE = [
  {
    icon: PenLine,
    step: '01',
    title: 'Draft',
    body: 'A practicing RN writes the item against the current NCSBN test plan.',
  },
  {
    icon: Stethoscope,
    step: '02',
    title: 'Clinical review',
    body: 'A specialty-board-certified clinician audits accuracy, distractors, rationale.',
  },
  {
    icon: Microscope,
    step: '03',
    title: 'NGN format edit',
    body: 'Editor maps to the right item type — bowtie, case study, drop-down rationale.',
  },
  {
    icon: FlaskConical,
    step: '04',
    title: 'Field test',
    body: 'Live 200-student cohort. Items below 0.20 discrimination index get dropped, not patched.',
  },
] as const;

const PRINCIPLES = [
  {
    icon: Trophy,
    title: 'Pass rate is the only metric.',
    body:
      'Not enrollments. Not minutes-in-app. Not testimonials. The single number we tune against is what percentage of our students pass on their first attempt.',
  },
  {
    icon: Stethoscope,
    title: 'Written by people who took the exam.',
    body:
      "Every question authored or audited by a practicing US RN, NP, or specialty-board-certified clinician. We don't license third-party banks.",
  },
  {
    icon: Microscope,
    title: 'Rebuilt for the new NGN.',
    body:
      "When NCSBN released the Next Generation NCLEX in 2023, we rewrote the bank from scratch. Most providers retrofitted ten-year-old content.",
  },
  {
    icon: ShieldCheck,
    title: 'The guarantee is the product.',
    body:
      'Pass-first or full refund on qualifying plans. Eligibility conditions in plain English on every course page.',
  },
] as const;

/**
 * PLACEHOLDER team — credentials + specialty only, portrait reuses existing
 * student photography until product fills in real bios. Photos rotate
 * polaroid-style; the rotation values are part of the layout, not data, so
 * they live in the JSX, not here.
 */
const TEAM_ROLES = [
  {
    photo: '/images/students/student-1.jpg',
    role: 'Med-Surg curriculum lead',
    creds: 'RN, MSN · 12 yrs ICU',
  },
  {
    photo: '/images/students/student-2.jpg',
    role: 'NCLEX content director',
    creds: 'RN, BSN, MEd · 9 yrs prep',
  },
  {
    photo: '/images/students/student-3.jpg',
    role: 'Pharmacology editor',
    creds: 'RN, PharmD · oncology',
  },
  {
    photo: '/images/students/student-4.jpg',
    role: 'NGN clinical-judgment author',
    creds: 'RN, DNP · simulation',
  },
  {
    photo: '/images/about/sarah.png',
    role: 'TEAS / HESI lead',
    creds: 'RN, BSN, NCSN · pre-licensure',
  },
  {
    photo: '/images/students/student-1.jpg',
    role: 'CCRN content',
    creds: 'RN, CCRN, MICN · trauma ICU',
  },
] as const;

/**
 * Program families with every leaf product. Hrefs match the live routes
 * under `src/app/(marketing)/`. Hardcoded rather than `fetchAllCourses()`
 * to keep the About page render-static; swap to the fetched payload when
 * the catalog stabilises.
 *
 * Layout contract: 1-product families render as a wide single card on
 * the right; 2-3 product families render as a row of cards. Family-level
 * "Explore" link routes to the hub page when one exists.
 */
const PROGRAM_FAMILIES = [
  {
    id: 'pre-nursing',
    eyebrow: 'Pre-licensure',
    name: 'Pre-Nursing',
    body: 'The entrance exam standing between you and your seat. Pick by what your school requires.',
    hubHref: '/pre-nursing',
    photo: '/images/about/nursing.png',
    icon: GraduationCap,
    products: [
      {
        href: '/pre-nursing/teas-7',
        name: 'TEAS 7',
        stat: '92% pass · 1,900 items',
        blurb: 'Required by most US BSN/ADN programs.',
      },
      {
        href: '/pre-nursing/hesi-a2',
        name: 'HESI A2',
        stat: '89% pass · 1,400 items',
        blurb: 'For schools that require HESI instead of TEAS.',
      },
    ],
  },
  {
    id: 'nursing-school',
    eyebrow: 'In-program',
    name: 'Nursing School',
    body: "Subject-by-subject companion for the courses you're sitting right now.",
    hubHref: '/nursing-school',
    photo: null,
    icon: ClipboardCheck,
    products: [
      {
        href: '/nursing-school',
        name: 'Full program',
        stat: '+0.7 avg GPA lift',
        blurb: 'Anatomy · Pharm · Fundamentals · Med-Surg · Mental Health · Peds · Maternal · Community.',
      },
    ],
  },
  {
    id: 'nclex',
    eyebrow: 'Licensure exam',
    name: 'NCLEX',
    body: 'The licensure test itself. Rebuilt from scratch when NCSBN released the NGN in 2023.',
    hubHref: '/nclex',
    photo: '/images/about/nclex.png',
    icon: Trophy,
    products: [
      {
        href: '/nclex-rn',
        name: 'NCLEX-RN',
        stat: '97% first-try pass · 4,200 items',
        blurb: 'For BSN and ADN graduates. NGN bowties, case studies, video rationales.',
      },
      {
        href: '/nclex-pn',
        name: 'NCLEX-PN',
        stat: '94% first-try pass · 2,800 items',
        blurb: 'PN/LPN-specific scope, items by practicing LPN/LVN educators.',
      },
    ],
  },
  {
    id: 'np',
    eyebrow: 'Specialty boards',
    name: 'Nurse Practitioner',
    body: 'AANP- and ANCC-aligned question banks. Authored entirely by board-certified NPs in each specialty.',
    hubHref: '/nurse-practitioner',
    photo: '/images/about/teas.png',
    icon: Microscope,
    products: [
      {
        href: '/nurse-practitioner/fnp',
        name: 'FNP-BC',
        stat: '93% first-sit',
        blurb: 'Family Nurse Practitioner — AANP and ANCC routes.',
      },
      {
        href: '/nurse-practitioner/agnp',
        name: 'AGNP',
        stat: '92% first-sit',
        blurb: 'Adult-Gerontology Primary Care, ANCC-aligned.',
      },
      {
        href: '/nurse-practitioner/pmhnp',
        name: 'PMHNP',
        stat: '91% first-sit',
        blurb: 'Psychiatric Mental Health, written by board-cert PMHNPs.',
      },
    ],
  },
  {
    id: 'ccrn',
    eyebrow: 'Specialty cert',
    name: 'CCRN',
    body: 'Adult critical care certification — hemodynamics, vasoactives, ventilator weaning.',
    hubHref: '/ccrn',
    photo: null,
    icon: HeartPulse,
    products: [
      {
        href: '/ccrn',
        name: 'Adult CCRN',
        stat: '91% first-try · 1,500 items',
        blurb: 'Authored by trauma and medical-ICU RNs with active CCRN certification.',
      },
    ],
  },
  {
    id: 'for-schools',
    eyebrow: 'B2B · Institutional',
    name: 'For Schools',
    body: 'Bulk licensing for nursing programs. Cohort analytics, custom integrations, student support included.',
    hubHref: '/for-schools',
    photo: null,
    icon: Stethoscope,
    products: [
      {
        href: '/for-schools',
        name: 'Institutional partnerships',
        stat: 'Custom pricing',
        blurb: 'Talk to our partnerships team about cohort licensing and analytics.',
      },
    ],
  },
] as const;

const RECEIPTS = [
  { value: '2023', label: 'Founded', note: 'Launched alongside the NGN rollout.' },
  { value: '120k+', label: 'First-try passes', note: 'NCLEX, TEAS, HESI, NP, CCRN.' },
  { value: '94%', label: 'Pass rate', note: '2024–25 cohort. n = 12,847 score reports.' },
  { value: '18', label: 'Nurses on staff', note: 'All currently US-licensed.' },
] as const;

const GUARANTEE_BULLETS = [
  'Finish 90% of the assigned question bank.',
  'Sit the real exam within 30 days of your readiness score landing green.',
  "Don't pass on the first attempt? Email your score report — full refund in 5 business days.",
] as const;

const FAQ_ITEMS = [
  {
    id: 'who-writes',
    q: 'Who actually writes the questions?',
    a: 'Currently-licensed US RNs and NPs on our payroll, plus a small bench of specialty-certified clinicians (CCRN, FNP-BC, PMHNP-BC, AGACNP) for cert-specific banks. We do not license third-party item banks and we do not use AI to generate clinical content.',
  },
  {
    id: 'vs-uworld',
    q: 'How are you different from UWorld, Kaplan, or Mometrix?',
    a: 'Two things. (1) We rebuilt the bank from scratch for the Next Generation NCLEX in 2023 instead of patching legacy content. (2) Our guarantee is plain-English: pass-first or full refund on qualifying plans, with the eligibility written on every course page.',
  },
  {
    id: 'accredited',
    q: 'Are you accredited?',
    a: 'Testavia is a prep platform, not a nursing program — there is no accrediting body for exam-prep companies. What matters is alignment with the current NCSBN test plan, which we publish per exam on each course page.',
  },
  {
    id: 'refunds',
    q: 'How does the pass-first refund actually work?',
    a: 'Complete 90% of your assigned bank, sit the exam within 30 days of your readiness score going green, and if you do not pass on the first attempt email support your official score report. Full refund in 5 business days. No retention call.',
  },
  {
    id: 'contact',
    q: 'How do I get in touch with a real human?',
    a: 'Every plan ships with email support staffed by RNs during weekday business hours, and our content team takes question-quality feedback directly. Flag a clinically-wrong item and it goes to a nurse editor within 24 hours.',
  },
] as const;

/**
 * Reusable hand-drawn SVG scribble used as a section-separator flourish.
 * Inlined so it can be coloured via `currentColor` and re-sized in one place.
 */
function Scribble({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden
      className={className}
    >
      <path d="M2 12 C 24 2, 46 22, 68 12 S 112 2, 134 12 S 158 14, 158 14" />
    </svg>
  );
}

/**
 * AboutPage — Testavia's editorial about surface.
 * Server component, no client state, CSS-only motion.
 */
export default function AboutPage() {
  const testimonialCut = MOCK_TESTIMONIALS.slice(0, 3);
  const heroQuote = MOCK_TESTIMONIALS[0];

  return (
    <>
      {/* ════════════════════════════════════════════════════════════════
          1. HERO — asymmetric editorial split with photo collage
          ════════════════════════════════════════════════════════════════ */}
      <section className="relative isolate overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(60% 70% at 10% 10%, color-mix(in oklch, var(--accent) 18%, transparent), transparent 60%), radial-gradient(50% 60% at 90% 0%, color-mix(in oklch, var(--primary) 12%, transparent), transparent 70%), radial-gradient(40% 80% at 100% 100%, color-mix(in oklch, var(--bg-deep) 80%, transparent), transparent)',
          }}
        />
        <div className="container grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          {/* LEFT — words */}
          <div className="relative space-y-7">
            <span className="eyebrow">Est. 2023 · Brooklyn / Lagos / remote</span>
            <h1 className="display-h1">
              Built by nurses{' '}
              <span className="display-accent">who passed the exam</span>{' '}
              <span className="relative inline-block">
                you&apos;re about to take.
                <svg
                  aria-hidden
                  viewBox="0 0 220 12"
                  className="absolute -bottom-2 left-0 h-3 w-full text-accent/60"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M2 8 C 50 2, 100 12, 150 6 S 218 4, 218 4" />
                </svg>
              </span>
            </h1>
            <p className="lead max-w-xl">
              Testavia exists because the night before the NCLEX, our founders couldn&apos;t find
              a single prep platform that felt like it was written by someone who&apos;d
              actually sat the test. So we built one.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <SignupTrigger size="lg" variant="accent" className="w-full sm:w-auto">
                Try a free practice exam
                <ArrowRight size={16} />
              </SignupTrigger>
              <Button asChild size="lg" variant="ghost" className="w-full sm:w-auto">
                <Link href="#methodology">How a question is built →</Link>
              </Button>
            </div>

            {/* in-line micro-credibility */}
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2">
              <li className="flex items-center gap-2 font-mono text-[0.75rem] uppercase tracking-widest text-ink-soft">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-success" />
                94% first-try pass
              </li>
              <li className="flex items-center gap-2 font-mono text-[0.75rem] uppercase tracking-widest text-ink-soft">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                18 RNs / NPs on staff
              </li>
              <li className="flex items-center gap-2 font-mono text-[0.75rem] uppercase tracking-widest text-ink-soft">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-warning" />
                4.9 ★ · 3,284 reviews
              </li>
            </ul>
          </div>

          {/* RIGHT — photo collage */}
          <div className="relative mx-auto aspect-[5/6] w-full max-w-[560px]">
            {/* radial backplate */}
            <div
              aria-hidden
              className="absolute inset-0 -z-10 rounded-[2.5rem]"
              style={{
                background:
                  'radial-gradient(70% 70% at 50% 40%, color-mix(in oklch, var(--accent) 30%, transparent), transparent 70%)',
                filter: 'blur(40px)',
              }}
            />

            {/* primary photo card */}
            <div className="absolute inset-0 overflow-hidden rounded-[2rem] border border-border bg-card shadow-2xl">
              <Image
                src="/images/about/hero.png"
                alt="Three Testavia nurses in scrubs"
                fill
                priority
                sizes="(min-width: 1024px) 480px, 90vw"
                className="object-cover"
              />
              {/* tinted glass scrim for navy brand coherence */}
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, transparent 40%, color-mix(in oklch, var(--background) 70%, transparent) 100%)',
                }}
              />
              {/* grain overlay */}
              <div
                aria-hidden
                className="absolute inset-0 opacity-40 mix-blend-overlay"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.18) 1px, transparent 0)",
                  backgroundSize: '3px 3px',
                }}
              />
            </div>

            {/* floating stamp — top-right rotated */}
            <div className="absolute -right-2 top-4 grid h-24 w-24 rotate-[8deg] place-items-center rounded-full border-2 border-accent/60 bg-card/90 p-2 text-center font-mono text-[0.55rem] uppercase tracking-widest text-accent shadow-lg backdrop-blur sm:top-6 md:-right-6 md:top-10 md:h-28 md:w-28 md:text-[0.6rem]">
              <div className="grid h-full w-full place-items-center rounded-full border border-dashed border-accent/40">
                <div className="leading-tight">
                  NGN
                  <br />
                  2023 →
                  <br />
                  <span className="text-foreground">aligned</span>
                </div>
              </div>
            </div>

            {/* floating stat pill — top-left */}
            <div className="absolute -left-3 top-20 -rotate-2 rounded-2xl border border-border bg-card/95 px-4 py-3 shadow-lg backdrop-blur md:-left-8">
              <p className="font-display text-3xl leading-none tracking-tight tabular-nums text-accent md:text-4xl">
                94%
              </p>
              <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-widest text-ink-soft">
                first-try pass
              </p>
            </div>

            {/* floating quote bubble — bottom */}
            <div className="absolute -bottom-4 -left-2 flex max-w-[260px] items-start gap-3 rounded-2xl border border-border bg-card/95 p-3 shadow-xl backdrop-blur md:-bottom-6 md:-left-10">
              <span className="relative grid h-11 w-11 shrink-0 overflow-hidden rounded-full bg-secondary">
                <Image
                  src={heroQuote.photo ?? '/images/about/sarah.png'}
                  alt={heroQuote.name}
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </span>
              <div className="min-w-0">
                <p className="text-xs leading-snug text-foreground">
                  &ldquo;Felt identical to the real thing.&rdquo;
                </p>
                <p className="mt-0.5 truncate font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                  {heroQuote.name} · {heroQuote.exam}
                </p>
              </div>
            </div>

            {/* scattered decorative dots */}
            <svg
              aria-hidden
              className="absolute -right-8 -top-6 h-16 w-16 text-accent/40"
              viewBox="0 0 64 64"
              fill="currentColor"
            >
              {Array.from({ length: 5 }).map((_, row) =>
                Array.from({ length: 5 }).map((__, col) => (
                  <circle key={`${row}-${col}`} cx={4 + col * 14} cy={4 + row * 14} r="1.5" />
                )),
              )}
            </svg>
          </div>
        </div>

        {/* TRUST RIBBON — flush under hero */}
        <div className="relative border-y border-border bg-bg-tint/70 backdrop-blur">
          <div className="container flex flex-col gap-5 py-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <Image
                src="/images/about/trustpilot.jpg"
                alt="Trustpilot"
                width={36}
                height={36}
                className="rounded-md"
              />
              <div className="leading-tight">
                <p className="font-display text-base tracking-tight">
                  <strong>4.9 / 5</strong>{' '}
                  <span className="text-ink-soft">— Excellent</span>
                </p>
                <p className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
                  3,284 verified student reviews
                </p>
              </div>
            </div>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-4">
              {TRUST_PROPS.map((p) => (
                <li
                  key={p}
                  className="font-mono text-[0.7rem] uppercase tracking-widest text-ink-soft"
                >
                  · {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          1.5 PRESS — logo wall (PLACEHOLDER wordmarks)
          ════════════════════════════════════════════════════════════════ */}
      <section className="relative border-b border-border">
        <div className="container space-y-6 py-12 md:py-16">
          <header className="space-y-2 text-center">
            <span className="eyebrow">As seen in</span>
            <p className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
              Covered by the publications that cover nursing
            </p>
          </header>
          <ul className="grid grid-cols-2 items-center gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
            {PRESS_LOGOS.map((logo) => (
              <li
                key={logo.name}
                className={`text-center text-ink-soft transition-colors hover:text-foreground ${logo.className}`}
              >
                {logo.name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          2. ORIGIN STORY — three editorial spreads, alternating sides
          ════════════════════════════════════════════════════════════════ */}
      <section className="section">
        <div className="container space-y-16">
          <header className="mx-auto max-w-3xl space-y-3 text-center">
            <span className="eyebrow">The origin</span>
            <h2 className="display-h2">
              The night the new NCLEX dropped,{' '}
              <span className="display-accent">we started over.</span>
            </h2>
            <Scribble className="mx-auto mt-4 h-3 w-40 text-accent/50" />
          </header>

          <ol className="space-y-20 md:space-y-24">
            {STORY_ACTS.map((act, i) => {
              const flip = i % 2 === 1;
              return (
                <li
                  key={`${act.year}-${i}`}
                  className={`grid items-center gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-12 ${
                    flip ? 'md:[&>*:first-child]:order-2' : ''
                  }`}
                >
                  {/* HUGE serif year — ghosted */}
                  <div className={`relative ${flip ? 'md:text-right' : ''}`}>
                    <p
                      className="font-serif font-semibold leading-none tracking-tighter tabular-nums"
                      style={{
                        fontSize: 'clamp(4.5rem, 18vw, 14rem)',
                        background:
                          'linear-gradient(160deg, color-mix(in oklch, var(--accent) 80%, white) 0%, color-mix(in oklch, var(--accent) 30%, transparent) 70%)',
                        WebkitBackgroundClip: 'text',
                        backgroundClip: 'text',
                        color: 'transparent',
                      }}
                    >
                      {act.year}
                    </p>
                    <p className="font-mono text-[0.75rem] uppercase tracking-widest text-accent">
                      {act.month}
                    </p>
                    <p className="mt-2 font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
                      Act {String(i + 1).padStart(2, '0')} / 03
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h3 className="display-h2 text-3xl md:text-4xl">{act.title}</h3>
                    <p className="text-base leading-relaxed text-ink-soft md:text-lg">
                      {act.body}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          2.5 PROGRAMS — editorial directory of every family + leaf product.
          Row-based layout, NOT the 3-col card grid pattern used elsewhere.
          Each family is a horizontal row: header column on the left, the
          family's products as inline cards on the right.
          ════════════════════════════════════════════════════════════════ */}
      <section className="section section-tint">
        <div className="container space-y-10">
          <header className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <div className="space-y-3">
              <span className="eyebrow">The catalog</span>
              <h2 className="display-h2">
                Six families.{' '}
                <span className="display-accent">Every nursing exam.</span>
              </h2>
              <p className="text-base leading-relaxed text-ink-soft md:text-md">
                Ten programs across six families — pre-licensure, in-program, licensure,
                specialty boards, specialty certs, and institutional partnerships. Every one
                ships with the same Triple Pass Guarantee.
              </p>
            </div>
            <Button asChild size="lg" variant="ghost">
              <Link href="/courses">
                See every course
                <ArrowRight size={16} />
              </Link>
            </Button>
          </header>

          {/* directory */}
          <ol className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
            {PROGRAM_FAMILIES.map((family, i) => {
              const productCount = family.products.length;
              const productGridClass =
                productCount === 1
                  ? 'grid-cols-1'
                  : productCount === 2
                    ? 'grid-cols-1 sm:grid-cols-2'
                    : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';
              return (
                <li
                  key={family.id}
                  className="relative grid gap-5 border-b border-border p-5 last:border-b-0 sm:p-6 md:grid-cols-[minmax(0,280px)_1fr] md:gap-10 md:p-8 lg:grid-cols-[minmax(0,320px)_1fr]"
                >
                  {/* LEFT — family header */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
                        {String(i + 1).padStart(2, '0')} / 06
                      </span>
                      <span className="h-px flex-1 bg-border" />
                    </div>

                    {family.photo ? (
                      <div
                        className="relative h-20 w-20 overflow-hidden rounded-2xl border border-border md:h-24 md:w-24"
                        style={{
                          background:
                            'radial-gradient(70% 80% at 70% 30%, color-mix(in oklch, var(--accent) 22%, transparent), transparent 70%), var(--bg-deep)',
                        }}
                      >
                        <Image
                          src={family.photo}
                          alt={family.name}
                          fill
                          sizes="(min-width: 768px) 96px, 80px"
                          className="object-contain"
                        />
                      </div>
                    ) : (
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent/15 text-accent md:h-14 md:w-14">
                        <family.icon size={22} aria-hidden />
                      </span>
                    )}

                    <div className="space-y-2">
                      <span className="font-mono text-[0.7rem] uppercase tracking-widest text-accent">
                        {family.eyebrow}
                      </span>
                      <h3 className="font-display text-2xl tracking-tight md:text-3xl">
                        {family.name}
                      </h3>
                      <p className="text-sm leading-relaxed text-ink-soft">{family.body}</p>
                    </div>

                    <Link
                      href={family.hubHref}
                      className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-widest text-accent transition-colors hover:text-foreground"
                    >
                      Explore family
                      <ArrowUpRight size={13} />
                    </Link>
                  </div>

                  {/* RIGHT — leaf products as inline cards */}
                  <ul className={`grid gap-3 ${productGridClass}`}>
                    {family.products.map((product) => (
                      <li key={product.href}>
                        <Link
                          href={product.href}
                          className="group relative flex h-full flex-col gap-2 overflow-hidden rounded-2xl border border-border bg-bg-tint/40 p-5 transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:bg-card hover:shadow-md"
                        >
                          {/* colored left edge */}
                          <span
                            aria-hidden
                            className="absolute inset-y-0 left-0 w-1 bg-accent/30 transition-colors group-hover:bg-accent"
                          />
                          <div className="flex items-start justify-between gap-3">
                            <span className="font-display text-lg tracking-tight">
                              {product.name}
                            </span>
                            <ArrowUpRight
                              size={16}
                              className="shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                              aria-hidden
                            />
                          </div>
                          <span className="font-mono text-[0.7rem] uppercase tracking-widest text-success">
                            {product.stat}
                          </span>
                          <p className="text-sm leading-relaxed text-ink-soft">
                            {product.blurb}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>

          {/* Tally footer — total leaf count */}
          <p className="text-center font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
            {PROGRAM_FAMILIES.reduce((sum, f) => sum + f.products.length, 0)} programs across{' '}
            {PROGRAM_FAMILIES.length} families · Same Triple Pass Guarantee on every one
          </p>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          3. FOUNDER LETTER — portrait + drop cap stationery
          ════════════════════════════════════════════════════════════════ */}
      <section className="section">
        <div className="container max-w-6xl">
          <div className="grid items-stretch gap-8 md:grid-cols-[280px_1fr] md:gap-12">
            {/* portrait stack */}
            <div className="relative mx-auto w-full max-w-[280px]">
              <div className="relative aspect-[4/5] -rotate-3 overflow-hidden rounded-2xl border-[6px] border-card bg-card shadow-2xl">
                <Image
                  src={FOUNDER_SIGNATURE.portrait}
                  alt="Testavia founding team"
                  fill
                  sizes="(min-width: 768px) 280px, 80vw"
                  className="object-cover"
                />
              </div>
              {/* polaroid caption strip */}
              <div className="absolute -bottom-3 left-1/2 w-[80%] -translate-x-1/2 -rotate-3 rounded-md border border-border bg-card px-3 py-2 text-center font-mono text-[0.65rem] uppercase tracking-widest text-ink-soft shadow-lg">
                The founding team · 2023
              </div>
              {/* rotated stamp */}
              <div className="absolute -right-3 -top-3 grid h-16 w-16 rotate-12 place-items-center rounded-full border-2 border-warning/70 bg-card font-mono text-[0.5rem] uppercase tracking-widest text-warning shadow-lg md:-right-6 md:-top-6 md:h-20 md:w-20 md:text-[0.55rem]">
                <span className="leading-tight text-center">
                  Signed
                  <br />in ink
                </span>
              </div>
            </div>

            {/* letter */}
            <article className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-sm md:p-12">
              <Image
                src="/images/about/open_quote.png"
                alt=""
                width={64}
                height={64}
                aria-hidden
                className="absolute right-6 top-6 opacity-20"
              />
              <header className="space-y-3">
                <span className="eyebrow">A letter from the founders</span>
                <h2 className="display-h2 text-2xl md:text-3xl">
                  We didn&apos;t set out to build a company.{' '}
                  <span className="display-accent">We set out to fix a test-prep crisis.</span>
                </h2>
              </header>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-soft md:text-md">
                <p>
                  <span className="float-left mr-3 mt-1 font-serif text-6xl font-semibold leading-[0.85] tracking-tighter text-accent md:text-7xl">
                    E
                  </span>
                  very one of us on this team has been the nurse standing in a quiet room the
                  night before an exam, scrolling a question bank, wondering if any of it would
                  actually look like what we&apos;d see in the morning. For too many of us, the
                  answer was no.
                </p>
                <p>
                  Testavia is the platform we wish we&apos;d had. Written by nurses for nurses,
                  kept current by people who still pick up shifts, and held to one number — the
                  percentage of our students who pass on the first attempt. If we ever stop
                  deserving your trust, the refund policy is on the homepage. We mean it.
                </p>
                <p>Thank you for letting us be part of your test day. See you on the other side.</p>
              </div>

              <footer className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-border pt-6">
                <div>
                  <p
                    className="font-serif text-3xl italic tracking-tight text-accent"
                    style={{ fontFeatureSettings: '"ss01"' }}
                  >
                    {FOUNDER_SIGNATURE.names}
                  </p>
                  <p className="mt-1 font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
                    {FOUNDER_SIGNATURE.credentials}
                  </p>
                </div>
                <p className="font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                  Brooklyn, NY · April 14, 2023
                </p>
              </footer>
            </article>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          3.5 VIDEO EXPLAINER — placeholder poster, real embed TBD
          PLACEHOLDER: swap the static poster + button for a real <video>
          or <iframe> tag once the 3-minute methodology film is delivered.
          The click is a no-op until then; structure is ready for an embed.
          ════════════════════════════════════════════════════════════════ */}
      <section className="section section-tint">
        <div className="container max-w-5xl space-y-10">
          <header className="mx-auto max-w-3xl space-y-3 text-center">
            <span className="eyebrow">Watch · 2 min 47 sec</span>
            <h2 className="display-h2">
              Inside the pipeline,{' '}
              <span className="display-accent">in three minutes.</span>
            </h2>
            <p className="lead mx-auto text-center">
              The fastest way to understand how a question goes from a nurse&apos;s clinical
              memory to your screen. No marketing fluff — just the actual workflow.
            </p>
          </header>

          {/* Poster — placeholder. Replace with <iframe> or <video> when the
              real asset lands. Keep the shadow-glow + accent border treatment
              so the card retains its visual weight after the swap. */}
          <button
            type="button"
            aria-label="Play the 3-minute methodology explainer"
            className="group relative isolate block w-full overflow-hidden rounded-3xl border border-accent/40 bg-card shadow-glow"
          >
            <div className="relative aspect-video w-full">
              <Image
                src="/images/about/hero-general.png"
                alt=""
                fill
                sizes="(min-width: 1024px) 1000px, 90vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* darkening scrim for play-button contrast */}
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(60% 70% at 50% 50%, color-mix(in oklch, var(--background) 30%, transparent), color-mix(in oklch, var(--background) 75%, transparent))',
                }}
              />
              {/* play button */}
              <span className="absolute inset-0 grid place-items-center">
                <span className="relative grid h-24 w-24 place-items-center rounded-full bg-accent text-accent-foreground shadow-2xl transition-transform duration-300 group-hover:scale-110 md:h-28 md:w-28">
                  <span
                    aria-hidden
                    className="absolute inset-0 animate-ping rounded-full bg-accent/40"
                  />
                  <PlayCircle size={56} strokeWidth={1.5} aria-hidden />
                </span>
              </span>
              {/* duration chip */}
              <span className="absolute bottom-5 right-5 rounded-md bg-background/80 px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-foreground backdrop-blur">
                2:47
              </span>
              {/* chapters strip */}
              <span className="absolute bottom-5 left-5 font-mono text-[0.7rem] uppercase tracking-widest text-foreground/90">
                Ch. 1 · Drafting · Review · NGN edit · Field test
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          4. METHODOLOGY — horizontal pipeline + NCLEX item callout
          ════════════════════════════════════════════════════════════════ */}
      <section id="methodology" className="section">
        <div className="container space-y-14">
          <header className="mx-auto max-w-3xl space-y-3 text-center">
            <span className="eyebrow">Methodology · The pipeline</span>
            <h2 className="display-h2">
              How a Testavia question{' '}
              <span className="display-accent">goes from blank page to your screen.</span>
            </h2>
            <p className="lead mx-auto text-center">
              Most prep companies will not tell you who wrote their items. Here&apos;s ours,
              end to end.
            </p>
          </header>

          <div className="relative">
            {/* dashed connector line (desktop) */}
            <svg
              aria-hidden
              className="absolute left-0 right-0 top-[2.75rem] z-0 hidden h-3 w-full lg:block"
              viewBox="0 0 1000 12"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M40 6 H 960"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="6 6"
                className="text-accent/50"
              />
            </svg>

            <ol className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {QUESTION_PIPELINE.map((step) => (
                <li
                  key={step.step}
                  className="relative flex flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-sm transition-transform hover:-translate-y-1 md:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent text-accent-foreground shadow-md">
                      <step.icon size={22} aria-hidden />
                    </span>
                    <span className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
                      Step {step.step}
                    </span>
                  </div>
                  <h3 className="font-display text-lg tracking-tight">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-soft">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>

        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          5. PRINCIPLES — 2×2 with serif number watermark
          ════════════════════════════════════════════════════════════════ */}
      <section className="section section-tint">
        <div className="container space-y-12">
          <header className="mx-auto max-w-3xl space-y-3 text-center">
            <span className="eyebrow">How we work</span>
            <h2 className="display-h2">
              Four principles{' '}
              <span className="display-accent">that decide every product call.</span>
            </h2>
          </header>

          <ul className="grid gap-5 md:grid-cols-2">
            {PRINCIPLES.map((p, i) => (
              <li
                key={p.title}
                className="relative isolate overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-sm md:p-9"
              >
                {/* huge ghosted serif number watermark */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-4 -top-12 font-serif font-semibold leading-none tracking-tighter text-foreground/5 md:-right-6 md:-top-16"
                  style={{ fontSize: 'clamp(8rem, 12vw, 14rem)' }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>

                <div className="relative space-y-4">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent/15 text-accent">
                    <p.icon size={22} aria-hidden />
                  </span>
                  <h3 className="font-display text-xl tracking-tight md:text-2xl">{p.title}</h3>
                  <p className="text-base leading-relaxed text-ink-soft">{p.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          6. TEAM — polaroid avatars, slight rotation, real photography
          ════════════════════════════════════════════════════════════════ */}
      <section className="section">
        <div className="container space-y-12">
          <header className="mx-auto max-w-3xl space-y-3 text-center">
            <span className="eyebrow">The content team</span>
            <h2 className="display-h2">
              18 nurses, <span className="display-accent">all currently licensed.</span>
            </h2>
            <p className="lead mx-auto text-center">
              We&apos;re small on purpose. Every contributor below still practices, precepts,
              or teaches in the specialty they edit for.
            </p>
          </header>

          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM_ROLES.map((member, i) => {
              const rotation = ['md:-rotate-2', 'md:rotate-1', 'md:-rotate-1', 'md:rotate-2', 'md:-rotate-2', 'md:rotate-1'][i % 6];
              return (
                <li
                  key={`${member.role}-${i}`}
                  className={`group relative ${rotation} transition-transform duration-300 hover:rotate-0 hover:-translate-y-1`}
                >
                  <div className="rounded-2xl border-[6px] border-card bg-card p-3 shadow-xl">
                    <div className="relative aspect-square overflow-hidden rounded-md bg-secondary">
                      <Image
                        src={member.photo}
                        alt={member.role}
                        fill
                        sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="px-2 pb-1 pt-4 text-center">
                      <p className="font-display text-base tracking-tight">{member.role}</p>
                      <p className="mt-1 font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
                        {member.creds}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          7. RECEIPTS — big serif numbers, magazine-style
          ════════════════════════════════════════════════════════════════ */}
      <section className="section section-deep">
        <div className="container space-y-10">
          <header className="mx-auto max-w-3xl space-y-3 text-center">
            <span className="eyebrow">The numbers, plain</span>
            <h2 className="display-h2">
              We don&apos;t round up.{' '}
              <span className="display-accent">These are the receipts.</span>
            </h2>
          </header>

          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {RECEIPTS.map((r) => (
              <li
                key={r.label}
                className="relative isolate overflow-hidden rounded-3xl border border-border bg-card p-6 md:p-7"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-4 -top-4 h-24 w-24 rounded-full bg-accent/10 blur-2xl"
                />
                <p
                  className="font-serif font-semibold leading-none tracking-tighter tabular-nums text-accent"
                  style={{ fontSize: 'clamp(3rem, 7vw, 5rem)' }}
                >
                  {r.value}
                </p>
                <p className="mt-3 font-mono text-[0.7rem] uppercase tracking-widest text-foreground">
                  {r.label}
                </p>
                <p className="mt-1 text-xs leading-snug text-ink-soft">{r.note}</p>
              </li>
            ))}
          </ul>

          <p className="text-center font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
            Pass rates self-reported by students within 30 days of exam date · 2024–25 cohort,
            n = 12,847 verified score reports
          </p>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          7.5 WHY CHOOSE — reused from the home page (landing module)
          One source of truth for the competitor matrix; if the home page
          updates the comparison, this page updates automatically.
          ════════════════════════════════════════════════════════════════ */}
      <WhyChoose />

      {/* ════════════════════════════════════════════════════════════════
          8. GUARANTEE — circular seal-style block
          ════════════════════════════════════════════════════════════════ */}
      <section className="section">
        <div className="container max-w-5xl">
          <div className="relative isolate overflow-hidden rounded-3xl border border-accent/40 bg-card p-8 shadow-glow md:p-12">
            <span
              aria-hidden
              className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent/20 blur-3xl"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-primary/15 blur-3xl"
            />

            <div className="relative grid items-center gap-10 md:grid-cols-[auto_1fr]">
              {/* seal / stamp */}
              <div className="relative mx-auto h-44 w-44 md:h-52 md:w-52">
                <svg
                  aria-hidden
                  viewBox="0 0 200 200"
                  className="absolute inset-0 h-full w-full animate-[spin_22s_linear_infinite] text-accent"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                >
                  <circle cx="100" cy="100" r="96" strokeDasharray="3 5" />
                </svg>
                <svg
                  aria-hidden
                  viewBox="0 0 200 200"
                  className="absolute inset-0 h-full w-full text-accent"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <circle cx="100" cy="100" r="82" />
                  <defs>
                    <path id="seal-text" d="M 100,100 m -68,0 a 68,68 0 1,1 136,0 a 68,68 0 1,1 -136,0" />
                  </defs>
                  <text
                    fill="currentColor"
                    fontFamily="var(--font-mono)"
                    fontSize="10"
                    letterSpacing="3"
                    textLength="380"
                  >
                    <textPath href="#seal-text">
                      TESTAVIA · TRIPLE PASS · GUARANTEED REFUND ·
                    </textPath>
                  </text>
                </svg>
                <div className="absolute inset-0 grid place-items-center">
                  <div className="grid h-20 w-20 place-items-center rounded-full bg-accent text-accent-foreground shadow-lg md:h-24 md:w-24">
                    <ShieldCheck size={36} aria-hidden />
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <header className="space-y-3">
                  <span className="eyebrow">The Triple Pass Guarantee</span>
                  <h2 className="display-h2 text-2xl md:text-3xl">
                    Pass first.{' '}
                    <span className="display-accent">Or every dollar back.</span>
                  </h2>
                </header>
                <ul className="space-y-3">
                  {GUARANTEE_BULLETS.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span
                        aria-hidden
                        className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span className="text-base leading-relaxed text-foreground">{bullet}</span>
                    </li>
                  ))}
                </ul>
                <p className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
                  Full terms on every course page · No retention call · Refund in 5 business days
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          9. TESTIMONIALS — big avatars + decorative quote glyph
          ════════════════════════════════════════════════════════════════ */}
      <section className="section section-tint">
        <div className="container space-y-12">
          <header className="mx-auto max-w-3xl space-y-3 text-center">
            <span className="eyebrow">In their words</span>
            <h2 className="display-h2">
              The reason they picked us{' '}
              <span className="display-accent">was never the price.</span>
            </h2>
          </header>

          <ul className="grid gap-6 md:grid-cols-3">
            {testimonialCut.map((t, i) => {
              const rotation = ['md:-rotate-1', 'md:rotate-1', 'md:-rotate-1'][i % 3];
              return (
                <li
                  key={t.id}
                  className={`group relative flex flex-col gap-5 rounded-3xl border border-border bg-card p-7 shadow-xl ${rotation} transition-transform duration-300 hover:rotate-0 hover:-translate-y-1`}
                >
                  <Image
                    src="/images/about/open_quote.png"
                    alt=""
                    width={48}
                    height={48}
                    aria-hidden
                    className="absolute -left-3 -top-3 opacity-70"
                  />
                  <span className="ml-auto inline-flex w-fit items-center gap-1.5 rounded-full bg-success/15 px-2.5 py-1 font-mono text-[0.7rem] uppercase tracking-widest text-success">
                    {t.score}
                  </span>
                  <blockquote className="font-display text-lg leading-snug tracking-tight text-foreground md:text-xl">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <div className="mt-auto flex items-center gap-3 border-t border-border pt-4">
                    <span className="relative grid h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-card bg-secondary shadow-md">
                      <Image
                        src={t.photo ?? '/images/about/sarah.png'}
                        alt={t.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-display text-base tracking-tight">{t.name}</p>
                      <p className="truncate text-xs text-ink-soft">{t.role}</p>
                      <p className="truncate font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                        {t.exam}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          10. FAQ — accordion with marginalia
          ════════════════════════════════════════════════════════════════ */}
      <section className="section">
        <div className="container grid gap-10 md:grid-cols-[1fr_2fr]">
          <aside className="space-y-3 md:sticky md:top-24 md:self-start">
            <span className="eyebrow">Frequently asked</span>
            <h2 className="display-h2 text-3xl md:text-4xl">
              Honest answers{' '}
              <span className="display-accent">to the harder questions.</span>
            </h2>
            <p className="text-base leading-relaxed text-ink-soft">
              If yours isn&apos;t here, email{' '}
              <Link
                href="mailto:hello@testavia.com"
                className="text-accent underline-offset-4 hover:underline"
              >
                hello@testavia.com
              </Link>{' '}
              — a nurse on our team answers within one business day.
            </p>
            <Scribble className="h-3 w-40 text-accent/50" />
          </aside>

          <Accordion
            defaultValue={[FAQ_ITEMS[0].id]}
            className="rounded-3xl border border-border bg-card px-6 shadow-sm md:px-10"
          >
            {FAQ_ITEMS.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          11. FINAL CTA — atmospheric, multi-path
          ════════════════════════════════════════════════════════════════ */}
      <section className="section section-deep">
        <div className="container max-w-5xl">
          <div className="relative isolate overflow-hidden rounded-3xl border border-accent/40 bg-card shadow-glow">
            {/* background photo behind glass */}
            <Image
              src="/images/about/hero-general.png"
              alt=""
              fill
              aria-hidden
              sizes="(min-width: 1024px) 1000px, 100vw"
              className="absolute inset-0 -z-10 object-cover opacity-30"
            />
            <div
              aria-hidden
              className="absolute inset-0 -z-10"
              style={{
                background:
                  'linear-gradient(120deg, color-mix(in oklch, var(--card) 92%, transparent), color-mix(in oklch, var(--background) 85%, transparent))',
              }}
            />
            <span
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/25 blur-3xl"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-primary/20 blur-3xl"
            />

            <div className="relative space-y-6 p-8 text-center md:p-16">
              <span className="eyebrow mx-auto">Three ways in</span>
              <h2 className="display-h1 mx-auto max-w-3xl text-4xl md:text-6xl">
                Our job is to get you{' '}
                <span className="display-accent">to test day, calm.</span>
              </h2>
              <p className="lead mx-auto text-center">
                Try the free practice exam. If it doesn&apos;t feel like the real test, tell us
                and we&apos;ll fix it. That&apos;s the deal.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <SignupTrigger size="lg" variant="accent">
                  Start the free exam
                  <ArrowRight size={16} />
                </SignupTrigger>
                <Button asChild size="lg" variant="ghost">
                  <Link href="/pricing">See pricing</Link>
                </Button>
                <Button asChild size="lg" variant="ghost">
                  <Link href="/courses">Browse courses</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
