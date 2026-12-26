import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/modules/core/components/ui/avatar';
import { getInitials } from '@/modules/testimonials/lib/initials';
import { isPlaceholderPhoto } from '@/modules/courses/lib/placeholder-photo';
import type { CourseCaseStudy, CourseSectionHeader } from '@/modules/courses/types';

interface CourseBeforeAfterCaseStudiesProps {
  caseStudies: readonly CourseCaseStudy[];
  /** CMS-driven section header — takes precedence over the legacy props below. */
  header?: CourseSectionHeader;
  headline?: string;
  subline?: string;
}

export function CourseBeforeAfterCaseStudies({
  caseStudies,
  header,
  headline = 'Real students. Documented results.',
  subline = 'Not testimonials — actual diagnostic-to-real-exam score lifts.',
}: CourseBeforeAfterCaseStudiesProps) {
  if (caseStudies.length === 0) return null;
  return (
    <section className="section section-tint">
      <div className="container space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">{header?.eyebrow ?? 'Case studies'}</span>
          <h2 className="display-h2 mx-auto max-w-3xl">{header?.headline ?? headline}</h2>
          <p className="lead mx-auto text-center">{header?.subline ?? subline}</p>
        </header>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((c) => (
            <li
              key={c.id}
              className="flex flex-col gap-5 rounded-3xl border border-border bg-card p-7 shadow-sm"
            >
              <div className="flex items-center gap-3">
                {isPlaceholderPhoto(c.photoSrc) ? (
                  <Avatar className="size-12 shrink-0 border border-border">
                    <AvatarFallback className="bg-accent-soft font-display text-accent">
                      {getInitials(c.studentName)}
                    </AvatarFallback>
                  </Avatar>
                ) : (
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-bg-deep">
                    <Image
                      src={c.photoSrc}
                      alt={c.studentName}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                )}
                <div>
                  <p className="font-display text-base tracking-tight">{c.studentName}</p>
                  <p className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                    {c.weeks} weeks of prep
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-2xl bg-bg-deep px-4 py-3">
                <div className="text-center">
                  <div className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                    Before
                  </div>
                  <div className="mt-0.5 font-display text-lg leading-none tracking-tight text-ink-soft">
                    {c.beforeScore}
                  </div>
                </div>
                <ArrowRight size={16} className="text-accent" aria-hidden="true" />
                <div className="text-center">
                  <div className="font-mono text-[0.75rem] uppercase tracking-widest text-success-text">
                    After
                  </div>
                  <div className="mt-0.5 font-display text-lg leading-none tracking-tight text-success-text">
                    {c.afterScore}
                  </div>
                </div>
              </div>
              <blockquote className="text-sm leading-snug text-ink-soft">
                &ldquo;{c.quote}&rdquo;
              </blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
