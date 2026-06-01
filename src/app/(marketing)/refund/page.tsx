import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  CircleDollarSign,
  Clock,
  type LucideIcon,
  Mail,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { Button } from '@/modules/core/components/ui/button';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import { fetchRefundPage } from '@/modules/pages/lib/api-client';
import type { RefundStepIcon } from '@/modules/pages/types';

const PATH = '/refund';

/** Step icon keys (CMS-editable) → lucide components (layout stays in code). */
const STEP_ICONS: Record<RefundStepIcon, LucideIcon> = {
  mail: Mail,
  calendar: CalendarClock,
  dollar: CircleDollarSign,
  shield: ShieldCheck,
  check: CheckCircle2,
  clock: Clock,
};

export async function generateMetadata(): Promise<Metadata> {
  const page = await fetchRefundPage();
  return buildMetadata({ title: page.meta.title, description: page.meta.description, path: PATH });
}

export default async function RefundPage() {
  const page = await fetchRefundPage();
  const { hero, how, fineprint, guarantee, final } = page;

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
          <span className="eyebrow">{hero.eyebrow}</span>
          <h1 className="display-h1 mt-6">
            {hero.h1}{' '}
            <span className="display-accent">{hero.h1Accent}</span>
          </h1>
          <p className="lead mx-auto mt-6 text-center">{hero.lead}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" variant="primary">
              <a href={hero.primaryHref}>
                <Mail size={16} aria-hidden="true" />
                {hero.primaryLabel}
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <a href={hero.secondaryHref}>{hero.secondaryLabel}</a>
            </Button>
          </div>

          <p className="mt-6 inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-widest text-success">
            <ShieldCheck size={14} aria-hidden="true" />
            {hero.trustLine}
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="section section-tint">
        <div className="container max-w-5xl space-y-12">
          <header className="space-y-3 text-center">
            <span className="eyebrow">{how.eyebrow}</span>
            <h2 className="display-h2 mx-auto max-w-3xl">
              {how.headline}{' '}
              <span className="display-accent">{how.headlineAccent}</span>
            </h2>
          </header>
          <ol className="grid gap-4 md:grid-cols-3 md:gap-5">
            {how.steps.map((s, idx) => {
              const Icon = STEP_ICONS[s.icon];
              return (
                <li
                  key={s.title}
                  className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-6 shadow-sm md:p-7"
                >
                  <header className="flex items-center justify-between gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent/15 text-accent">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
                      Step {`0${idx + 1}`.slice(-2)}
                    </span>
                  </header>
                  <h3 className="font-display text-xl tracking-tight">{s.title}</h3>
                  <p className="text-base leading-relaxed text-ink-soft">{s.body}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* COVERED / NOT COVERED */}
      <section className="section">
        <div className="container max-w-5xl space-y-10">
          <header className="space-y-3 text-center">
            <span className="eyebrow">{fineprint.eyebrow}</span>
            <h2 className="display-h2 mx-auto max-w-3xl">
              {fineprint.headline}{' '}
              <span className="display-accent">{fineprint.headlineAccent}</span>
            </h2>
            <p className="lead mx-auto text-center">{fineprint.lead}</p>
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
                {fineprint.covered.map((item) => (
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
                {fineprint.notCovered.map((item) => (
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
          <span className="eyebrow">{guarantee.eyebrow}</span>
          <h2 className="display-h2">
            {guarantee.headline}{' '}
            <span className="display-accent">{guarantee.headlineAccent}</span>
          </h2>
          <p className="text-base leading-relaxed text-ink-soft md:text-md">{guarantee.body}</p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button asChild size="md" variant="ghost">
              <Link href={guarantee.cta1Href}>{guarantee.cta1Label}</Link>
            </Button>
            <Button asChild size="md" variant="ghost">
              <Link href={guarantee.cta2Href}>{guarantee.cta2Label}</Link>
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
                {final.headline}{' '}
                <span className="display-accent">{final.headlineAccent}</span>
              </h2>
              <p className="mx-auto max-w-xl text-base text-ink-soft md:text-md">{final.body}</p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <SignupTrigger size="lg" variant="primary">
                  {final.signupLabel}
                  <ArrowRight size={16} />
                </SignupTrigger>
                <Button asChild size="lg" variant="ghost">
                  <a href={final.emailHref}>
                    <Mail size={16} aria-hidden="true" />
                    {final.emailLabel}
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
