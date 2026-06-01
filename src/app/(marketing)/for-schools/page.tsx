import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  type LucideIcon,
  Mail,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { Button } from '@/modules/core/components/ui/button';
import { fetchForSchoolsPage } from '@/modules/pages/lib/api-client';
import type { SchoolIcon, SchoolTrustTone } from '@/modules/pages/types';

const PATH = '/for-schools';

/** Icon keys (CMS-editable) → lucide components (layout stays in code). */
const SCHOOL_ICONS: Record<SchoolIcon, LucideIcon> = {
  chart: BarChart3,
  clipboard: ClipboardCheck,
  graduation: GraduationCap,
  calendar: CalendarClock,
  shield: ShieldCheck,
  users: Users,
  check: CheckCircle2,
};

/** Trust-strip tone → text-color utility class. */
const TRUST_TONE_CLASS: Record<SchoolTrustTone, string> = {
  success: 'text-success',
  accent: 'text-accent',
  warning: 'text-warning',
};

export async function generateMetadata(): Promise<Metadata> {
  const page = await fetchForSchoolsPage();
  return buildMetadata({ title: page.meta.title, description: page.meta.description, path: PATH });
}

export default async function ForSchoolsPage() {
  const page = await fetchForSchoolsPage();
  const { hero, valueProps, process, trust, contact } = page;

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
                {hero.primaryLabel}
                <ArrowRight size={16} />
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <a href={hero.secondaryHref}>{hero.secondaryLabel}</a>
            </Button>
          </div>

          <ul className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
            {hero.stats.slice(0, 4).map((s) => (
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
            <span className="eyebrow">{valueProps.eyebrow}</span>
            <h2 className="display-h2 mx-auto max-w-3xl">
              {valueProps.headline}{' '}
              <span className="display-accent">{valueProps.headlineAccent}</span>
            </h2>
          </header>
          <ul className="grid gap-4 md:grid-cols-2 md:gap-5">
            {valueProps.items.map((v) => {
              const Icon = SCHOOL_ICONS[v.icon];
              return (
                <li
                  key={v.title}
                  className="relative flex flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-sm md:p-7"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent/15 text-accent">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-xl tracking-tight">{v.title}</h3>
                  <p className="text-base leading-relaxed text-ink-soft">{v.body}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* PROCESS */}
      <section id="pilot" className="section">
        <div className="container max-w-5xl space-y-12">
          <header className="space-y-3 text-center">
            <span className="eyebrow">{process.eyebrow}</span>
            <h2 className="display-h2 mx-auto max-w-3xl">
              {process.headline}{' '}
              <span className="display-accent">{process.headlineAccent}</span>
            </h2>
            <p className="lead mx-auto text-center">{process.lead}</p>
          </header>
          <ol className="grid gap-4 md:grid-cols-3 md:gap-5">
            {process.steps.map((p) => (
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
            {trust.items.map((t) => {
              const Icon = SCHOOL_ICONS[t.icon];
              return (
                <li key={t.title} className="flex items-start gap-3 rounded-2xl border border-border bg-card/60 p-4">
                  <Icon size={18} className={`mt-0.5 shrink-0 ${TRUST_TONE_CLASS[t.tone]}`} aria-hidden="true" />
                  <div>
                    <p className="font-display text-base tracking-tight">{t.title}</p>
                    <p className="text-sm text-ink-soft">{t.body}</p>
                  </div>
                </li>
              );
            })}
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
              <span className="eyebrow">{contact.eyebrow}</span>
              <h2 className="display-h2 text-2xl md:text-3xl">
                {contact.headline}{' '}
                <span className="display-accent">{contact.headlineAccent}</span>
              </h2>
              <p className="mx-auto max-w-xl text-base text-ink-soft md:text-md">{contact.body}</p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Button asChild size="lg" variant="primary">
                  <a href={contact.emailHref}>
                    <Mail size={16} aria-hidden="true" />
                    {contact.emailLabel}
                  </a>
                </Button>
                <Button asChild size="lg" variant="ghost">
                  <Link href={contact.secondaryHref}>{contact.secondaryLabel}</Link>
                </Button>
              </div>
              <p className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
                {contact.footnote}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
