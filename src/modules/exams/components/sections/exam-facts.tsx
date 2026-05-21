interface Fact {
  readonly label: string;
  readonly value: string;
}

interface ExamFactsProps {
  readonly facts: readonly Fact[];
}

export function ExamFacts({ facts }: ExamFactsProps) {
  return (
    <section className="section">
      <div className="container">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f) => (
            <li
              key={f.label}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <p className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                {f.label}
              </p>
              <p className="mt-2 font-display text-3xl leading-none tracking-tight">{f.value}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
