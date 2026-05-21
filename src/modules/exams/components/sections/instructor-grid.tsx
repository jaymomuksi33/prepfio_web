import Image from 'next/image';
import type { CourseInstructor } from '@/modules/courses/types';

interface InstructorGridProps {
  readonly headline: string;
  readonly subline?: string;
  readonly instructors: readonly CourseInstructor[];
  /**
   * When true, the first instructor renders as a large "featured" card and
   * the rest fill a smaller grid. Use this when you want a named lead voice
   * for the exam (e.g. NCLEX content lead). Default: false (uniform grid).
   */
  readonly featureFirst?: boolean;
}

/**
 * Photo-forward instructor grid. Replaces `CourseInstructorProfiles` on exam
 * pages where the louder visual treatment matters more than verbose bio.
 *
 * `featureFirst` mode: 1 large card on the left (with bio) + smaller grid on
 * the right — gives the page a named authority figure without burying the
 * rest of the team.
 */
export function InstructorGrid({
  headline,
  subline,
  instructors,
  featureFirst = false,
}: InstructorGridProps) {
  if (featureFirst && instructors.length >= 2) {
    const [lead, ...rest] = instructors;
    return (
      <section className="section section-deep">
        <div className="container space-y-10">
          <header className="space-y-3 text-center">
            <span className="eyebrow">Who teaches this</span>
            <h2 className="display-h2 mx-auto max-w-3xl">{headline}</h2>
            {subline ? (
              <p className="lead mx-auto max-w-2xl text-center">{subline}</p>
            ) : null}
          </header>

          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-start">
            <FeaturedInstructor instructor={lead} />

            <ul className="grid gap-5 sm:grid-cols-2">
              {rest.map((i) => (
                <li key={i.id}>
                  <InstructorCompactCard instructor={i} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section section-deep">
      <div className="container space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">Who teaches this</span>
          <h2 className="display-h2 mx-auto max-w-3xl">{headline}</h2>
          {subline ? <p className="lead mx-auto max-w-2xl text-center">{subline}</p> : null}
        </header>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {instructors.map((i) => (
            <li key={i.id}>
              <InstructorCompactCard instructor={i} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function FeaturedInstructor({ instructor }: { instructor: CourseInstructor }) {
  const initials = instructor.name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <article className="overflow-hidden rounded-3xl border border-accent/30 bg-card shadow-md">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-bg-tint">
        {instructor.photoSrc ? (
          <Image
            src={instructor.photoSrc}
            alt={`${instructor.name}, ${instructor.specialty}`}
            fill
            sizes="(min-width: 1024px) 460px, (min-width: 640px) 50vw, 90vw"
            className="object-cover"
          />
        ) : (
          <div
            aria-hidden
            className="grid h-full w-full place-items-center"
            style={{
              background:
                'radial-gradient(80% 80% at 30% 20%, color-mix(in oklch, var(--accent-soft) 80%, transparent), transparent), var(--bg-tint)',
            }}
          >
            <span className="font-display text-8xl text-accent">{initials}</span>
          </div>
        )}
        <span className="absolute left-5 top-5 rounded-full bg-foreground/90 px-2.5 py-1 font-mono text-[0.75rem] uppercase tracking-widest text-background backdrop-blur-sm">
          Content lead
        </span>
      </div>
      <div className="space-y-3 p-7">
        <div>
          <p className="font-display text-2xl tracking-tight">{instructor.name}</p>
          <p className="font-mono text-[0.75rem] uppercase tracking-widest text-accent">
            {instructor.credentials}
          </p>
          <p className="mt-1 text-sm text-ink-soft">{instructor.specialty}</p>
        </div>
        <p className="text-sm leading-relaxed text-foreground">{instructor.bio}</p>
      </div>
    </article>
  );
}

function InstructorCompactCard({ instructor }: { instructor: CourseInstructor }) {
  const initials = instructor.name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div className="group flex flex-col items-center text-center">
      <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-border bg-bg-tint shadow-sm transition-transform group-hover:-translate-y-0.5">
        {instructor.photoSrc ? (
          <Image
            src={instructor.photoSrc}
            alt={`${instructor.name}, ${instructor.specialty}`}
            fill
            sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 80vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div
            aria-hidden
            className="grid h-full w-full place-items-center"
            style={{
              background:
                'radial-gradient(80% 80% at 30% 20%, color-mix(in oklch, var(--accent-soft) 80%, transparent), transparent), var(--bg-tint)',
            }}
          >
            <span className="font-display text-6xl text-accent">{initials}</span>
          </div>
        )}
      </div>
      <div className="mt-4 space-y-1">
        <p className="font-display text-lg leading-tight tracking-tight">{instructor.name}</p>
        <p className="text-sm text-ink-soft">{instructor.specialty}</p>
        <p className="font-mono text-[0.75rem] uppercase tracking-widest text-accent">
          {instructor.credentials}
        </p>
      </div>
    </div>
  );
}
