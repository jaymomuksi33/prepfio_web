import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Star } from 'lucide-react';
import { fetchCourseBySlug } from '@/modules/courses/lib/api-client';
import { fetchNclexHub } from '@/modules/pages/lib/api-client';
import { fetchNgnDemoSection } from '@/modules/sections/lib/api-client';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { SubExamGrid } from '@/modules/exams/components/sections/sub-exam-grid';
import type { SubExamCard } from '@/modules/exams/components/sections/sub-exam-grid';
import { CourseRnVsPnExplainer } from '@/modules/courses/components/sections/course-rn-vs-pn-explainer';
import { CourseFeatureGrid } from '@/modules/courses/components/sections/course-feature-grid';
import { CourseNgnDemoGrid } from '@/modules/courses/components/sections/course-ngn-demo-grid';
import { CourseNclexWhyPrepare } from '@/modules/courses/components/sections/course-nclex-why-prepare';
import { CourseNclexHowItWorks } from '@/modules/courses/components/sections/course-nclex-how-it-works';
import { CourseTestimonials } from '@/modules/courses/components/sections/course-testimonials';
import { CourseFaq } from '@/modules/courses/components/sections/course-faq';
import { ExamPassFeed } from '@/modules/exams/components/sections/exam-pass-feed';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import { BreadcrumbJsonLd } from '@/modules/seo/components/json-ld';

const PATH = '/nclex';

export const metadata: Metadata = buildMetadata({
  title: 'NCLEX Prep Course & Review with Practice Questions | Testavia',
  description:
    'NCLEX prep course with 5,200+ NGN-aligned practice questions, full CAT review simulator, and US-licensed RN and PN authors. NCLEX-RN and NCLEX-PN tracks, plans from $29.',
  path: PATH,
});

/**
 * NCLEX hub. Unlike the per-exam course pages, the hub has no single course
 * entry — it composes live NCLEX-RN/PN pricing (for the price chips) with its
 * own bespoke sections, all of which are CP-edited via the `pages/nclex-hub`
 * entry. The shared NGN demo grid's cards come from the `sections/ngn-demo`
 * singleton; only the live `From $X/90 days` price interpolation stays in code.
 */
