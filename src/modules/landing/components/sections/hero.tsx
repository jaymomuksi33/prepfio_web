import Link from 'next/link';
import { ArrowRight, ChevronRight, Shield, Star, Users } from 'lucide-react';
import { Button } from '@/modules/core/components/ui/button';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import { cn } from '@/modules/core/lib/cn';
import { routes } from '@/modules/core/lib/routes';
import type { ServiceAvailability } from '@/modules/courses/lib/service-availability';
import type { CourseSlug } from '@/modules/courses/types';
import type { HeroContent } from '@/modules/globals/types';

const TRUST_ICONS = {
  shield: Shield,
  star: Star,
  users: Users,
} as const;

/**
 * Career-track entry points. Mirrors the marketing route segments so each
 * card deep-links into a real landing page. NCLEX-RN is the flagship and
 * intentionally breaks the stack rhythm: centered, larger, blue-glow.
 */
const TRACKS: ReadonlyArray<{
  code: string;
  title: string;
  meta: string;
  href: string;
  tilt: string;
  featured?: boolean;
  /** Services a hub stands for: its meta lists only the ones the app runs. */
  includes?: ReadonlyArray<{ slug: CourseSlug; label: string }>;
}> = [
  {
    code: 'PRE-NURSING',
    title: 'Pre-nursing',
    meta: 'TEAS 7 · HESI A2',
    includes: [
      { slug: 'teas-7', label: 'TEAS 7' },
      { slug: 'hesi-a2', label: 'HESI A2' },
    ],
    href: routes.preNursing,
    tilt: 'md:translate-x-6 md:-rotate-[1.5deg]',
  },
  {
    code: 'NURSING SCHOOL',
    title: 'Nursing school',
    meta: 'ATI · Exit · Banks',
    href: routes.nursingSchool,
    tilt: 'md:-translate-x-4 md:rotate-[1deg]',
  },
  {
    code: 'NCLEX-RN',
    title: 'NCLEX-RN®',
    meta: 'NGN · CAT simulator',
    href: routes.nclexRn,
    tilt: '',
    featured: true,
  },
  {
    code: 'NCLEX-PN',
    title: 'NCLEX-PN®',
    meta: 'Practical exam prep',
    href: routes.nclexPn,
    tilt: 'md:translate-x-7 md:-rotate-[1deg]',
  },
  {
    code: 'NURSE PRACTITIONER',
    title: 'Nurse Practitioner',
    meta: 'FNP · AGNP · PMHNP',
    href: routes.nursePractitioner,
    tilt: 'md:-translate-x-2 md:rotate-[2deg]',
  },
  {
    code: 'CCRN',
    title: 'CCRN®',
    meta: 'Critical care boards',
    href: routes.ccrn,
    tilt: 'md:translate-x-4 md:-rotate-[1deg]',
  },
];

/** A hub's meta names only the services under it that the app runs. */
function trackMeta(track: (typeof TRACKS)[number], availability: ServiceAvailability): string {
  if (!track.includes) return track.meta;
  const live = track.includes.filter((service) => availability.isCourseLive(service.slug));
  return live.length > 0 ? live.map((service) => service.label).join(' · ') : track.meta;
}

interface HeroProps {
  hero: HeroContent;
  /** Which services the app really runs: tracks it does not are not offered. */
  availability: ServiceAvailability;
}

