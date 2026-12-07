import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { Button } from '@/modules/core/components/ui/button';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import { routes } from '@/modules/core/lib/routes';
import { cn } from '@/modules/core/lib/cn';
import type { Exam, ExamColor } from '@/modules/exams/types';
import { LiveProgramFacts } from '@/modules/catalog/components/live-program';
import { questionBankSize, withLiveQuestionCount } from '@/modules/catalog/lib/format';
import { programForService, serviceOfSlug } from '@/modules/courses/lib/service-availability';
import type { LiveCatalog } from '@/modules/catalog/types';

/**
 * Per-exam hero photos (nurse + result card). Drop in `/public/images/exams/<code>.png`
 * with a transparent background, keyed by exam.code (NCLEX, TEAS, HESI, BANKS, EXIT, FNP).
 * Exams without a photo fall back to the editorial credential card below.
 *
 * Temporarily disabled — re-enable any row by uncommenting (or adding) its entry:
 *   TEAS: { src: '/images/exams/teas.png', alt: '...result card showing 99% overall...' },
 */
const EXAM_IMAGES: Partial<Record<string, { src: string; alt: string }>> = {};

interface ExamsSectionProps {
  exams: readonly Exam[];
  /** What the PrepFio app runs today; null while it cannot be reached. */
  catalog: LiveCatalog | null;
}

// Tailwind utility classes generated from the exam-family tokens in
// globals.css. Each family swaps automatically between dark + light themes
// because the underlying `--exam-{color}-bg` token is theme-scoped.
const ACCENT_BG: Record<ExamColor, string> = {
  blue: 'bg-exam-blue-bg',
  violet: 'bg-exam-violet-bg',
  emerald: 'bg-exam-emerald-bg',
  amber: 'bg-exam-amber-bg',
  rose: 'bg-exam-rose-bg',
  sky: 'bg-exam-sky-bg',
};

// CSS-var references for inline gradient styles where Tailwind utilities
// can't reach (dynamic background-image with interpolated hue). The hue
// token is just a number — it composes inside oklch() / color-mix().
const ACCENT_HUE_VAR: Record<ExamColor, string> = {
  blue: 'var(--exam-blue-hue)',
  violet: 'var(--exam-violet-hue)',
  emerald: 'var(--exam-emerald-hue)',
  amber: 'var(--exam-amber-hue)',
  rose: 'var(--exam-rose-hue)',
  sky: 'var(--exam-sky-hue)',
};

const GOVERNING_BODY: Record<string, string> = {
  NCLEX: 'NCSBN · National Council',
  TEAS: 'ATI Testing',
  HESI: 'Elsevier · HESI',
  FNP: 'AANP & ANCC · Boards',
  CCRN: 'AACN · Critical Care',
};

const COURSE_HREF_BY_SLUG: Record<string, string> = {
  nclex: routes.nclexRn,
  teas: routes.teas7,
  hesi: routes.hesiA2,
  fnp: routes.fnp,
  ccrn: routes.ccrn,
};

