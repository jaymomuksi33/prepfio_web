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
  type LucideIcon,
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
import { Avatar, AvatarFallback } from '@/modules/core/components/ui/avatar';
import { Button } from '@/modules/core/components/ui/button';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import { WhyChoose } from '@/modules/landing/components/sections/why-choose';
import { fetchAllTestimonials } from '@/modules/testimonials/lib/api-client';
import { getInitials } from '@/modules/testimonials/lib/initials';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { fetchAboutPage } from '@/modules/pages/lib/api-client';
import type { AboutIcon, AboutMicroTone, PressLogoStyle } from '@/modules/pages/types';

const PATH = '/about';

/** Icon keys (CMS-editable) → lucide components (layout stays in code). */
const ABOUT_ICONS: Record<AboutIcon, LucideIcon> = {
  graduation: GraduationCap,
  clipboard: ClipboardCheck,
  trophy: Trophy,
  microscope: Microscope,
  heartpulse: HeartPulse,
  stethoscope: Stethoscope,
  pen: PenLine,
  flask: FlaskConical,
  shield: ShieldCheck,
};

/** Micro-credibility dot tone → bg-color utility class. */
const MICRO_TONE_CLASS: Record<AboutMicroTone, string> = {
  success: 'bg-success',
  accent: 'bg-accent',
  warning: 'bg-warning',
};

/**
 * Press-logo type treatments. The wordmark text is CMS-editable; the
 * deliberately-distinct type styling per variant lives here so the row reads
 * as a logo wall, not a list. Replace with SVG wordmarks once partnerships
 * are confirmed.
 */
const PRESS_STYLE_CLASS: Record<PressLogoStyle, string> = {
  'serif-italic': 'font-serif italic text-xl sm:text-2xl',
  'display-black': 'font-display font-black text-[0.7rem] sm:text-sm tracking-widest leading-tight',
  mono: 'font-mono text-sm sm:text-base tracking-wider',
  'serif-bold': 'font-serif font-bold text-xl sm:text-2xl tracking-tight',
  'serif-light': 'font-serif italic font-light text-2xl sm:text-3xl',
  'display-caps': 'font-display text-[0.65rem] sm:text-xs font-semibold tracking-[0.25em] leading-tight',
};

export async function generateMetadata(): Promise<Metadata> {
  const page = await fetchAboutPage();
  return buildMetadata({ title: page.meta.title, description: page.meta.description, path: PATH });
}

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
 *
 * Aesthetic direction: editorial-clinical. Big serif moments, asymmetric photo
 * collages, rotated stamp-style badges, hand-drawn SVG flourishes, polaroid
 * team avatars, drop caps, grain overlays. Server-rendered, CSS-only motion.
 *
 * All copy is sourced from the `pages/about` CMS entry; the layout, SVGs,
 * rotation values, and icon components stay in code. Testimonials are pulled
 * live from the Testimonials collection.
 */
