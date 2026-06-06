import type { CourseTestPlanSection } from '@/modules/courses/types';

interface CourseTestPlanCoverageProps {
  /** Test-plan coverage content from the course entry. */
  section: CourseTestPlanSection;
}

/**
 * Test-Plan Coverage — item counts per Client Needs category against the
 * official NCSBN weighting bands.
 *
 * Purpose: defuse the "you pad pharmacology because it's easy to write"
 * critique that most banks deserve. Showing the per-category item count next
 * to the official weight is a falsifiable proof of even coverage — concrete
 * enough to read as authoritative.
 *
 * Server component: pure content, no interactivity.
 */
export function CourseTestPlanCoverage({ section }: CourseTestPlanCoverageProps) {
  return (
    <section className="section section-tint">
      <div className="container max-w-4xl space-y-10">
        <header className="space-y-3 text-center">
          {section.eyebrow ? <span className="eyebrow">{section.eyebrow}</span> : null}
          <h2 className="display-h2 mx-auto max-w-3xl">
            {section.headline}
            {section.headlineAccent ? (
              <>
                {' '}
                <span className="display-accent">{section.headlineAccent}</span>
              </>
            ) : null}
            {section.headlineSuffix ? ` ${section.headlineSuffix}` : null}
          </h2>
          {section.subline ? (
            <p className="lead mx-auto text-center max-w-3xl">{section.subline}</p>
          ) : null}
        </header>

        <div className="overflow-x-auto rounded-3xl border border-border bg-card scroll-fade-x md:[mask-image:none]">
          <table className="w-full min-w-[480px] text-sm">
            <thead className="bg-bg-deep">
              <tr>
                <th
                  scope="col"
                  className="px-5 py-3 text-left font-display text-sm font-semibold tracking-tight"
                >
                  Client Needs category
                </th>
                <th
                  scope="col"
                  className="px-5 py-3 text-right font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground"
                >
                  NCSBN weight
                </th>
                <th
                  scope="col"
                  className="px-5 py-3 text-right font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground"
                >
                  Items in bank
                </th>
              </tr>
            </thead>
            <tbody>
              {section.rows.map((row, i) => (
                <tr
                  key={row.id}
                  className={`border-t border-border ${i % 2 === 0 ? 'bg-card' : 'bg-card/50'}`}
                >
                  <th
                    scope="row"
                    className="px-5 py-3 text-left text-sm font-medium text-foreground"
                  >
                    {row.category}
                  </th>
                  <td className="px-5 py-3 text-right font-mono text-xs text-ink-soft">
                    {row.weight}
                  </td>
                  <td className="px-5 py-3 text-right font-display text-sm tracking-tight text-accent">
                    {row.items}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {section.takeaway ? (
          <p className="mx-auto max-w-3xl text-center text-base font-medium leading-relaxed text-foreground md:text-md">
            {section.takeaway}
          </p>
        ) : null}
      </div>
    </section>
  );
}
