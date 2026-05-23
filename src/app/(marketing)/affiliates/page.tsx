import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CircleDollarSign,
  Headphones,
  Mail,
  TrendingUp,
  Users,
  Wand2,
} from 'lucide-react';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { Button } from '@/modules/core/components/ui/button';

export const metadata: Metadata = buildMetadata({
  title: 'Affiliates — partner with Testavia',
  description:
    'Nursing-prep creators, tutors, and student communities — earn 25% recurring on every student you refer. Real dashboard, real payouts, no monthly minimums.',
  path: '/affiliates',
});

const WHO_IT_IS_FOR = [
  {
    icon: BookOpen,
    title: 'Nurse educators + tutors',
    body:
      'You teach NCLEX prep, TEAS, HESI, or NP boards 1:1 or in cohorts. You need a question bank that your students can actually access between sessions.',
  },
  {
    icon: Headphones,
    title: 'Nursing content creators',
    body:
      "You run a YouTube channel, TikTok, Instagram, or podcast about nursing school. Your audience asks you what prep you'd recommend — and now there's an honest answer.",
  },
  {
    icon: Users,
    title: 'Student communities + Discords',
    body:
      "You moderate a Discord, subreddit, or study group. Your members pool resources and could use a single platform recommendation that doesn't feel like an ad.",
  },
] as const;

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Apply with your audience',
    body: 'Tell us where your audience lives (channel link, Discord size, tutoring roster). We review and approve in 1–3 business days.',
  },
  {
    step: '02',
    title: 'Get your link + creator kit',
    body: 'You get a tracked link, banner assets, sample landing copy, and access to a real-time dashboard. Discount codes for your audience are optional.',
  },
  {
    step: '03',
    title: 'Earn 25% recurring per student',
    body: "25% of every plan they purchase — and on every renewal, for as long as they keep their account. No cap. Paid monthly via Stripe, no minimum.",
  },
] as const;

const WHAT_YOU_GET = [
  {
    icon: CircleDollarSign,
    label: '25% recurring',
    body: 'Per student plan, every renewal, no cap.',
  },
  {
    icon: TrendingUp,
    label: 'Real dashboard',
    body: 'Per-link conversion, per-student earnings, refund-aware.',
  },
  {
    icon: Wand2,
    label: 'Creator kit',
    body: 'Banners, sample copy, headshots — sized for IG/YT/TikTok.',
  },
  {
    icon: Mail,
    label: 'Direct line',
    body: 'A real partnerships contact, not a ticket queue.',
  },
] as const;

