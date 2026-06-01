import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CircleDollarSign,
  Headphones,
  type LucideIcon,
  Mail,
  TrendingUp,
  Users,
  Wand2,
} from 'lucide-react';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { Button } from '@/modules/core/components/ui/button';
import { fetchAffiliatesPage } from '@/modules/pages/lib/api-client';
import type { AffiliateIcon } from '@/modules/pages/types';

const PATH = '/affiliates';

/** Icon keys (CMS-editable) → lucide components (layout stays in code). */
const AFFILIATE_ICONS: Record<AffiliateIcon, LucideIcon> = {
  dollar: CircleDollarSign,
  trend: TrendingUp,
  wand: Wand2,
  mail: Mail,
  book: BookOpen,
  headphones: Headphones,
  users: Users,
};

export async function generateMetadata(): Promise<Metadata> {
  const page = await fetchAffiliatesPage();
  return buildMetadata({ title: page.meta.title, description: page.meta.description, path: PATH });
}

export default async function AffiliatesPage() {
  const page = await fetchAffiliatesPage();
  const { hero, whoFor, how, fairPrint, final } = page;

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
            {hero.perks.map((g) => {
              const Icon = AFFILIATE_ICONS[g.icon];
              return (
                <li
                  key={g.label}
                  className="flex flex-col items-center gap-1.5 rounded-2xl border border-border bg-card/60 px-3 py-4 text-center backdrop-blur-sm"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-accent/15 text-accent">
                    <Icon size={16} aria-hidden="true" />
                  </span>
                  <p className="font-display text-sm tracking-tight">{g.label}</p>
                  <p className="text-[0.7rem] leading-snug text-ink-soft">{g.body}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* WHO IT'S FOR */}
      <section className="section section-tint">
        <div className="container space-y-12">
          <header className="space-y-3 text-center">
            <span className="eyebrow">{whoFor.eyebrow}</span>
            <h2 className="display-h2 mx-auto max-w-3xl">
              {whoFor.headline}{' '}
              <span className="display-accent">{whoFor.headlineAccent}</span>
            </h2>
          </header>
          <ul className="grid gap-4 md:grid-cols-3 md:gap-5">
            {whoFor.personas.map((p) => {
              const Icon = AFFILIATE_ICONS[p.icon];
              return (
                <li
                  key={p.title}
                  className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-sm md:p-7"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent/15 text-accent">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-xl tracking-tight">{p.title}</h3>
                  <p className="text-base leading-relaxed text-ink-soft">{p.body}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="section">
        <div className="container max-w-5xl space-y-12">
          <header className="space-y-3 text-center">
            <span className="eyebrow">{how.eyebrow}</span>
            <h2 className="display-h2 mx-auto max-w-3xl">
              {how.headline}{' '}
              <span className="display-accent">{how.headlineAccent}</span>
            </h2>
          </header>
          <ol className="grid gap-4 md:grid-cols-3 md:gap-5">
            {how.steps.map((h) => (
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
              <h3 className="font-display text-xl tracking-tight">{fairPrint.heading}</h3>
            </header>
            <ul className="space-y-2.5 text-sm leading-relaxed text-ink-soft">
              {fairPrint.items.map((item) => (
                <li key={item.bold} className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={14}
                    strokeWidth={2.5}
                    className="mt-0.5 shrink-0 text-success"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-foreground">{item.bold}</strong> {item.body}
                  </span>
                </li>
              ))}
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
                {final.headline}{' '}
                <span className="display-accent">{final.headlineAccent}</span>
              </h2>
              <p className="mx-auto max-w-xl text-base text-ink-soft md:text-md">{final.body}</p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Button asChild size="lg" variant="primary">
                  <a href={final.emailHref}>
                    <Mail size={16} aria-hidden="true" />
                    {final.emailLabel}
                  </a>
                </Button>
                <Button asChild size="lg" variant="ghost">
                  <Link href={final.secondaryHref}>{final.secondaryLabel}</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
