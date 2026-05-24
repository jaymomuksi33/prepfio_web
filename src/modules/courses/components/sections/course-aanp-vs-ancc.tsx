import type { CourseBoardComparator } from '@/modules/courses/types';

interface CourseAanpVsAnccProps {
  comparator: CourseBoardComparator;
}

export function CourseAanpVsAncc({ comparator: cmp }: CourseAanpVsAnccProps) {
  return (
    <section className="section section-tint">
      <div className="container max-w-5xl space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">Pick your board</span>
          <h2 className="display-h2 mx-auto max-w-3xl">{cmp.headline}</h2>
        </header>

        <div className="grid gap-5 md:grid-cols-[1fr_1fr_2fr] md:items-stretch">
          <div className="rounded-3xl border border-border bg-card p-7 shadow-sm">
            <p className="font-mono text-[0.75rem] uppercase tracking-widest text-accent">
              AANP
            </p>
            <h3 className="mt-2 font-display text-2xl tracking-tight">Clinical-heavy</h3>
            <p className="mt-2 text-base text-ink-soft md:text-md">
              Most clinic-bound NPs choose AANP. Faster pace, more direct patient care.
            </p>
          </div>
          <div className="rounded-3xl border border-border bg-card p-7 shadow-sm">
            <p className="font-mono text-[0.75rem] uppercase tracking-widest text-accent">
              ANCC
            </p>
            <h3 className="mt-2 font-display text-2xl tracking-tight">Broader scope</h3>
            <p className="mt-2 text-base text-ink-soft md:text-md">
              Mix of clinical, research, and professional issues. Required for academic and
              PMHNP roles.
            </p>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-border bg-card md:col-span-1 scroll-fade-x md:[mask-image:none]">
            <table className="w-full min-w-[480px] text-sm">
              <thead className="bg-bg-deep">
                <tr>
                  <th
                    scope="col"
                    className="w-1/3 px-4 py-3 text-left font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground"
                  >
                    Attribute
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-left font-display text-sm font-semibold tracking-tight"
                  >
                    AANP
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-left font-display text-sm font-semibold tracking-tight"
                  >
                    ANCC
                  </th>
                </tr>
              </thead>
              <tbody>
                {cmp.rows.map((r, i) => (
                  <tr
                    key={r.attribute}
                    className={`border-t border-border ${i % 2 === 0 ? 'bg-card' : 'bg-card/50'}`}
                  >
                    <th
                      scope="row"
                      className="px-4 py-3 text-left text-xs font-medium text-muted-foreground"
                    >
                      {r.attribute}
                    </th>
                    <td className="px-4 py-3 text-xs">{r.aanp}</td>
                    <td className="px-4 py-3 text-xs">{r.ancc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