export default async function NclexHubPage() {
  const [rn, pn, hub, ngn] = await Promise.all([
    fetchCourseBySlug('nclex-rn'),
    fetchCourseBySlug('nclex-pn'),
    fetchNclexHub(),
    fetchNgnDemoSection(),
  ]);
  if (!rn || !pn) notFound();

  const rnFrom = rn.pricingTiers[0]?.prices['90']?.sale ?? rn.pricingTiers[0]?.prices['30']?.sale;
  const pnFrom = pn.pricingTiers[0]?.prices['90']?.sale ?? pn.pricingTiers[0]?.prices['30']?.sale;

  // Prepend the live "from" price to each sub-exam card's stats so the numbers
  // can never disagree with the product pages. Matched by destination href.
  const priceByHref: Record<string, number | undefined> = {
    '/nclex-rn': typeof rnFrom === 'number' ? rnFrom : undefined,
    '/nclex-pn': typeof pnFrom === 'number' ? pnFrom : undefined,
  };
  const subExamCards: readonly SubExamCard[] = hub.subExam.cards.map((card) => {
    const price = priceByHref[card.href];
    if (typeof price !== 'number') return card;
    return { ...card, stats: [{ value: `$${price}+`, label: 'from / 90 days' }, ...(card.stats ?? [])] };
  });

  const rnFinalSub =
    typeof rnFrom === 'number'
      ? `From $${rnFrom}/90 days · ${hub.finalCta.rnCard.statsSuffix}`
      : hub.finalCta.rnCard.statsSuffix;
  const pnFinalSub =
    typeof pnFrom === 'number'
      ? `From $${pnFrom}/90 days · ${hub.finalCta.pnCard.statsSuffix}`
      : hub.finalCta.pnCard.statsSuffix;

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Courses', path: '/courses' },
          { name: 'NCLEX', path: PATH },
        ]}
      />

      <section className="section section-deep relative isolate overflow-hidden">
        {/* Atmospheric backdrop — two accent orbs on opposite corners so the
            centered hero text reads against a layered field instead of a flat
            section colour. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(50% 70% at 12% 8%, color-mix(in oklch, var(--accent-soft) 70%, transparent), transparent), radial-gradient(45% 60% at 92% 96%, color-mix(in oklch, var(--accent-soft) 55%, transparent), transparent)',
          }}
        />

        <div className="container max-w-5xl space-y-8 text-center">
          <span className="eyebrow inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            {hub.hero.eyebrow}
          </span>

          <h1 className="display-h1 mx-auto max-w-4xl">
            {hub.hero.headline}{' '}
            <span className="display-accent">{hub.hero.headlineAccent}</span>
          </h1>

          <p className="lead mx-auto max-w-2xl">{hub.hero.lead}</p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <SignupTrigger size="md" variant="primary">
              Get started free
              <ArrowRight size={14} />
            </SignupTrigger>
            <span className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
              {hub.hero.ctaCaption}
            </span>
          </div>

          {/* Rating chip — keeps a single trust signal above the fold without
              competing with the H1. */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-xs shadow-sm backdrop-blur">
              <span className="flex gap-0.5" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={11}
                    className="fill-accent text-accent"
                  />
                ))}
              </span>
              <span className="font-display tracking-tight text-foreground">{hub.hero.ratingValue}</span>
              <span className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                {hub.hero.ratingCaption}
              </span>
            </span>
          </div>

          {/* Aggregate-trust stats strip. */}
          <ul className="mx-auto grid max-w-3xl grid-cols-2 gap-3 pt-4 sm:grid-cols-4">
            {hub.hero.stats.map((s) => (
              <li
                key={s.label}
                className="rounded-2xl border border-border bg-card/60 px-3.5 py-3 text-left backdrop-blur"
              >
                <div
                  className={
                    s.emphasis
                      ? 'font-display text-2xl leading-none tracking-tight text-accent'
                      : 'font-display text-2xl leading-none tracking-tight text-foreground'
                  }
                >
                  {s.value}
                </div>
                <div className="mt-1 font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                  {s.label}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ExamPassFeed events={hub.passFeed} />

      <SubExamGrid
        eyebrow={hub.subExam.eyebrow}
        headline={hub.subExam.headline}
        subline={hub.subExam.subline}
        cards={subExamCards}
      />

      {pn.examDifferentiator ? (
        <CourseRnVsPnExplainer differentiator={pn.examDifferentiator} />
      ) : null}

      <CourseFeatureGrid featureGrid={hub.featureGrid} />

      <CourseNgnDemoGrid
        eyebrow={hub.ngnHeader.eyebrow}
        headline={
          <>
            {hub.ngnHeader.headline}{' '}
            <span className="display-accent">{hub.ngnHeader.headlineAccent}</span>{' '}
            {hub.ngnHeader.headlineSuffix}
          </>
        }
        subline={hub.ngnHeader.subline}
        cards={ngn.cards}
      />

      <CourseNclexWhyPrepare section={hub.whyChoose} examLabel="NCLEX" />
      <CourseNclexHowItWorks section={hub.howItWorks} examLabel="NCLEX" />

      <CourseTestimonials
        eyebrow={hub.testimonials.eyebrow}
        headline={hub.testimonials.headline}
        headlineAccent={hub.testimonials.headlineAccent}
        headlineSuffix={hub.testimonials.headlineSuffix}
        subline={hub.testimonials.subline}
        testimonials={hub.testimonials.testimonials}
      />

      {/* Cost-of-failing — hub variant. Both exam economies side-by-side so the
          visitor sees the universal NCLEX retake cost regardless of which
          they're sitting for. */}
      <section className="section section-tint">
        <div className="container max-w-5xl space-y-8">
          <header className="space-y-3 text-center">
            <span className="eyebrow">{hub.costOfFailing.eyebrow}</span>
            <h2 className="display-h2 mx-auto max-w-3xl">
              {hub.costOfFailing.headline}{' '}
              <span className="display-accent">{hub.costOfFailing.headlineAccent}</span>
            </h2>
            <p className="lead mx-auto max-w-2xl text-center">{hub.costOfFailing.lead}</p>
          </header>

          <ul className="grid gap-4 md:grid-cols-2">
            {hub.costOfFailing.cards.map((card) => (
              <div
                key={card.exam}
                className="space-y-4 rounded-3xl border border-border bg-card p-7 shadow-sm"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-xl tracking-tight">{card.exam}</h3>
                  <span className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                    Failed-attempt cost
                  </span>
                </div>
                <p className="font-display text-3xl leading-none tracking-tight text-accent">
                  {card.total}
                </p>
                <ul className="space-y-2 text-sm">
                  {card.rows.map((row) => (
                    <li key={row.label} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>
                        <strong className="text-foreground">{row.value}</strong>
                        <span className="text-ink-soft"> — {row.label}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </ul>
        </div>
      </section>

      <CourseFaq items={hub.faq} />

      {/* Hub final CTA — instead of one generic action, surface both routing
          choices (RN / PN) one more time. Visitors who reached the bottom of
          the hub are committing to one — give them both clicks. */}
      <section className="section">
        <div className="container">
          <div
            className="relative isolate overflow-hidden rounded-[2rem] border border-border p-10 text-center md:p-16"
            style={{
              background:
                'radial-gradient(80% 100% at 0% 0%, color-mix(in oklch, var(--accent-soft) 90%, transparent), transparent), radial-gradient(70% 100% at 100% 100%, color-mix(in oklch, var(--bg-deep) 90%, transparent), transparent), var(--bg-tint)',
            }}
          >
            <span className="eyebrow">{hub.finalCta.eyebrow}</span>
            <h2 className="display-h2 mx-auto mt-5 max-w-3xl">
              {hub.finalCta.headline}{' '}
              <span className="display-accent">{hub.finalCta.headlineAccent}</span>
            </h2>
            <p className="lead mx-auto mt-4 text-center">{hub.finalCta.lead}</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <Link
                href="/nclex-rn"
                className="group flex flex-col items-start gap-2 rounded-3xl border border-border bg-card p-6 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-md"
              >
                <span className="font-mono text-[0.75rem] uppercase tracking-widest text-accent">
                  {hub.finalCta.rnCard.eyebrow}
                </span>
                <span className="font-display text-2xl tracking-tight">
                  {hub.finalCta.rnCard.title}
                </span>
                <span className="text-sm text-ink-soft">{rnFinalSub}</span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-accent">
                  Start free
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
              <Link
                href="/nclex-pn"
                className="group flex flex-col items-start gap-2 rounded-3xl border border-border bg-card p-6 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-md"
              >
                <span className="font-mono text-[0.75rem] uppercase tracking-widest text-accent">
                  {hub.finalCta.pnCard.eyebrow}
                </span>
                <span className="font-display text-2xl tracking-tight">
                  {hub.finalCta.pnCard.title}
                </span>
                <span className="text-sm text-ink-soft">{pnFinalSub}</span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-accent">
                  Start free
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </div>
            <p className="mt-6 font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
              {hub.finalCta.footnote}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
