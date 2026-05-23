import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  Mail,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { Button } from '@/modules/core/components/ui/button';

export const metadata: Metadata = buildMetadata({
  title: 'Testavia for nursing schools',
  description:
    'Cohort licensing for nursing programs — faculty dashboard, NGN-aligned assessments, exit-exam analytics, and curriculum integration. Starts at 10 seats.',
  path: '/for-schools',
});

const VALUE_PROPS = [
  {
    icon: BarChart3,
    title: 'Cohort performance, in one dashboard.',
    body:
      'Real-time view of every student in the cohort — which content domains they’re weakest on, who’s at risk for failing the NGN, and which students haven’t logged in this week.',
  },
  {
    icon: ClipboardCheck,
    title: 'NGN-aligned, on every test plan.',
    body:
      'Question bank rewritten against the April 2026 NCSBN test plan. Includes bowtie, matrix, drag-and-drop, and trend item types — the formats your students will actually see on test day.',
  },
  {
    icon: GraduationCap,
    title: 'Curriculum alignment with your syllabus.',
    body:
      'Map our content to your course catalog so a Fundamentals exam pulls from your Fundamentals question pool. Built for ADN, BSN, and accelerated programs.',
  },
  {
    icon: CalendarClock,
    title: 'Predictive readiness scoring.',
    body:
      'A per-student pass-likelihood score updated after every assessment. Faculty get a 30-day advance warning on students trending toward a first-attempt fail.',
  },
] as const;

const STATS = [
  { value: '94%', label: 'student first-try NCLEX pass rate at partner schools, 2024–25' },
  { value: '180+', label: 'nursing programs across 41 US states currently using Testavia' },
  { value: '25%+', label: 'volume discount on bulk seats — starts at 10 students' },
  { value: '<48h', label: 'from contract to faculty dashboard go-live' },
] as const;

const PROCESS = [
  {
    step: '01',
    title: '15-minute discovery call',
    body: 'We learn your program size, exam mix (NCLEX-RN, NCLEX-PN, NP boards), and current pain points. No deck.',
  },
  {
    step: '02',
    title: 'Pilot with one cohort',
    body: 'Free 30-day pilot for a single cohort. Faculty get the dashboard, students get full Testavia access.',
  },
  {
    step: '03',
    title: 'Program-wide rollout',
    body: 'Annual licensing across the program. We handle LMS SSO (Canvas, Blackboard, Moodle), training, and onboarding.',
  },
] as const;

export default function ForSchoolsPage() {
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
          <span className="eyebrow">For schools · Cohort licensing</span>
          <h1 className="display-h1 mt-6">
            Built for deans, instructors,{' '}
            <span className="display-accent">and program directors.</span>
          </h1>
          <p className="lead mx-auto mt-6 text-center">
            Cohort licensing, NGN-aligned assessments, a faculty dashboard that flags at-risk
            students 30 days before test day, and LMS SSO. Used by 180+ nursing programs across
            41 states.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" variant="primary">
              <a href="#contact">
                Talk to our schools team
                <ArrowRight size={16} />
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <a href="#pilot">Request a 30-day pilot</a>
            </Button>
          </div>

          <ul className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
            {STATS.slice(0, 4).map((s) => (
              <li
                key={s.label}
                className="rounded-2xl border border-border bg-card/60 px-4 py-3 text-center backdrop-blur-sm"
              >
                <p className="font-display text-xl leading-none tracking-tight text-accent md:text-2xl">
                  {s.value}
                </p>
                <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                  {s.label.split(',')[0]}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* VALUE PROPS */}
      <section className="section section-tint">
        <div className="container space-y-12">
          <header className="space-y-3 text-center">
            <span className="eyebrow">What you get</span>
            <h2 className="display-h2 mx-auto max-w-3xl">
              Built for the way nursing schools{' '}
              <span className="display-accent">actually run.</span>
            </h2>
          </header>
          <ul className="grid gap-4 md:grid-cols-2 md:gap-5">
            {VALUE_PROPS.map((v) => (
              <li
                key={v.title}
                className="relative flex flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-sm md:p-7"
              >
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent/15 text-accent">
                  <v.icon size={20} aria-hidden="true" />
                </span>
                <h3 className="font-display text-xl tracking-tight">{v.title}</h3>
                <p className="text-base leading-relaxed text-ink-soft">{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PROCESS */}
      <section id="pilot" className="section">
        <div className="container max-w-5xl space-y-12">
          <header className="space-y-3 text-center">
            <span className="eyebrow">Getting started · 3 weeks</span>
            <h2 className="display-h2 mx-auto max-w-3xl">
              Pilot before you commit.{' '}
              <span className="display-accent">Free for the first cohort.</span>
            </h2>
            <p className="lead mx-auto text-center">
              We don&apos;t run an enterprise procurement gauntlet. Discovery, pilot, then a
              flat annual license — usually start-to-finish in three weeks.
            </p>
          </header>
          <ol className="grid gap-4 md:grid-cols-3 md:gap-5">
            {PROCESS.map((p) => (
              <li
                key={p.step}
                className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-6 shadow-sm md:p-7"
              >
                <span className="font-mono text-[0.72rem] uppercase tracking-widest text-accent">
                  Step {p.step}
                </span>
                <h3 className="font-display text-xl tracking-tight">{p.title}</h3>
                <p className="text-base leading-relaxed text-ink-soft">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="section section-deep">
        <div className="container max-w-5xl">
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <li className="flex items-start gap-3 rounded-2xl border border-border bg-card/60 p-4">
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-success" aria-hidden="true" />
              <div>
                <p className="font-display text-base tracking-tight">FERPA-compliant</p>
                <p className="text-sm text-ink-soft">
                  Student PII never leaves the dashboard. SOC 2 Type II in progress.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3 rounded-2xl border border-border bg-card/60 p-4">
              <Users size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="font-display text-base tracking-tight">LMS SSO included</p>
                <p className="text-sm text-ink-soft">Canvas, Blackboard, Moodle — set up in &lt; 1 day.</p>
              </div>
            </li>
            <li className="flex items-start gap-3 rounded-2xl border border-border bg-card/60 p-4">
              <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-warning" aria-hidden="true" />
              <div>
                <p className="font-display text-base tracking-tight">No per-seat min above 10</p>
                <p className="text-sm text-ink-soft">
                  Pay only for the students you enroll. No &ldquo;minimum spend&rdquo; floor.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <div className="container max-w-3xl">
          <div className="relative isolate overflow-hidden rounded-3xl border border-accent/40 bg-card p-8 shadow-glow md:p-12">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl"
            />
            <div className="relative space-y-6 text-center">
              <span className="eyebrow">Talk to us</span>
              <h2 className="display-h2 text-2xl md:text-3xl">
                Schools team responds in{' '}
                <span className="display-accent">under 4 hours, weekdays.</span>
              </h2>
              <p className="mx-auto max-w-xl text-base text-ink-soft md:text-md">
                Email a real human on our schools team — no chatbot, no lead form, no &ldquo;watch
                this 12-minute demo video first.&rdquo; Tell us about your program and we&apos;ll
                send pricing.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Button asChild size="lg" variant="primary">
                  <a href="mailto:schools@testavia.com">
                    <Mail size={16} aria-hidden="true" />
                    schools@testavia.com
                  </a>
                </Button>
                <Button asChild size="lg" variant="ghost">
                  <Link href="/pricing">See student-side pricing</Link>
                </Button>
              </div>
              <p className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
                FERPA · SOC 2 in progress · LMS SSO · 30-day pilot
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
