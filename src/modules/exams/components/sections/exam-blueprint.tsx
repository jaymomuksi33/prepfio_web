interface BlueprintSubcategory {
  readonly name: string;
  readonly weight: string;
}

interface BlueprintCategory {
  readonly name: string;
  readonly weight: string;
  readonly subcategories?: readonly BlueprintSubcategory[];
}

interface ExamBlueprintProps {
  readonly source: string;
  readonly headline: string;
  readonly subline?: string;
  readonly categories: readonly BlueprintCategory[];
}

/**
 * Renders the official exam blueprint — category weights as horizontal bars.
 * Bar width uses the high end of the weight range for visual proportionality.
 */
function parseWeightUpperBound(weight: string): number {
  const match = weight.match(/(\d+)\s*[-–]\s*(\d+)\s*%/);
  if (match) return Number(match[2]);
  const single = weight.match(/(\d+)/);
  return single ? Number(single[1]) : 0;
}

export function ExamBlueprint({ source, headline, subline, categories }: ExamBlueprintProps) {
  const maxWeight = Math.max(...categories.map((c) => parseWeightUpperBound(c.weight)));

  return (
    <section className="section">
      <div className="container space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">What&apos;s tested</span>
          <h2 className="display-h2 mx-auto max-w-3xl">{headline}</h2>
          {subline ? <p className="lead mx-auto text-center max-w-2xl">{subline}</p> : null}
          <p className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
            Source: {source}
          </p>
        </header>

        <ul className="mx-auto max-w-4xl space-y-5">
          {categories.map((cat) => {
            const upper = parseWeightUpperBound(cat.weight);
            const widthPct = maxWeight > 0 ? (upper / maxWeight) * 100 : 0;
            return (
              <li
                key={cat.name}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-display text-xl tracking-tight">{cat.name}</h3>
                  <span className="font-mono text-sm font-semibold text-accent">
                    {cat.weight}
                  </span>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full rounded-full bg-accent"
                    style={{ width: `${widthPct}%` }}
                    aria-hidden="true"
                  />
                </div>
                {cat.subcategories ? (
                  <ul className="mt-4 space-y-2 border-t border-border/60 pt-4 text-sm">
                    {cat.subcategories.map((sub) => (
                      <li
                        key={sub.name}
                        className="flex items-center justify-between gap-3 text-ink-soft"
                      >
                        <span>{sub.name}</span>
                        <span className="font-mono text-xs text-muted-foreground">
                          {sub.weight}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
