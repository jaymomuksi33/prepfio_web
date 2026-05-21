/**
 * Block 3 (per landing-page-blueprint.md) — Problem Statement.
 * Mirrors the reader's pain in their own voice so they think
 * "this page is for me." Sets up the rest of the page as the answer.
 *
 * Primary persona: NCLEX student. Other personas read this and self-identify
 * via the bullet variants — kept short to avoid diluting the NCLEX core.
 */

const PAIN_POINTS = [
  {
    label: 'Practice scores lie',
    body: 'You hit 90% on your review book. The real CAT shuts off at 75 questions and you still don’t know if you passed.',
  },
  {
    label: 'Content is stale',
    body: 'The NCLEX changed in 2023. Most question banks were last rewritten in 2018.',
  },
  {
    label: 'Time is finite',
    body: 'You work nights, raise a kid, or both. Twelve-week study plans aren’t real plans.',
  },
] as const;

export function ProblemStatement() {
  return (
    <section className="section section-tint" aria-labelledby="problem-statement-title">
      <div className="container max-w-5xl space-y-10">
        <header className="space-y-4 text-center">
          <span className="eyebrow">The gap nobody admits</span>
          <h2 id="problem-statement-title" className="display-h2 mx-auto max-w-3xl">
            You can pass every practice test{' '}
            <span className="display-accent">and still fail the NCLEX.</span>
          </h2>
          <p className="lead mx-auto text-center">
            73% of first-time test-takers pass. The other 27% used the same books, the same apps,
            the same 10-week plans. Test-day readiness isn&apos;t about how many questions
            you&apos;ve answered — it&apos;s about which ones, in what order, and whether anyone
            told you when to stop.
          </p>
        </header>

        <ul className="grid gap-4 md:grid-cols-3">
          {PAIN_POINTS.map((p) => (
            <li
              key={p.label}
              className="space-y-2 rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <p className="font-mono text-[0.75rem] uppercase tracking-[0.18em] text-accent">
                {p.label}
              </p>
              <p className="text-base leading-relaxed text-ink-soft md:text-md">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
