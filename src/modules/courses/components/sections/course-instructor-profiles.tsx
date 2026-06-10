import Image from 'next/image';
import { GraduationCap } from 'lucide-react';
import { isPlaceholderPhoto } from '@/modules/courses/lib/placeholder-photo';
import type { CourseInstructor, CourseSectionHeader } from '@/modules/courses/types';

interface CourseInstructorProfilesProps {
  instructors: readonly CourseInstructor[];
  /** CMS-driven section header — takes precedence over the legacy props below. */
  header?: CourseSectionHeader;
  headline?: string;
  subline?: string;
}

export function CourseInstructorProfiles({
  instructors,
  header,
  headline = 'Taught by clinicians, not test-prep generalists.',
  subline = 'Every video and rationale is authored by a board-certified nurse in the relevant specialty.',
}: CourseInstructorProfilesProps) {
  if (instructors.length === 0) return null;
  return (
    <section className="section">
      <div className="container space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">{header?.eyebrow ?? 'Instructors'}</span>
          <h2 className="display-h2 mx-auto max-w-3xl">{header?.headline ?? headline}</h2>
          <p className="lead mx-auto text-center">{header?.subline ?? subline}</p>
        </header>
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {instructors.map((inst) => (
            <li
              key={inst.id}
              className="group relative flex flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative h-44 w-full overflow-hidden rounded-2xl bg-bg-deep">
                {isPlaceholderPhoto(inst.photoSrc) ? (
                  // No real, person-specific photo yet — show a neutral faculty
                  // role illustration rather than a shared stock face that also
                  // appears as a "student" elsewhere on the site.
                  <div
                    aria-hidden="true"
                    className="grid h-full w-full place-items-center bg-accent-soft/40"
                  >
                    <GraduationCap
                      size={56}
                      strokeWidth={1.5}
                      className="text-accent/70"
                    />
                  </div>
                ) : (
                  <Image
                    src={inst.photoSrc}
                    alt={inst.name}
                    fill
                    sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-xl tracking-tight">{inst.name}</h3>
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  {inst.credentials}
                </p>
                <p className="text-sm text-muted-foreground">{inst.specialty}</p>
              </div>
              <p className="text-base text-ink-soft md:text-md">{inst.bio}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
