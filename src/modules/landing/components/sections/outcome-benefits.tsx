import { Briefcase, CircleDollarSign, ShieldCheck, Timer } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { fetchOutcomesSection } from '@/modules/sections/lib/api-client';
import type { OutcomeIcon } from '@/modules/sections/types';

/**
 * Block 6 (per landing-page-blueprint.md) — Outcome-led benefits.
 * Copy sourced from the `sections/outcomes` CMS singleton; the 2×2 card layout
 * and big serif pull-stat stay in code. Icon keys map to lucide here.
 */
const OUTCOME_ICONS: Record<OutcomeIcon, LucideIcon> = {
  dollar: CircleDollarSign,
  timer: Timer,
  shield: ShieldCheck,
  briefcase: Briefcase,
};

export async function OutcomeBenefits() {
  const content = await fetchOutcomesSection();

  return (
    <section className="section" aria-labelledby="outcome-benefits-title">
      <div className="container space-y-12">
        <header className="space-y-3 text-center">
          <span className="eyebrow">{content.eyebrow}</span>
          <h2 id="outcome-benefits-title" className="display-h2 mx-auto max-w-3xl">
            {content.headline}{' '}
            <span className="display-accent">{content.headlineAccent}</span>
          </h2>
          <p className="lead mx-auto text-center">{content.lead}</p>
        </header>

        <ul className="grid gap-5 md:grid-cols-2">
          {content.items.map((item, i) => {
            const Icon = OUTCOME_ICONS[item.icon];
            return (
              <li
                key={item.headline}
                className="group relative isolate flex flex-col gap-5 overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl md:p-9"
              >
                {/* gradient halo */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -z-10"
                  style={{
                    background:
                      'radial-gradient(60% 60% at 80% 0%, color-mix(in oklch, var(--accent) 14%, transparent), transparent 70%)',
                  }}
                />

                <div className="flex items-start justify-between gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-soft text-accent-soft-foreground transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                    <Icon size={20} aria-hidden />
                  </span>
                  <span className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
                    Outcome {String(i + 1).padStart(2, '0')} / 04
                  </span>
                </div>

                {/* big pull-stat — the visual anchor */}
                <div>
                  <p
                    className="font-serif font-semibold leading-none tracking-tighter tabular-nums text-accent"
                    style={{ fontSize: 'clamp(3rem, 6vw, 4.5rem)' }}
                  >
                    {item.stat}
                  </p>
                  <p className="mt-2 font-mono text-[0.7rem] uppercase tracking-widest text-ink-soft">
                    {item.statLabel}
                  </p>
                </div>

                <div className="space-y-2 border-t border-border/60 pt-5">
                  <h3 className="font-display text-2xl leading-tight tracking-tight">{item.headline}</h3>
                  <p className="text-base leading-relaxed text-ink-soft">{item.body}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
