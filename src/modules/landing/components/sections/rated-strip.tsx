import { Star } from 'lucide-react';

const LOGOS = ['Trustpilot', 'Google', 'App Store', 'G2'] as const;

export function RatedStrip() {
  return (
    <section className="border-y border-border bg-bg-tint/60">
      <div className="container flex flex-col items-center justify-between gap-6 py-8 md:flex-row">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 text-success">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={20} fill="currentColor" strokeWidth={0} />
            ))}
          </div>
          <div>
            <p className="text-sm">
              Rated <strong className="font-display text-lg tracking-tight">4.9 / 5</strong> —
              Excellent
            </p>
            <p className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
              Based on 3,284 verified student reviews
            </p>
          </div>
        </div>
        <ul className="flex flex-wrap items-center gap-x-7 gap-y-2 font-display text-lg tracking-tight text-ink-soft">
          {LOGOS.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
