import Image from 'next/image';
import { Quote } from 'lucide-react';
import type { Course, CourseSlug } from '@/modules/courses/types';

interface TestimonialsSectionProps {
  readonly courses: readonly Course[];
}

/**
 * Six curated quotes, one per exam family except NCLEX which gets two
 * (RN + PN) because it's the headline product. Picked by family rather
 * than by course so the social proof reads "across the catalog," not
 * "everyone bought the most-popular plan."
 */
const FEATURED_SLUGS: readonly CourseSlug[] = [
  'teas-7',
  'nursing-school',
  'nclex-rn',
  'nclex-pn',
  'fnp',
  'ccrn',
];

const FAMILY_FOR_SLUG: Readonly<Record<CourseSlug, string>> = {
  'pre-nursing': 'Pre-Nursing',
  'teas-7': 'TEAS 7',
  'hesi-a2': 'HESI A2',
  'nursing-school': 'Nursing School',
  'nclex-rn': 'NCLEX-RN',
  'nclex-pn': 'NCLEX-PN',
  'nurse-practitioner': 'Nurse Practitioner',
  fnp: 'FNP boards',
  agnp: 'AGNP boards',
  pmhnp: 'PMHNP boards',
  ccrn: 'CCRN',
};

export function TestimonialsSection({ courses }: TestimonialsSectionProps) {
  const map = new Map<CourseSlug, Course>(courses.map((c) => [c.slug, c]));
  const testimonials = FEATURED_SLUGS.map((slug) => {
    const course = map.get(slug);
    if (!course) return null;
    return { slug, course };
  }).filter((t): t is { slug: CourseSlug; course: Course } => !!t);

  if (testimonials.length === 0) return null;

  return (
    <section className="section section-tint">
      <div className="container space-y-12">
        <header className="space-y-3 text-center">
          <span className="eyebrow">From the people who paid us</span>
          <h2 className="display-h2 mx-auto max-w-3xl">
            They didn&apos;t just pass.{' '}
            <span className="display-accent">They paid less to do it.</span>
          </h2>
          <p className="lead mx-auto text-center">
            Real students, real exams, real first-try scores. Pulled from the courses
            in the catalog above.
          </p>
        </header>

        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map(({ slug, course }) => (
            <TestimonialCard
              key={slug}
              course={course}
              familyLabel={FAMILY_FOR_SLUG[slug]}
            />
          ))}
        </ul>

        <p className="text-center font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
          Want more? Every course page has its own full case-study set with before/after scores.
        </p>
      </div>
    </section>
  );
}

interface TestimonialCardProps {
  readonly course: Course;
  readonly familyLabel: string;
}

function TestimonialCard({ course, familyLabel }: TestimonialCardProps) {
  const q = course.socialProof.featuredQuote;
  return (
    <li className="relative isolate flex h-full flex-col gap-5 overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md md:p-7">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="flex items-start justify-between gap-3">
        <Quote size={20} className="text-accent" aria-hidden="true" />
        <span className="rounded-full border border-border bg-bg-tint/60 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
          {familyLabel}
        </span>
      </div>

      <blockquote className="font-sans text-lg italic leading-snug text-foreground md:text-xl">
        &ldquo;{q.quote}&rdquo;
      </blockquote>

      <figcaption className="mt-auto flex items-center gap-3 border-t border-border/60 pt-4">
        <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-border bg-bg-tint">
          <Image
            src={q.photoSrc}
            alt={`${q.name} — student photo`}
            fill
            sizes="44px"
            className="object-cover"
          />
        </span>
        <span className="min-w-0 flex-1">
          <p className="truncate font-display text-base tracking-tight text-foreground">
            {q.name}
            {q.credentials ? (
              <span className="ml-1 text-sm text-ink-soft">{q.credentials}</span>
            ) : null}
          </p>
          <p className="truncate font-mono text-[0.65rem] uppercase tracking-widest text-success-text">
            {q.title}
          </p>
        </span>
      </figcaption>
    </li>
  );
}
