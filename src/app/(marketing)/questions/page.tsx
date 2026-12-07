import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Brain,
  Check,
  CircleHelp,
  GraduationCap,
  LineChart,
  ListChecks,
  PlayCircle,
  Star,
  Users,
} from 'lucide-react';
import { Button } from '@/modules/core/components/ui/button';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import { routes } from '@/modules/core/lib/routes';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { fetchLiveCatalog } from '@/modules/catalog/lib/api-client';
import { joinNames, liveExamNames, questionBankSize } from '@/modules/catalog/lib/format';

/**
 * `/questions` — the destination for every retired legacy `/questions/*` answer
 * URL (308-redirected in next.config). Those pages caught nursing students at
 * peak study intent — mid-practice, hunting a specific question — so instead of
 * a 404 we land them on a single high-intent page that markets the practice
 * question banks and funnels them into the free diagnostic (the signup CTA).
 *
 * Deliberately a static server component: no per-visitor logic, no echoing of
 * the old slug (those strings are ugly and off-brand). One clean, rankable page.
 */

function bankFeatures(bankSize: string | null): ReadonlyArray<{
  icon: typeof Brain;
  title: string;
  body: string;
}> {
  return [
    {
      icon: ListChecks,
      title: bankSize ? 'Exam-real questions' : 'A deep bank of exam-real questions',
      body: `${bankSize ? `${bankSize} questions` : 'Questions'} for every exam we run, each written and verified by US-licensed RNs — not scraped, not recycled.`,
    },
    {
      icon: PlayCircle,
      title: 'A video rationale on every question',
      body: 'Miss one and an RN walks you through the why — the reasoning that actually moves your score, not just the correct letter.',
    },
    {
      icon: CircleHelp,
      title: 'Next-Gen (NGN) item types',
      body: 'Bow-tie, matrix, drag-and-drop and case studies built to the current NCLEX blueprint, so exam day feels like practice.',
    },
    {
      icon: Brain,
      title: 'Adaptive CAT engine',
      body: 'Our simulator mirrors the real computerized-adaptive algorithm, escalating difficulty exactly like the board exam.',
    },
    {
      icon: LineChart,
      title: 'A readiness score you can trust',
      body: 'A pass-probability model trained on 412,000+ attempts shows a confidence band — not just a number — and your weak topics.',
    },
    {
      icon: GraduationCap,
      title: 'Built for how you actually study',
      body: 'Timed mode, tutor mode, topic drills and a mobile app with offline access, so a spare 10 minutes still counts.',
    },
  ];
}

/**
 * A single showcased question — OUR vetted content, shown to demonstrate the
 * rationale-first format. Clinically correct on purpose (heparin is supra-
 * therapeutic at 92s; the antidote is protamine, not vitamin K).
 */
const SAMPLE = {
  stem: 'A nurse is caring for a client receiving a continuous heparin infusion whose aPTT is 92 seconds. Which action should the nurse take first?',
  options: [
    { text: 'Continue the infusion at the current rate', correct: false },
    { text: 'Stop the infusion and notify the provider', correct: true },
    { text: 'Recheck the aPTT in 4 hours', correct: false },
    { text: 'Administer vitamin K', correct: false },
  ],
  rationale:
    'An aPTT of 92 seconds is well above the therapeutic range (≈46–70s), so bleeding risk is high — the priority is to stop the infusion and notify the provider. The heparin antidote is protamine sulfate; vitamin K reverses warfarin.',
} as const;

const EXAM_LINKS: ReadonlyArray<{ label: string; meta: string; href: string }> = [
  { label: 'NCLEX-RN®', meta: 'NGN · CAT', href: routes.nclexRn },
  { label: 'NCLEX-PN®', meta: 'Practical', href: routes.nclexPn },
  { label: 'TEAS 7', meta: 'Admissions', href: routes.teas7 },
  { label: 'HESI A2', meta: 'Admissions', href: routes.hesiA2 },
  { label: 'Nursing school', meta: 'ATI · Exit', href: routes.nursingSchool },
];

const TRUST: ReadonlyArray<{ icon: typeof Star; text: string }> = [
  { icon: Star, text: '94% first-try pass rate' },
  { icon: Users, text: '120,000+ nursing students' },
  { icon: Check, text: '30-day money-back guarantee' },
];

export async function generateMetadata(): Promise<Metadata> {
  const catalog = await fetchLiveCatalog();
  const exams = joinNames(liveExamNames(catalog));
  const bankSize = questionBankSize(catalog);
  return buildMetadata({
    title: `Free Nursing Practice Questions — ${exams ?? 'Nursing Exam'} Question Bank`,
    description: `Practice with ${bankSize ?? 'thousands of'} RN-written nursing questions, each with a video rationale${exams ? `, for ${exams}` : ''}. Start free — no credit card.`,
    path: '/questions',
  });
}

