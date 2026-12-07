import { formatCount } from '../lib/format';
import type { LiveProgram } from '../types';

const LABEL = 'font-mono text-[0.75rem] uppercase tracking-[0.18em] text-muted-foreground';

function LiveDot() {
  return (
    <span className="relative inline-flex h-1.5 w-1.5" aria-hidden>
      <span className="absolute inset-0 animate-ping rounded-full bg-accent/60" />
      <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-accent" />
    </span>
  );
}

function Totals({ program }: { readonly program: LiveProgram }) {
  const totals = [
    ['Subjects', program.counts.subjects],
    ['Topics', program.counts.topics],
    ['Lessons', program.counts.lessons],
    ['Questions', program.counts.questions],
  ] as const;

  return (
    <dl className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
      {totals.map(([label, value]) => (
        <div key={label} className="space-y-0.5">
          <dt className={LABEL}>{label}</dt>
          <dd className="font-display text-2xl leading-none tracking-tight text-foreground">{formatCount(value)}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * What a program holds right now, straight from the PrepFio app: its sizes and, once students have used them, the
 * topics they study most. Compact enough for an exam card.
 */
export function LiveProgramFacts({ program }: { readonly program: LiveProgram }) {
  return (
    <div
      data-testid="live-program-facts"
      className="space-y-4 rounded-2xl border border-border/70 bg-card/60 p-4 sm:p-5"
    >
      <div className={`flex items-center gap-2 ${LABEL}`}>
        <LiveDot />
        Live in PrepFio now
      </div>
      <Totals program={program} />
      {program.top_topics.length > 0 ? (
        <div className="space-y-2">
          <p className={LABEL}>Most studied topics</p>
          <ul className="flex flex-wrap gap-1.5">
            {program.top_topics.map((topic) => (
              <li
                key={topic.slug}
                className="rounded-full border border-border/70 bg-background/40 px-2.5 py-1 text-xs text-foreground"
              >
                {topic.name}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

/**
 * The full picture of a live program for its course page: every subject with its size, then the five topics and the
 * five lessons students study most. Only what the app reports; a list students have not produced yet is left out.
 */
export function LiveCurriculumSection({ program }: { readonly program: LiveProgram }) {
  return (
    <section id="live-curriculum" data-testid="live-curriculum" className="section">
      <div className="container space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">What you can study today</span>
          <h2 className="display-h2 mx-auto max-w-3xl">
            {program.name} in PrepFio, <span className="display-accent">right now.</span>
          </h2>
          <p className="lead mx-auto text-center">
            This is what is open to students today — counted live from the PrepFio app, not from a brochure.
          </p>
        </header>

        <div className="rounded-3xl border border-border bg-card p-6 shadow-md md:p-8">
          <Totals program={program} />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-3 rounded-3xl border border-border bg-card p-6 md:p-8">
            <p className={LABEL}>Subjects</p>
            <ul className="divide-y divide-border/70">
              {program.subjects.map((subject) => (
                <li key={subject.slug} className="flex items-baseline justify-between gap-4 py-2.5">
                  <span className="text-sm font-medium text-foreground">{subject.name}</span>
                  <span className="shrink-0 font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                    {formatCount(subject.topics_count)} topics · {formatCount(subject.lessons_count)} lessons
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {program.top_topics.length > 0 || program.top_lessons.length > 0 ? (
            <div className="space-y-6 rounded-3xl border border-border bg-card p-6 md:p-8">
              {program.top_topics.length > 0 ? (
                <div className="space-y-3">
                  <p className={LABEL}>Most studied topics</p>
                  <ol className="space-y-3">
                    {program.top_topics.map((topic, index) => (
                      <li key={topic.slug} className="flex gap-3 text-sm">
                        <span className="w-4 shrink-0 font-mono text-[0.75rem] leading-5 text-accent">{index + 1}</span>
                        <span className="flex flex-col">
                          <span className="font-medium text-foreground">{topic.name}</span>
                          <span className="text-muted-foreground">{topic.subject}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}
              {program.top_lessons.length > 0 ? (
                <div className="space-y-3">
                  <p className={LABEL}>Most studied lessons</p>
                  <ol className="space-y-3">
                    {program.top_lessons.map((lesson, index) => (
                      <li key={lesson.slug} className="flex gap-3 text-sm">
                        <span className="w-4 shrink-0 font-mono text-[0.75rem] leading-5 text-accent">{index + 1}</span>
                        <span className="flex flex-col">
                          <span className="font-medium text-foreground">{lesson.title}</span>
                          <span className="text-muted-foreground">
                            {lesson.topic}
                            {lesson.estimated_minutes === null ? '' : ` · ${lesson.estimated_minutes} min`}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
