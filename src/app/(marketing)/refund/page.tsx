import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  CircleDollarSign,
  Mail,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { Button } from '@/modules/core/components/ui/button';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';

export const metadata: Metadata = buildMetadata({
  title: 'Refund policy — 30-day money-back, no questions',
  description:
    'Every Testavia plan ships with a 30-day money-back guarantee. No forms, no retention calls, no "are you sure" screens. Email hello@testavia.com and we issue the refund.',
  path: '/refund',
});

const STEPS = [
  {
    icon: Mail,
    title: 'Email us once',
    body:
      "Send a one-line message to refunds@testavia.com from the email on your account. No subject template required. No reason required. \"I'd like a refund\" is enough.",
  },
  {
    icon: CalendarClock,
    title: 'We respond same business day',
    body:
      "A real human on the support team confirms the refund within one business day, usually within four hours. No bot. No drip campaign. No discount counter-offers.",
  },
  {
    icon: CircleDollarSign,
    title: 'Refund hits your card in 3–5 days',
    body:
      'Stripe processes the refund to the original payment method. Bank settlement typically takes 3–5 business days. We email you when the refund is sent and again when Stripe confirms it cleared.',
  },
] as const;

const COVERED = [
  '30-day refund window from the date of purchase',
  'Any single-course plan (TEAS, HESI, NCLEX-RN/PN, NP boards, CCRN)',
  'Any plan duration (30, 60, 90, or 180-day)',
  'Sure PASS guarantee plans — same window, separate from the pass guarantee itself',
  'Bundle purchases and Nursing School bundles',
] as const;

const NOT_COVERED = [
  "Time outside the 30-day window — file before day 30, no exceptions to the date",
  'Plans purchased via institutional / school bulk licensing (those follow the school contract)',
  'Third-party purchases (Amazon, third-party resellers — we don\'t fulfill those)',
  'Plans gifted to you by another account (the original payer requests the refund)',
] as const;

export default function RefundPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(70% 60% at 0% 0%, color-mix(in oklch, var(--accent-soft) 70%, transparent), transparent), radial-gradient(50% 70% at 100% 30%, color-mix(in oklch, var(--bg-deep) 75%, transparent), transparent)',
          }}
        />
        <div className="container max-w-4xl py-16 text-center md:py-24">
          <span className="eyebrow">Refund policy · No questions asked</span>
          <h1 className="display-h1 mt-6">
            30 days to change your mind.{' '}
            <span className="display-accent">Every dollar back.</span>
          </h1>
          <p className="lead mx-auto mt-6 text-center">
            We&apos;d rather refund a non-fit than keep someone unhappy. The full mechanics
            are below — written in plain English, no &ldquo;subject to applicable terms&rdquo;
            footnotes.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" variant="accent">
              <a href="mailto:refunds@testavia.com">
                <Mail size={16} aria-hidden="true" />
                Request a refund
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <a href="#how-it-works">How it works</a>
            </Button>
          </div>

          <p className="mt-6 inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-widest text-success">
            <ShieldCheck size={14} aria-hidden="true" />
            120,000+ refunds processed · zero retention pressure
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="section section-tint">
        <div className="container max-w-5xl space-y-12">
          <header className="space-y-3 text-center">
            <span className="eyebrow">How it works · 3 steps</span>
            <h2 className="display-h2 mx-auto max-w-3xl">
              Three steps,{' '}
              <span className="display-accent">no friction at any of them.</span>
            </h2>
          </header>
          <ol className="grid gap-4 md:grid-cols-3 md:gap-5">
            {STEPS.map((s, idx) => (
              <li
                key={s.title}
                className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-6 shadow-sm md:p-7"
              >
                <header className="flex items-center justify-between gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent/15 text-accent">
                    <s.icon size={20} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
                    Step {`0${idx + 1}`.slice(-2)}
                  </span>
                </header>
                <h3 className="font-display text-xl tracking-tight">{s.title}</h3>
                <p className="text-base leading-relaxed text-ink-soft">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* COVERED / NOT COVERED */}
      <section className="section">
        <div className="container max-w-5xl space-y-10">
          <header className="space-y-3 text-center">
            <span className="eyebrow">The fine print, plainly</span>
            <h2 className="display-h2 mx-auto max-w-3xl">
              What&apos;s covered,{' '}
              <span className="display-accent">what isn&apos;t.</span>
            </h2>
            <p className="lead mx-auto text-center">
              We try to be the prep platform that doesn&apos;t weaponize the fine print.
              These two lists are the entire policy — no link to a 12-page legal page.
            </p>
          </header>

          <div className="grid gap-4 md:grid-cols-2 md:gap-5">
            <div className="rounded-3xl border border-success/30 bg-success/5 p-6 shadow-sm md:p-7">
              <header className="mb-5 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-success/15 text-success">
                  <CheckCircle2 size={18} aria-hidden="true" />
                </span>
                <h3 className="font-display text-xl tracking-tight">Refundable</h3>
              </header>
              <ul className="space-y-3 text-sm leading-relaxed text-foreground">
                {COVERED.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      size={14}
                      strokeWidth={2.5}
                      className="mt-0.5 shrink-0 text-success"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-border bg-card p-6 shadow-sm md:p-7">
              <header className="mb-5 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-destructive/15 text-destructive">
                  <XCircle size={18} aria-hidden="true" />
                </span>
                <h3 className="font-display text-xl tracking-tight">Not refundable</h3>
              </header>
              <ul className="space-y-3 text-sm leading-relaxed text-ink-soft">
                {NOT_COVERED.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <XCircle
                      size={14}
                      strokeWidth={2.5}
                      className="mt-0.5 shrink-0 text-destructive/80"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* PASS GUARANTEE NOTE */}
      <section className="section section-deep">
        <div className="container max-w-3xl space-y-6 text-center">
          <span className="eyebrow">Separate from the Pass Guarantee</span>
          <h2 className="display-h2">
            The refund and the Pass Guarantee{' '}
            <span className="display-accent">are two different promises.</span>
          </h2>
          <p className="text-base leading-relaxed text-ink-soft md:text-md">
            The 30-day refund is for any reason — you don&apos;t need to have failed an exam,
            you don&apos;t need to have finished the course. The Pass Guarantee (on Sure PASS
            and Intense PREP plans) is a separate, longer-window refund that applies if you
            sit the exam and don&apos;t pass. Conditions for the Pass Guarantee live on each
            qualifying course page.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button asChild size="md" variant="ghost">
              <Link href="/nclex-rn#pricing">See Pass Guarantee terms</Link>
            </Button>
            <Button asChild size="md" variant="ghost">
              <Link href="/pricing">See all plans</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section">
        <div className="container max-w-3xl">
          <div className="relative isolate overflow-hidden rounded-3xl border border-accent/40 bg-card p-8 shadow-glow md:p-12">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
            />
            <div className="relative space-y-5 text-center">
              <h2 className="display-h2 text-2xl md:text-3xl">
                Still on the fence?{' '}
                <span className="display-accent">Try the free practice exam first.</span>
              </h2>
              <p className="mx-auto max-w-xl text-base text-ink-soft md:text-md">
                Pull a sample of the question bank, see the rationales, see the CAT engine.
                If it&apos;s not for you, you never paid in the first place.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <SignupTrigger size="lg" variant="accent">
                  Start free practice test
                  <ArrowRight size={16} />
                </SignupTrigger>
                <Button asChild size="lg" variant="ghost">
                  <a href="mailto:refunds@testavia.com">
                    <Mail size={16} aria-hidden="true" />
                    refunds@testavia.com
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