export function Hero({ hero, availability }: HeroProps) {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Atmospheric background — radial wash + soft blob */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(80% 60% at 0% 0%, color-mix(in oklch, var(--accent-soft) 70%, transparent), transparent), radial-gradient(60% 70% at 100% 30%, color-mix(in oklch, var(--bg-deep) 75%, transparent), transparent)',
        }}
      />
      <div className="container grid gap-12 pb-16 pt-14 md:grid-cols-[1.1fr_0.9fr] md:items-center md:pt-20 lg:gap-16 lg:pb-24 lg:pt-24">
        <div className="animate-in-up space-y-7">
          {hero.eyebrow ? <span className="eyebrow">{hero.eyebrow}</span> : null}

          <h1 className="display-h1 max-w-[14ch]">
            {hero.headline}{' '}
            <span className="display-accent">{hero.headlineAccent}</span>
          </h1>

          <p className="lead">{hero.subheadline}</p>

          <div className="flex flex-wrap items-center gap-3">
            <SignupTrigger size="lg" variant="primary">
              {hero.primaryCta}
              <ArrowRight size={18} />
            </SignupTrigger>
            <Button asChild size="lg" variant="ghost">
              <Link href={hero.secondaryHref}>{hero.secondaryCta}</Link>
            </Button>
          </div>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-ink-soft">
            {hero.trust.map((item) => {
              const Icon =
                item.icon === 'star'
                  ? TRUST_ICONS.star
                  : item.icon === 'users'
                  ? TRUST_ICONS.users
                  : TRUST_ICONS.shield;
              return (
                <li key={item.text} className="inline-flex items-center gap-1.5">
                  <Icon size={15} className="text-accent" />
                  {item.text}
                </li>
              );
            })}
          </ul>
        </div>

        <HeroCourseStack availability={availability} />
      </div>
    </section>
  );
}

/**
 * Stair-step deck of career-track entry points. Each card is tilted/offset
 * at md+ to feel dealt rather than gridded. The featured card (NCLEX-RN)
 * sits straight to anchor the rhythm. Hover snaps the card to neutral and
 * adds a blue glow.
 */
function HeroCourseStack({ availability }: { readonly availability: ServiceAvailability }) {
  return (
    <div className="relative animate-in-up [animation-delay:120ms]">
      {/* Cyan halo behind the stack */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-8 -z-10"
        style={{
          background:
            'radial-gradient(50% 50% at 50% 50%, color-mix(in oklch, var(--accent) 12%, transparent), transparent 65%)',
        }}
      />

      {/* Eyebrow above the stack — small instrument label */}
      <div className="mb-4 flex items-center gap-2 font-mono text-[0.75rem] uppercase tracking-[0.18em] text-muted-foreground">
        <span className="relative inline-flex h-1.5 w-1.5">
          <span className="absolute inset-0 animate-ping rounded-full bg-accent/60" />
          <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-accent" />
        </span>
        Choose your track
      </div>

      <ul className="relative space-y-3">
        {TRACKS.filter((track) => !availability.isHiddenServicePath(track.href)).map((track) => (
          <li key={track.code} className={cn('relative', track.tilt)}>
            <Link
              href={track.href}
              className={cn(
                'group relative flex items-center gap-3 rounded-2xl border border-border bg-card/80 px-4 py-4 backdrop-blur-sm transition-all duration-300 sm:gap-4 sm:px-5',
                'hover:-translate-y-1 hover:rotate-0 hover:border-accent/45 hover:bg-card hover:shadow-glow',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                track.featured &&
                  'border-accent/45 bg-card shadow-glow md:scale-[1.04] md:py-5',
              )}
            >
              <span
                className={cn(
                  // Allow the chip text to wrap to two lines (e.g. "NURSE / PRACTITIONER")
                  // at the smallest widths instead of pushing the title off-screen.
                  'max-w-[7.5rem] shrink-0 break-words font-mono text-[0.7rem] font-semibold uppercase leading-tight tracking-[0.16em] sm:max-w-none sm:text-[0.75rem] sm:tracking-[0.18em]',
                  track.featured ? 'text-accent' : 'text-muted-foreground group-hover:text-accent',
                )}
              >
                {track.code}
              </span>
              <div className="min-w-0 flex-1">
                <div
                  className={cn(
                    'truncate font-display leading-tight tracking-tight sm:whitespace-normal',
                    track.featured ? 'text-lg sm:text-xl md:text-2xl' : 'text-base sm:text-lg',
                  )}
                >
                  {track.title}
                </div>
                <div className="truncate font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground sm:text-[0.75rem]">
                  {trackMeta(track, availability)}
                </div>
              </div>
              <ChevronRight
                size={18}
                className="shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-accent"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
