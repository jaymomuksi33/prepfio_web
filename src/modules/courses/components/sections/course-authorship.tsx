import { Users, BookCheck, GitMerge, Activity } from 'lucide-react';
import type { CourseStat } from '@/modules/courses/types';

interface CourseAuthorshipProps {
  readonly eyebrow?: string;
  /** H2 text. Renders alongside `headlineAccent` (if set) styled with `display-accent`. */
  readonly headline?: string;
  readonly headlineAccent?: string;
  /** Optional text rendered after the accent. */
  readonly headlineSuffix?: string;
  readonly subline?: string;
  readonly stats?: readonly CourseStat[];
  readonly qcSteps?: readonly string[];
}

const DEFAULT_STATS: readonly CourseStat[] = [
  { value: '32', label: 'US-licensed RN + NP authors' },
  { value: '4-step', label: 'review on every question' },
  { value: '100%', label: 'aligned to April 2026 NCSBN plan' },
  { value: 'Quarterly', label: 'refresh — no stale items' },
];

const DEFAULT_QC: readonly string[] = [
  'Authored by a US-licensed RN or NP with clinical experience in the question domain.',
  'Reviewed by a second clinician for clinical accuracy and currency.',
  'Reviewed by an educator for NCSBN test-plan alignment and item-type fidelity.',
  'Final editorial pass for clarity, ambiguity-free wording, and rationale completeness.',
];

/**
 * Transparency on who writes questions and how they're reviewed. UWorld
 * publishes their "40+ authors" + QC process and it's one of their strongest
 * trust signals — buyers paying for medical content want to know it's not
 * AI-generated and not authored by a single overworked PhD. This block
 * answers that without us needing to publish every author.
 */
export function CourseAuthorship({
  eyebrow = 'Content authorship',
  headline = 'Who writes our',
  headlineAccent = 'questions?',
  headlineSuffix,
  subline = 'Not a content farm. Not an AI generator. Not a generalist test-prep team. Every question is written by a US-licensed clinician who has been on the other side of the bed.',
  stats = DEFAULT_STATS,
  qcSteps = DEFAULT_QC,
}: CourseAuthorshipProps) {
  return (
    <section className="section">
      <div className="container max-w-5xl space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="display-h2 mx-auto max-w-3xl">
            {headline}
            {headlineAccent ? (
              <>
                {' '}
                <span className="display-accent">{headlineAccent}</span>
              </>
            ) : null}
            {headlineSuffix ? <> {headlineSuffix}</> : null}
          </h2>
          <p className="lead mx-auto text-center max-w-2xl">{subline}</p>
        </header>

        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s, i) => {
            const Icon = [Users, BookCheck, GitMerge, Activity][i % 4];
            return (
              <li
                key={s.label}
                className="space-y-2 rounded-3xl border border-border bg-card p-5 shadow-sm"
              >
                <span
                  aria-hidden="true"
                  className="grid h-9 w-9 place-items-center rounded-xl bg-accent-soft text-accent"
                >
                  <Icon size={18} strokeWidth={2} />
                </span>
                <div className="font-display text-3xl leading-none tracking-tight text-foreground">
                  {s.value}
                </div>
                <div className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                  {s.label}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="rounded-3xl border border-border bg-card p-7 shadow-sm">
          <h3 className="font-display text-lg tracking-tight">
            The 4-step review every question goes through
          </h3>
          <ol className="mt-4 space-y-3 text-sm">
            {qcSteps.map((step, i) => (
              <li key={step} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent-soft font-mono text-[0.75rem] text-accent"
                >
                  {i + 1}
                </span>
                <span className="leading-relaxed text-foreground">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
