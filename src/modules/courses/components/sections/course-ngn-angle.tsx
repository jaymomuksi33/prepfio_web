import type { CourseNgnAngleSection } from '@/modules/courses/types';

interface CourseNgnAngleProps {
  /** NGN-angle content from the course entry. */
  section: CourseNgnAngleSection;
}

/**
 * NGN Angle — NCLEX signature opener.
 *
 * Names the April-2023 Next Gen redesign out loud and tables all seven NGN
 * item types: what each one tests and the specific mistake students make on
 * it. The whole conversion thesis ("most prep is still preparing you for the
 * 2019 exam") lives here, so it sits high in the page ladder — the reader
 * meets the differentiator before any pricing or feature pitch.
 *
 * Server component: pure content, no interactivity.
 */
export function CourseNgnAngle({ section }: CourseNgnAngleProps) {
  return (
    <section className="section">
      <div className="container max-w-5xl space-y-10">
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

        {section.why ? (
          <p className="mx-auto max-w-3xl text-center text-base leading-relaxed text-ink-soft md:text-md">
            {section.why}
          </p>
        ) : null}

        <div className="overflow-x-auto rounded-3xl border border-border bg-card scroll-fade-x md:[mask-image:none]">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="bg-bg-deep">
              <tr>
                <th
                  scope="col"
                  className="px-4 py-3 text-left font-display text-sm font-semibold tracking-tight"
                >
                  Item type
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 text-left font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground"
                >
                  What it tests
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 text-left font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground"
                >
                  Where students fail
                </th>
              </tr>
            </thead>
            <tbody>
              {section.items.map((item, i) => (
                <tr
                  key={item.id}
                  className={`border-t border-border ${i % 2 === 0 ? 'bg-card' : 'bg-card/50'}`}
                >
                  <th
                    scope="row"
                    className="px-4 py-3 text-left font-display text-sm tracking-tight text-foreground"
                  >
                    {item.itemType}
                  </th>
                  <td className="px-4 py-3 text-xs text-foreground">{item.tests}</td>
                  <td className="px-4 py-3 text-xs text-ink-soft">{item.fail}</td>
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
