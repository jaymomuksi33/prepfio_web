const LOGOS = [
  { name: 'Chamberlain', sub: 'Nursing' },
  { name: 'Johns Hopkins', sub: 'School of Nursing' },
  { name: 'Duke', sub: 'BSN Program' },
  { name: 'UT Austin', sub: 'Nursing' },
  { name: 'UCLA', sub: 'Nursing' },
  { name: 'NYU Meyers', sub: 'Nursing' },
] as const;

export function LogosStrip() {
  return (
    <section className="py-12">
      <div className="container space-y-6">
        <p className="text-center font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
          Trusted by students from programs across the US
        </p>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 md:grid-cols-6">
          {LOGOS.map((l) => (
            <li
              key={l.name}
              className="flex flex-col items-center gap-0.5 text-center text-ink-soft"
            >
              <span className="font-display text-xl tracking-tight">{l.name}</span>
              <span className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                {l.sub}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
