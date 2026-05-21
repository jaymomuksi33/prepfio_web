import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Heart, Microscope, ShieldCheck, Stethoscope, Trophy } from 'lucide-react';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import { Button } from '@/modules/core/components/ui/button';

export const metadata: Metadata = buildMetadata({
  title: 'About Testavia',
  description:
    'Testavia is built by practicing US RNs and NPs for the next generation of nurses preparing for the NCLEX, TEAS, HESI, NP boards, and CCRN. 94% first-try pass, 120k+ students.',
  path: '/about',
});

const PRINCIPLES = [
  {
    icon: Trophy,
    title: 'Pass rate is the only metric.',
    body:
      'Not enrollments. Not minutes-in-app. Not testimonials. The single number we tune against is what percentage of our students pass on their first attempt. Everything else follows.',
  },
  {
    icon: Stethoscope,
    title: 'Written by people who took the exam.',
    body:
      'Every question is authored or audited by a practicing US RN, NP, or specialty-board-certified clinician. We don’t license question banks from third parties.',
  },
  {
    icon: Microscope,
    title: 'Rebuilt for the new NGN.',
    body:
      'When NCSBN released the Next Generation NCLEX in 2023, we rewrote the question bank from scratch. Most prep providers retrofitted ten-year-old content. We didn’t.',
  },
  {
    icon: ShieldCheck,
    title: 'The guarantee is the product.',
    body:
      'Pass-first or full refund on qualifying plans. We don’t hide behind “contact support” — the eligibility conditions are written in plain English on every course page.',
  },
] as const;

const FOUNDING_FACTS = [
  { value: '2023', label: 'Year founded — launched alongside the NGN rollout.' },
  { value: '120k+', label: 'Students who have passed their nursing exam with Testavia.' },
  { value: '94%', label: 'First-try pass rate across the catalog, 2024–25 cohort.' },
  { value: '18', label: 'Practicing RNs/NPs on the content team, all currently licensed.' },
] as const;

export default function AboutPage() {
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
          <span className="eyebrow">About · Built in 2023</span>
          <h1 className="display-h1 mt-6">
            Built by nurses{' '}
            <span className="display-accent">who passed the exam you&apos;re about to take.</span>
          </h1>
          <p className="lead mx-auto mt-6 text-center">
            Testavia exists because the night before the NCLEX, our founders couldn&apos;t find a single
            prep platform that felt like it was written by someone who&apos;d actually sat the test.
            So we built one.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <SignupTrigger size="lg" variant="accent">
              Try a free practice exam
              <ArrowRight size={16} />
            </SignupTrigger>
            <Button asChild size="lg" variant="ghost">
              <Link href="/pricing">See pricing</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* THE STORY */}
      <section className="section section-tint">
        <div className="container max-w-3xl space-y-6">
          <header className="space-y-3 text-center">
            <span className="eyebrow">The story</span>
            <h2 className="display-h2">
              The night the new NCLEX dropped,{' '}
              <span className="display-accent">we started over.</span>
            </h2>
          </header>
          <div className="space-y-5 text-base leading-relaxed text-ink-soft md:text-md">
            <p>
              In April 2023 the NCSBN replaced the NCLEX with the Next Generation NCLEX — a new
              test format with case-based items, bowtie matrices, drag-and-drop sequences, and an
              entirely new way of scoring clinical judgment. Most prep providers responded with a
              patch: a new chapter bolted onto their existing question bank.
            </p>
            <p>
              That wasn&apos;t enough. Students kept showing up to test day having drilled on the
              wrong item types. So we did the unreasonable thing — we rebuilt the question bank
              from scratch, with practicing RNs writing clinical-judgment items the way the new
              exam actually asks them.
            </p>
            <p>
              Three years later, Testavia is the prep platform behind 120,000+ first-try passes
              across NCLEX-RN, NCLEX-PN, TEAS, HESI, NP boards, and CCRN. We&apos;re still small,
              still independent, and still measure ourselves by the one number that matters.
            </p>
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="section">
        <div className="container space-y-12">
          <header className="space-y-3 text-center">
            <span className="eyebrow">How we work</span>
            <h2 className="display-h2 mx-auto max-w-3xl">
              Four principles{' '}
              <span className="display-accent">that decide every product call.</span>
            </h2>
          </header>
          <ul className="grid gap-4 md:grid-cols-2 md:gap-5">
            {PRINCIPLES.map((p) => (
              <li
                key={p.title}
                className="relative isolate flex flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-sm md:p-7"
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

      {/* FOUNDING FACTS */}
      <section className="section section-deep">
        <div className="container max-w-5xl space-y-10">
          <header className="space-y-3 text-center">
            <span className="eyebrow">The numbers, plain</span>
            <h2 className="display-h2 mx-auto max-w-3xl">
              We don&apos;t round up.{' '}
              <span className="display-accent">These are the receipts.</span>
            </h2>
          </header>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {FOUNDING_FACTS.map((f) => (
              <li
                key={f.label}
                className="space-y-2 rounded-3xl border border-border bg-card p-5 text-center md:p-6"
              >
                <p className="font-display text-4xl leading-none tracking-tight tabular-nums text-accent md:text-5xl">
                  {f.value}
                </p>
                <p className="text-sm leading-snug text-ink-soft">{f.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* MISSION + CTA */}
      <section className="section">
        <div className="container max-w-4xl">
          <div className="relative isolate overflow-hidden rounded-3xl border border-accent/40 bg-card p-8 shadow-glow md:p-12">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
            />
            <div className="relative grid gap-6 md:grid-cols-[auto_1fr] md:items-center md:gap-10">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-accent/15 text-accent">
                <Heart size={24} aria-hidden="true" />
              </span>
              <div className="space-y-5">
                <h2 className="display-h2 text-2xl md:text-3xl">
                  Our job is to get you{' '}
                  <span className="display-accent">to test day, calm.</span>
                </h2>
                <p className="text-base leading-relaxed text-ink-soft md:text-md">
                  Try a free practice exam. If it doesn&apos;t feel like the real test — if the item
                  types feel different, if the rationales feel thin, if anything feels off —
                  you tell us, and we&apos;ll fix it. That&apos;s the relationship.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <SignupTrigger size="lg" variant="accent">
                    Start the free exam
                    <ArrowRight size={16} />
                  </SignupTrigger>
                  <Button asChild size="lg" variant="ghost">
                    <Link href="/pricing">See pricing</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