export default function AffiliatesPage() {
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
          <span className="eyebrow">Affiliates · 25% recurring</span>
          <h1 className="display-h1 mt-6">
            Recommend a prep platform{' '}
            <span className="display-accent">you&apos;d actually use.</span>
          </h1>
          <p className="lead mx-auto mt-6 text-center">
            For nurse educators, content creators, and student community moderators who
            want a partner program that pays fairly, ships real dashboards, and respects
            their audience.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" variant="primary">
              <a href="mailto:partnerships@testavia.com?subject=Affiliate%20application">
                Apply to the program
                <ArrowRight size={16} />
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <a href="#how-it-works">How it works</a>
            </Button>
          </div>

          <ul className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
            {WHAT_YOU_GET.map((g) => (
              <li
                key={g.label}
                className="flex flex-col items-center gap-1.5 rounded-2xl border border-border bg-card/60 px-3 py-4 text-center backdrop-blur-sm"
              >
                <span className="grid h-9 w-9 place-items-center rounded-full bg-accent/15 text-accent">
                  <g.icon size={16} aria-hidden="true" />
                </span>
                <p className="font-display text-sm tracking-tight">{g.label}</p>
                <p className="text-[0.7rem] leading-snug text-ink-soft">{g.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* WHO IT'S FOR */}
      <section className="section section-tint">
        <div className="container space-y-12">
          <header className="space-y-3 text-center">
            <span className="eyebrow">Built for</span>
            <h2 className="display-h2 mx-auto max-w-3xl">
              Three kinds of partners.{' '}
              <span className="display-accent">One honest pitch.</span>
            </h2>
          </header>
          <ul className="grid gap-4 md:grid-cols-3 md:gap-5">
            {WHO_IT_IS_FOR.map((p) => (
              <li
                key={p.title}
                className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-sm md:p-7"
              >
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent/15 text-accent">
                  <p.icon size={20} aria-hidden="true" />
                </span>
                <h3 className="font-display text-xl tracking-tight">{p.title}</h3>
                <p className="text-base leading-relaxed text-ink-soft">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="section">
        <div className="container max-w-5xl space-y-12">
          <header className="space-y-3 text-center">
            <span className="eyebrow">How it works · 3 steps</span>
            <h2 className="display-h2 mx-auto max-w-3xl">
              Apply once. Earn{' '}
              <span className="display-accent">for the lifetime of the student.</span>
            </h2>
          </header>
          <ol className="grid gap-4 md:grid-cols-3 md:gap-5">
            {HOW_IT_WORKS.map((h) => (
              <li
                key={h.step}
                className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-6 shadow-sm md:p-7"
              >
                <span className="font-mono text-[0.72rem] uppercase tracking-widest text-accent">
                  Step {h.step}
                </span>
                <h3 className="font-display text-xl tracking-tight">{h.title}</h3>
                <p className="text-base leading-relaxed text-ink-soft">{h.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAIR PRINT */}
      <section className="section section-deep">
        <div className="container max-w-3xl">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-sm md:p-8">
            <header className="mb-5 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-success/15 text-success">
                <CheckCircle2 size={18} aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl tracking-tight">
                What we won&apos;t do
              </h3>
            </header>
            <ul className="space-y-2.5 text-sm leading-relaxed text-ink-soft">
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  size={14}
                  strokeWidth={2.5}
                  className="mt-0.5 shrink-0 text-success"
                  aria-hidden="true"
                />
                <span>
                  <strong className="text-foreground">No 30-day cookie window.</strong>{' '}
                  Your referral is attributed for the lifetime of the student account.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  size={14}
                  strokeWidth={2.5}
                  className="mt-0.5 shrink-0 text-success"
                  aria-hidden="true"
                />
                <span>
                  <strong className="text-foreground">No minimum payout.</strong> If
                  Stripe lets us send you $4, we send you $4.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  size={14}
                  strokeWidth={2.5}
                  className="mt-0.5 shrink-0 text-success"
                  aria-hidden="true"
                />
                <span>
                  <strong className="text-foreground">No exclusivity required.</strong>{' '}
                  Recommend whoever you want. Honest beats locked-in.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  size={14}
                  strokeWidth={2.5}
                  className="mt-0.5 shrink-0 text-success"
                  aria-hidden="true"
                />
                <span>
                  <strong className="text-foreground">No surprise clawbacks.</strong>{' '}
                  Refunds (within the 30-day window) reverse the commission once. After
                  that, your earnings stay yours.
                </span>
              </li>
            </ul>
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
                Ready to apply?{' '}
                <span className="display-accent">Real human, 1–3 day turnaround.</span>
              </h2>
              <p className="mx-auto max-w-xl text-base text-ink-soft md:text-md">
                Email partnerships@testavia.com with a link to your audience (channel,
                Discord, tutoring page) and a one-liner on why this partnership fits.
                We&apos;ll get back fast.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Button asChild size="lg" variant="primary">
                  <a href="mailto:partnerships@testavia.com?subject=Affiliate%20application">
                    <Mail size={16} aria-hidden="true" />
                    partnerships@testavia.com
                  </a>
                </Button>
                <Button asChild size="lg" variant="ghost">
                  <Link href="/pricing">See what you&apos;d be recommending</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
