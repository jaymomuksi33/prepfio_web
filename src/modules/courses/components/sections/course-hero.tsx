import { ArrowRight, PlayCircle } from 'lucide-react';
import { CourseCtaButton } from './course-cta-button';
import { CourseGuaranteeBadge } from './course-guarantee-badge';
import type { CourseGuarantee, CourseHero, CourseStat } from '@/modules/courses/types';

interface CourseHeroProps {
  hero: CourseHero;
  statsStrip: readonly CourseStat[];
  guarantee?: CourseGuarantee;
  /** Optional slot rendered below the hero CTAs — e.g. a sub-product / specialty tab strip. */
  belowCtas?: React.ReactNode;
  /** Optional slot rendered to the right (visual). When absent we render the hero video poster. */
  visualSlot?: React.ReactNode;
}

export function CourseHero({
  hero,
  statsStrip,
  guarantee,
  belowCtas,
  visualSlot,
}: CourseHeroProps) {
  return (
    <section className="relative isolate overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(80% 60% at 0% 0%, color-mix(in oklch, var(--accent-soft) 70%, transparent), transparent), radial-gradient(60% 70% at 100% 30%, color-mix(in oklch, var(--bg-deep) 75%, transparent), transparent)',
        }}
      />
      <div className="container grid gap-12 pb-14 pt-14 md:grid-cols-[1.15fr_0.85fr] md:items-center md:pt-20 lg:gap-16 lg:pb-20 lg:pt-24">
        <div className="animate-in-up space-y-7">
          {hero.eyebrow ? <span className="eyebrow">{hero.eyebrow}</span> : null}

          {hero.badges && hero.badges.length > 0 ? (
            <ul className="-mt-3 flex flex-wrap gap-2" aria-label="Credibility badges">
              {hero.badges.map((b) => (
                <li
                  key={b}
                  className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent-soft/40 px-3 py-1 font-mono text-[0.75rem] uppercase tracking-widest text-accent"
                >
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {b}
                </li>
              ))}
            </ul>
          ) : null}

          <h1 className="display-h1 max-w-[18ch]">
            {hero.h1}
            {hero.h1Accent ? (
              <>
                {' '}
                <span className="display-accent">{hero.h1Accent}</span>
              </>
            ) : null}
          </h1>

          <p className="lead">{hero.credibilitySubline}</p>

          <div className="flex flex-wrap items-center gap-3">
            <CourseCtaButton
              cta={hero.primaryCta}
              size="lg"
              variant="primary"
              trailing={<ArrowRight size={18} />}
            />
            <CourseCtaButton
              cta={hero.secondaryCta}
              size="lg"
              variant="ghost"
            />
          </div>

          {hero.freeTrialOffer ? (
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-accent/30 bg-accent-soft/40 px-3.5 py-1.5 text-xs">
              <span className="font-mono uppercase tracking-widest text-accent">
                {hero.freeTrialOffer.headline}
              </span>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent/60" />
              <span className="text-foreground">{hero.freeTrialOffer.sublabel}</span>
            </div>
          ) : null}

          {guarantee ? (
            <CourseGuaranteeBadge guarantee={guarantee} placement="hero" />
          ) : null}

          {belowCtas}

          {statsStrip.length > 0 ? (
            <ul className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
              {statsStrip.map((s) => (
                <li
                  key={s.label}
                  className="rounded-2xl border border-border bg-card/50 p-4 sm:px-3.5 sm:py-3"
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
          ) : null}
        </div>

        {visualSlot ?? (
          <DefaultHeroVisual
            posterSrc={hero.heroVideoPoster}
            videoUrl={hero.heroVideoUrl}
          />
        )}
      </div>
    </section>
  );
}

function DefaultHeroVisual({
  posterSrc,
  videoUrl,
}: {
  posterSrc?: string;
  videoUrl?: string;
}) {
  const showPoster = !!posterSrc;
  return (
    <div className="relative animate-in-up [animation-delay:120ms]">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-bg-deep shadow-xl">
        {showPoster ? (
          // Plain <img> intentional — server component can't lazy-mount an interactive video.
          // The CourseVideoEmbed client component handles the actual playable embed below the hero.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={posterSrc}
            alt=""
            className="h-full w-full object-cover"
            loading="eager"
          />
        ) : (
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(60% 50% at 30% 30%, color-mix(in oklch, var(--accent) 40%, transparent), transparent), radial-gradient(50% 60% at 80% 70%, color-mix(in oklch, var(--primary) 30%, transparent), transparent)',
            }}
          />
        )}
        {videoUrl ? (
          <a
            href="#course-video"
            className="absolute inset-0 grid place-items-center bg-foreground/20 text-background/95 transition-colors hover:bg-foreground/30"
            aria-label="Play hero video"
          >
            <span className="grid h-20 w-20 place-items-center rounded-full bg-background/95 text-foreground shadow-2xl">
              <PlayCircle size={40} aria-hidden="true" />
            </span>
          </a>
        ) : null}
      </div>
    </div>
  );
}