export function ExamsSection({ exams, catalog }: ExamsSectionProps) {
  const bankSize = questionBankSize(catalog);

  return (
    <section id="exams" className="section">
      <div className="container space-y-12">
        <header className="space-y-3 text-center">
          <span className="eyebrow">Here&apos;s what we built for you</span>
          <h2 className="display-h2 mx-auto max-w-3xl">
            Pick your prep course.{' '}
            <span className="display-accent">Here&apos;s how we get you to pass.</span>
          </h2>
          <p className="lead mx-auto text-center">
            Every prep course ships with a deep question bank{bankSize ? ` — ${bankSize} practice questions` : ''},
            all written by US-licensed RNs who passed before you. Same item formats, same pacing,
            same pressure as the real test. You don&apos;t run out of practice before test day.
          </p>
        </header>

        <div className="space-y-16">
          {exams.map((source, i) => {
            const reverse = i % 2 === 1;
            // What the app really holds replaces the question count the CMS copy states.
            const service = serviceOfSlug(source.slug);
            const program = service ? programForService(catalog, service) : null;
            const ex = program ? { ...source, meta: withLiveQuestionCount(source.meta, program) } : source;
            return (
              <article
                key={ex.id}
                className="grid items-center gap-10 md:grid-cols-2 md:gap-14"
              >
                <div className={cn('space-y-5', reverse && 'md:order-2')}>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-foreground px-2.5 py-1 font-mono text-[0.75rem] uppercase tracking-widest text-background">
                      {ex.code}
                    </span>
                    <span className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                      {ex.meta}
                    </span>
                  </div>
                  <h3 className="font-display text-3xl leading-tight tracking-tight md:text-4xl">
                    {ex.title}
                  </h3>
                  <ul className="space-y-2.5">
                    {ex.features.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-sm">
                        <span className="grid h-6 w-6 place-items-center rounded-full bg-accent/15 text-accent">
                          <Check size={12} strokeWidth={2.5} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  {program ? <LiveProgramFacts program={program} /> : null}
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <SignupTrigger size="md" variant="primary">
                      Get started free
                      <ArrowRight size={14} />
                    </SignupTrigger>
                    <Button size="sm" variant="link" asChild>
                      <Link href={COURSE_HREF_BY_SLUG[ex.slug] ?? routes.courses}>See full curriculum →</Link>
                    </Button>
                  </div>
                </div>

                <div className={cn(reverse && 'md:order-1')}>
                  <ExamProfileCard exam={ex} priority={i === 0} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/**
 * Per-exam profile card. When a nurse-photo asset exists in EXAM_IMAGES,
 * the photo (already carries the proof, e.g. "TEAS 99%" result card) is the
 * hero. Otherwise we fall back to an editorial credential plate so the
 * section renders cohesively while remaining photos are commissioned.
 */
function ExamProfileCard({ exam, priority = false }: { exam: Exam; priority?: boolean }) {
  const hueVar = ACCENT_HUE_VAR[exam.color];
  const image = EXAM_IMAGES[exam.code];
  const governingBody = GOVERNING_BODY[exam.code] ?? exam.meta;

  if (image) {
    return (
      <div
        className={cn(
          'relative aspect-[4/5] overflow-hidden rounded-3xl border border-border shadow-md',
          ACCENT_BG[exam.color],
        )}
        style={{
          backgroundImage: `radial-gradient(120% 80% at 0% 0%, oklch(0.72 0.14 ${hueVar} / 0.28), transparent 60%), radial-gradient(80% 60% at 100% 100%, oklch(0.72 0.14 ${hueVar} / 0.18), transparent 65%)`,
        }}
      >
        {/* Decorative grid — clinical underlay behind the nurse */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.07] text-foreground"
          style={{
            backgroundImage:
              'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 540px, 90vw"
          className="relative z-10 object-contain object-bottom"
        />

        {/* Governing body credential chip — top-left */}
        <div className="absolute left-5 top-5 z-20 inline-flex items-center gap-2 rounded-full border border-border bg-card/85 px-3 py-1.5 font-mono text-[0.75rem] uppercase tracking-[0.18em] text-foreground backdrop-blur-sm">
          <span
            className="inline-block h-1.5 w-1.5 rounded-full"
            style={{ background: `oklch(0.72 0.14 ${hueVar})` }}
          />
          {governingBody}
        </div>
      </div>
    );
  }

  // Fallback — editorial credential card for exams without a photo yet
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-md md:p-10',
        ACCENT_BG[exam.color],
      )}
      style={{
        backgroundImage: `radial-gradient(120% 80% at 0% 0%, oklch(0.72 0.14 ${hueVar} / 0.18), transparent 60%), radial-gradient(80% 60% at 100% 100%, oklch(0.72 0.14 ${hueVar} / 0.12), transparent 65%)`,
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07] text-foreground"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative space-y-6">
        <div className="flex items-center gap-2 font-mono text-[0.75rem] uppercase tracking-[0.18em] text-muted-foreground">
          <span
            className="inline-block h-1.5 w-1.5 rounded-full"
            style={{ background: `oklch(0.72 0.14 ${hueVar})` }}
          />
          {governingBody}
        </div>

        <div className="space-y-2">
          <div
            className="font-display font-bold leading-[0.95] tracking-[-0.045em]"
            style={{
              fontSize: 'clamp(2.75rem, 6vw, 4.5rem)',
              backgroundImage: `linear-gradient(135deg, oklch(0.72 0.14 ${hueVar}), color-mix(in oklch, oklch(0.72 0.14 ${hueVar}) 60%, white))`,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            {exam.code}
          </div>
          <div className="font-display text-xl leading-tight tracking-tight text-ink">
            {exam.title}
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-4 border-t border-border/70 pt-5">
          <div className="space-y-1">
            <dt className="font-mono text-[0.75rem] uppercase tracking-[0.18em] text-muted-foreground">
              Format
            </dt>
            <dd className="text-sm font-medium leading-snug text-foreground">
              {exam.meta.split(' · ')[1] ?? 'Multiple choice'}
            </dd>
          </div>
          <div className="space-y-1">
            <dt className="font-mono text-[0.75rem] uppercase tracking-[0.18em] text-muted-foreground">
              Library
            </dt>
            <dd className="text-sm font-medium leading-snug text-foreground">
              {exam.meta.split(' · ')[0] ?? 'Full coverage'}
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap gap-1.5">
          {exam.features.map((f) => (
            <span
              key={f}
              className="rounded-full border border-border/70 bg-background/40 px-2.5 py-1 font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground"
            >
              {f}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