export default async function QuestionsLandingPage() {
  const bankFeaturesList = bankFeatures(questionBankSize(await fetchLiveCatalog()));
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(80% 60% at 0% 0%, color-mix(in oklch, var(--accent-soft) 70%, transparent), transparent), radial-gradient(60% 70% at 100% 30%, color-mix(in oklch, var(--bg-deep) 75%, transparent), transparent)',
          }}
        />
        <div className="container grid gap-12 pb-16 pt-14 md:grid-cols-[1.05fr_0.95fr] md:items-center md:pt-20 lg:gap-16 lg:pb-24 lg:pt-24">
          <div className="animate-in-up space-y-7">
            <span className="eyebrow">Practice question banks</span>
            <h1 className="display-h1 max-w-[16ch]">
              Stop hunting single answers.{' '}
              <span className="display-accent">Master the questions.</span>
            </h1>
            <p className="lead">
              One-off answer pages get you a grade. Thousands of exam-real questions —
              each with a video rationale from a licensed RN — get you a license. Practice
              the exact question types you&apos;ll see on the NCLEX, TEAS, HESI and ATI.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <SignupTrigger size="lg" variant="primary">
                Start free — no credit card
                <ArrowRight size={18} />
              </SignupTrigger>
              <Button asChild size="lg" variant="ghost">
                <Link href={routes.pricing}>See plans &amp; pricing</Link>
              </Button>
            </div>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-ink-soft">
              {TRUST.map(({ icon: Icon, text }) => (
                <li key={text} className="inline-flex items-center gap-1.5">
                  <Icon size={15} className="text-accent" />
                  {text}
                </li>
              ))}
            </ul>
          </div>

          {/* Sample question showcase */}
          <div className="animate-in-up [animation-delay:120ms]">
            <div className="relative rounded-2xl border border-border bg-card/80 p-6 shadow-glow backdrop-blur-sm sm:p-7">
              <div className="mb-4 flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
                <span className="relative inline-flex h-1.5 w-1.5">
                  <span className="absolute inset-0 animate-ping rounded-full bg-accent/60" />
                  <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                Sample · NGN style
              </div>
              <p className="text-pretty font-display text-lg leading-snug">{SAMPLE.stem}</p>
              <ul className="mt-4 space-y-2">
                {SAMPLE.options.map((option) => (
                  <li
                    key={option.text}
                    className={
                      option.correct
                        ? 'flex items-center gap-2.5 rounded-xl border border-accent/45 bg-accent/10 px-3.5 py-2.5 text-sm'
                        : 'flex items-center gap-2.5 rounded-xl border border-border px-3.5 py-2.5 text-sm text-ink-soft'
                    }
                  >
                    <span
                      className={
                        option.correct
                          ? 'inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground'
                          : 'inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-border'
                      }
                    >
                      {option.correct ? <Check size={13} /> : null}
                    </span>
                    {option.text}
                  </li>
                ))}
              </ul>
              <div className="mt-4 rounded-xl border border-border bg-background/40 p-4">
                <div className="mb-1.5 flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-accent">
                  <PlayCircle size={14} />
                  Rationale
                </div>
                <p className="text-sm text-ink-soft">{SAMPLE.rationale}</p>
              </div>
              <p className="mt-4 text-center text-xs text-muted-foreground">
                Every question in the bank looks like this.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What's in the bank */}
      <section className="section section-tint">
        <div className="container">
          <div className="max-w-2xl">
            <span className="eyebrow">What you get</span>
            <h2 className="display-h2 mt-5">
              A question bank that <span className="display-accent">teaches</span>, not just tests.
            </h2>
            <p className="lead mt-4">
              The retired answer pages gave you one line and moved on. This is the opposite:
              structured practice engineered to close the gap between &ldquo;I studied&rdquo;
              and &ldquo;I passed.&rdquo;
            </p>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {bankFeaturesList.map(({ icon: Icon, title, body }) => (
              <li
                key={title}
                className="rounded-2xl border border-border bg-card/60 p-6 transition-colors hover:border-accent/40"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Icon size={20} />
                </span>
                <h3 className="mt-4 font-display text-lg leading-tight">{title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Exam router */}
      <section className="section">
        <div className="container">
          <div className="max-w-2xl">
            <span className="eyebrow">Pick your exam</span>
            <h2 className="display-h2 mt-5">Which test are you studying for?</h2>
            <p className="lead mt-4">
              Jump straight to the bank built for your exam, or start the free diagnostic and
              we&apos;ll point you at your weak spots.
            </p>
          </div>
          <ul className="mt-8 flex flex-wrap gap-3">
            {EXAM_LINKS.map((exam) => (
              <li key={exam.href}>
                <Link
                  href={exam.href}
                  className="group inline-flex items-center gap-3 rounded-full border border-border bg-card/70 py-2.5 pl-5 pr-4 transition-all hover:-translate-y-0.5 hover:border-accent/45 hover:shadow-glow"
                >
                  <span className="font-display text-base">{exam.label}</span>
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground">
                    {exam.meta}
                  </span>
                  <ArrowRight
                    size={15}
                    className="text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section section-deep">
        <div className="container max-w-3xl text-center">
          <span className="eyebrow">Free · 60 seconds · no card</span>
          <h2 className="display-h2 mt-5">
            See where you stand <span className="display-accent">before</span> the real exam.
          </h2>
          <p className="lead mx-auto mt-4 text-center">
            Take the free diagnostic and get a personalized readiness score plus a preview of the
            question bank. Join 120,000+ students — rated 4.8★ across 12,400+ reviews.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <SignupTrigger size="lg" variant="primary">
              Start my free diagnostic
              <ArrowRight size={18} />
            </SignupTrigger>
            <Button asChild size="lg" variant="ghost">
              <Link href={routes.pricing}>Compare plans</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