export default async function AboutPage() {
  const [page, testimonials] = await Promise.all([fetchAboutPage(), fetchAllTestimonials()]);
  const { hero, trustRibbon, press, story, programs, letter, video, methodology, principles, team, receipts, guarantee, finalCta } = page;
  const testimonialCut = testimonials.slice(0, 3);
  const heroQuote = testimonials[0];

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
            <span className="eyebrow">{hero.eyebrow}</span>
            <h1 className="display-h1">
              {hero.h1Pre}{' '}
              <span className="display-accent">{hero.h1Accent}</span>{' '}
              <span className="relative inline-block">
                {hero.h1Post}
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
            <p className="lead max-w-xl">{hero.lead}</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <SignupTrigger size="lg" variant="primary" className="w-full sm:w-auto">
                {hero.primaryLabel}
                <ArrowRight size={16} />
              </SignupTrigger>
              <Button asChild size="lg" variant="ghost" className="w-full sm:w-auto">
                <Link href={hero.secondaryHref}>{hero.secondaryLabel}</Link>
              </Button>
            </div>

            {/* in-line micro-credibility */}
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2">
              {hero.micro.map((m) => (
                <li
                  key={m.text}
                  className="flex items-center gap-2 font-mono text-[0.75rem] uppercase tracking-widest text-ink-soft"
                >
                  <span className={`inline-block h-1.5 w-1.5 rounded-full ${MICRO_TONE_CLASS[m.tone]}`} />
                  {m.text}
                </li>
              ))}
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
                src={hero.image}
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
                {hero.statValue}
              </p>
              <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-widest text-ink-soft">
                {hero.statLabel}
              </p>
            </div>

            {/* floating quote bubble — bottom */}
            {heroQuote ? (
              <div className="absolute -bottom-4 -left-2 flex max-w-[260px] items-start gap-3 rounded-2xl border border-border bg-card/95 p-3 shadow-xl backdrop-blur md:-bottom-6 md:-left-10">
                <Avatar>
                  <AvatarFallback>{getInitials(heroQuote.name)}</AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="text-xs leading-snug text-foreground">
                    &ldquo;{hero.quoteText}&rdquo;
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                    {heroQuote.name} · {heroQuote.exam}
                  </p>
                </div>
              </div>
            ) : null}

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
                  <strong>{trustRibbon.rating}</strong>{' '}
                  <span className="text-ink-soft">— {trustRibbon.ratingLabel}</span>
                </p>
                <p className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
                  {trustRibbon.reviewCount}
                </p>
              </div>
            </div>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-4">
              {trustRibbon.props.map((p) => (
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
            <span className="eyebrow">{press.eyebrow}</span>
            <p className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
              {press.subline}
            </p>
          </header>
          <ul className="grid grid-cols-2 items-center gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
            {press.logos.map((logo) => (
              <li
                key={logo.name}
                className={`text-center text-ink-soft transition-colors hover:text-foreground ${PRESS_STYLE_CLASS[logo.style]}`}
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
            <span className="eyebrow">{story.eyebrow}</span>
            <h2 className="display-h2">
              {story.headline}{' '}
              <span className="display-accent">{story.headlineAccent}</span>
            </h2>
            <Scribble className="mx-auto mt-4 h-3 w-40 text-accent/50" />
          </header>

          <ol className="space-y-20 md:space-y-24">
            {story.acts.map((act, i) => {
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
          ════════════════════════════════════════════════════════════════ */}
      <section className="section section-tint">
        <div className="container space-y-10">
          <header className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <div className="space-y-3">
              <span className="eyebrow">{programs.eyebrow}</span>
              <h2 className="display-h2">
                {programs.headline}{' '}
                <span className="display-accent">{programs.headlineAccent}</span>
              </h2>
              <p className="text-base leading-relaxed text-ink-soft md:text-md">
                {programs.body}
              </p>
            </div>
            <Button asChild size="lg" variant="ghost">
              <Link href={programs.ctaHref}>
                {programs.ctaLabel}
                <ArrowRight size={16} />
              </Link>
            </Button>
          </header>

          {/* directory */}
          <ol className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
            {programs.families.map((family, i) => {
              const Icon = ABOUT_ICONS[family.icon];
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
                        <Icon size={22} aria-hidden />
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
            {programs.families.reduce((sum, f) => sum + f.products.length, 0)} programs across{' '}
            {programs.families.length} families · Same Triple Pass Guarantee on every one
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
                  src={letter.portrait}
                  alt="Testavia founding team"
                  fill
                  sizes="(min-width: 768px) 280px, 80vw"
                  className="object-cover"
                />
              </div>
              {/* polaroid caption strip */}
              <div className="absolute -bottom-3 left-1/2 w-[80%] -translate-x-1/2 -rotate-3 rounded-md border border-border bg-card px-3 py-2 text-center font-mono text-[0.65rem] uppercase tracking-widest text-ink-soft shadow-lg">
                {letter.caption}
              </div>
              {/* rotated stamp */}
              <div className="absolute -right-3 -top-3 grid h-16 w-16 rotate-12 place-items-center rounded-full border-2 border-warning/70 bg-card font-mono text-[0.5rem] uppercase tracking-widest text-warning shadow-lg md:-right-6 md:-top-6 md:h-20 md:w-20 md:text-[0.55rem]">
                <span className="leading-tight text-center">{letter.stamp}</span>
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
                <span className="eyebrow">{letter.eyebrow}</span>
                <h2 className="display-h2 text-2xl md:text-3xl">
                  {letter.headline}{' '}
                  <span className="display-accent">{letter.headlineAccent}</span>
                </h2>
              </header>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-soft md:text-md">
                {letter.paragraphs.map((para, i) =>
                  i === 0 ? (
                    <p key={i}>
                      <span className="float-left mr-3 mt-1 font-serif text-6xl font-semibold leading-[0.85] tracking-tighter text-accent md:text-7xl">
                        {para.charAt(0)}
                      </span>
                      {para.slice(1)}
                    </p>
                  ) : (
                    <p key={i}>{para}</p>
                  ),
                )}
              </div>

              <footer className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-border pt-6">
                <div>
                  <p
                    className="font-serif text-3xl italic tracking-tight text-accent"
                    style={{ fontFeatureSettings: '"ss01"' }}
                  >
                    {letter.signatureNames}
                  </p>
                  <p className="mt-1 font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
                    {letter.signatureCredentials}
                  </p>
                </div>
                <p className="font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                  {letter.locationDate}
                </p>
              </footer>
            </article>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          3.5 VIDEO EXPLAINER — placeholder poster, real embed TBD
          ════════════════════════════════════════════════════════════════ */}
      <section className="section section-tint">
        <div className="container max-w-5xl space-y-10">
          <header className="mx-auto max-w-3xl space-y-3 text-center">
            <span className="eyebrow">{video.eyebrow}</span>
            <h2 className="display-h2">
              {video.headline}{' '}
              <span className="display-accent">{video.headlineAccent}</span>
            </h2>
            <p className="lead mx-auto text-center">{video.lead}</p>
          </header>

          <button
            type="button"
            aria-label="Play the 3-minute methodology explainer"
            className="group relative isolate block w-full overflow-hidden rounded-3xl border border-accent/40 bg-card shadow-glow"
          >
            <div className="relative aspect-video w-full">
              <Image
                src={video.poster}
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
                {video.duration}
              </span>
              {/* chapters strip */}
              <span className="absolute bottom-5 left-5 font-mono text-[0.7rem] uppercase tracking-widest text-foreground/90">
                {video.chapters}
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          4. METHODOLOGY — horizontal pipeline
          ════════════════════════════════════════════════════════════════ */}
      <section id="methodology" className="section">
        <div className="container space-y-14">
          <header className="mx-auto max-w-3xl space-y-3 text-center">
            <span className="eyebrow">{methodology.eyebrow}</span>
            <h2 className="display-h2">
              {methodology.headline}{' '}
              <span className="display-accent">{methodology.headlineAccent}</span>
            </h2>
            <p className="lead mx-auto text-center">{methodology.lead}</p>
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
              {methodology.pipeline.map((step) => {
                const Icon = ABOUT_ICONS[step.icon];
                return (
                  <li
                    key={step.step}
                    className="relative flex flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-sm transition-transform hover:-translate-y-1 md:p-7"
                  >
                    <div className="flex items-center justify-between">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent text-accent-foreground shadow-md">
                        <Icon size={22} aria-hidden />
                      </span>
                      <span className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
                        Step {step.step}
                      </span>
                    </div>
                    <h3 className="font-display text-lg tracking-tight">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-ink-soft">{step.body}</p>
                  </li>
                );
              })}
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
            <span className="eyebrow">{principles.eyebrow}</span>
            <h2 className="display-h2">
              {principles.headline}{' '}
              <span className="display-accent">{principles.headlineAccent}</span>
            </h2>
          </header>

          <ul className="grid gap-5 md:grid-cols-2">
            {principles.items.map((p, i) => {
              const Icon = ABOUT_ICONS[p.icon];
              return (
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
                      <Icon size={22} aria-hidden />
                    </span>
                    <h3 className="font-display text-xl tracking-tight md:text-2xl">{p.title}</h3>
                    <p className="text-base leading-relaxed text-ink-soft">{p.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          6. TEAM — polaroid avatars, slight rotation
          ════════════════════════════════════════════════════════════════ */}
      <section className="section">
        <div className="container space-y-12">
          <header className="mx-auto max-w-3xl space-y-3 text-center">
            <span className="eyebrow">{team.eyebrow}</span>
            <h2 className="display-h2">
              {team.headline} <span className="display-accent">{team.headlineAccent}</span>
            </h2>
            <p className="lead mx-auto text-center">{team.lead}</p>
          </header>

          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.members.map((member, i) => {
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
            <span className="eyebrow">{receipts.eyebrow}</span>
            <h2 className="display-h2">
              {receipts.headline}{' '}
              <span className="display-accent">{receipts.headlineAccent}</span>
            </h2>
          </header>

          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {receipts.items.map((r) => (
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
            {receipts.footnote}
          </p>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          7.5 WHY CHOOSE — reused from the home page (landing module)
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
                      {guarantee.sealText}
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
                  <span className="eyebrow">{guarantee.eyebrow}</span>
                  <h2 className="display-h2 text-2xl md:text-3xl">
                    {guarantee.headline}{' '}
                    <span className="display-accent">{guarantee.headlineAccent}</span>
                  </h2>
                </header>
                <ul className="space-y-3">
                  {guarantee.bullets.map((bullet) => (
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
                  {guarantee.footnote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          9. TESTIMONIALS — big avatars + decorative quote glyph (live data)
          ════════════════════════════════════════════════════════════════ */}
      <section className="section section-tint">
        <div className="container space-y-12">
          <header className="mx-auto max-w-3xl space-y-3 text-center">
            <span className="eyebrow">{page.testimonials.eyebrow}</span>
            <h2 className="display-h2">
              {page.testimonials.headline}{' '}
              <span className="display-accent">{page.testimonials.headlineAccent}</span>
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
                    <Avatar className="h-14 w-14 border-2 border-card shadow-md">
                      <AvatarFallback className="text-base">
                        {getInitials(t.name)}
                      </AvatarFallback>
                    </Avatar>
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
            <span className="eyebrow">{page.faq.eyebrow}</span>
            <h2 className="display-h2 text-3xl md:text-4xl">
              {page.faq.headline}{' '}
              <span className="display-accent">{page.faq.headlineAccent}</span>
            </h2>
            <p className="text-base leading-relaxed text-ink-soft">
              {page.faq.asideNote}{' '}
              <Link
                href={`mailto:${page.faq.contactEmail}`}
                className="text-accent underline-offset-4 hover:underline"
              >
                {page.faq.contactEmail}
              </Link>{' '}
              — a nurse on our team answers within one business day.
            </p>
            <Scribble className="h-3 w-40 text-accent/50" />
          </aside>

          {page.faq.items.length > 0 ? (
            <Accordion
              defaultValue={[page.faq.items[0].id]}
              className="rounded-3xl border border-border bg-card px-6 shadow-sm md:px-10"
            >
              {page.faq.items.map((item) => (
                <AccordionItem key={item.id} value={item.id}>
                  <AccordionTrigger>{item.q}</AccordionTrigger>
                  <AccordionContent>{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : null}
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
              src={finalCta.image}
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
              <span className="eyebrow mx-auto">{finalCta.eyebrow}</span>
              <h2 className="display-h1 mx-auto max-w-3xl text-4xl md:text-6xl">
                {finalCta.headline}{' '}
                <span className="display-accent">{finalCta.headlineAccent}</span>
              </h2>
              <p className="lead mx-auto text-center">{finalCta.lead}</p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <SignupTrigger size="lg" variant="primary">
                  {finalCta.primaryLabel}
                  <ArrowRight size={16} />
                </SignupTrigger>
                <Button asChild size="lg" variant="ghost">
                  <Link href={finalCta.secondaryHref}>{finalCta.secondaryLabel}</Link>
                </Button>
                <Button asChild size="lg" variant="ghost">
                  <Link href={finalCta.tertiaryHref}>{finalCta.tertiaryLabel}</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
