import type { CourseExamDifferentiator } from '@/modules/courses/types';

interface CourseRnVsPnExplainerProps {
  differentiator: CourseExamDifferentiator;
}

export function CourseRnVsPnExplainer({
  differentiator: diff,
}: CourseRnVsPnExplainerProps) {
  return (
    <section className="section">
      <div className="container max-w-5xl space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">Quick comparison</span>
          <h2 className="display-h2 mx-auto max-w-3xl">{diff.headline}</h2>
        </header>

        <div className="overflow-x-auto rounded-3xl border border-border bg-card shadow-sm scroll-fade-x md:[mask-image:none]">
          <table className="w-full min-w-[560px] text-sm">
            <thead className="bg-bg-deep">
              <tr>
                <th
                  scope="col"
                  className="w-1/3 px-5 py-4 text-left font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground"
                >
                  Attribute
                </th>
                <th
                  scope="col"
                  className="px-5 py-4 text-left font-display text-base font-semibold tracking-tight"
                >
                  {diff.examAName}
                </th>
                <th
                  scope="col"
                  className="px-5 py-4 text-left font-display text-base font-semibold tracking-tight"
                >
                  {diff.examBName}
                </th>
              </tr>
            </thead>
            <tbody>
              {diff.rows.map((r, i) => (
                <tr
                  key={r.attribute}
                  className={`border-t border-border ${i % 2 === 0 ? 'bg-card' : 'bg-card/50'}`}
                >
                  <th
                    scope="row"
                    className="px-5 py-3.5 text-left text-sm font-medium text-muted-foreground"
                  >
                    {r.attribute}
                  </th>
                  <td className="px-5 py-3.5 text-foreground">{r.examA}</td>
                  <td className="px-5 py-3.5 text-foreground">{r.examB}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
