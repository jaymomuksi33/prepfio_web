import {
  GraduationCap,
  Repeat,
  Globe2,
  Clock,
  Briefcase,
  Heart,
  ShieldCheck,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/modules/core/lib/cn';
import type {
  CourseWhoFor,
  CourseWhoForIcon,
  CourseWhoForPersona,
} from '@/modules/courses/types';

const ICONS: Record<CourseWhoForIcon, LucideIcon> = {
  graduate: GraduationCap,
  repeat: Repeat,
  globe: Globe2,
  clock: Clock,
  briefcase: Briefcase,
  heart: Heart,
  shield: ShieldCheck,
  sparkles: Sparkles,
};

interface CourseWhoForProps {
  readonly whoFor: CourseWhoFor;
}

/**
 * "Who is this for" persona grid — redesigned as a 2x2 set of editorial
 * profile cards, distinct from the WhyChoose 2x2 grid above it.
 *
 * Visual signature: a vertical accent stripe down the left edge of each
 * card (the "ID-badge" cue), a generous icon plate, persona title in display
 * type, and a bottom-pinned "Your match →" CTA that anchor-jumps to the
 * recommended tier in the pricing section. The whole card is the
 * affordance — clicking anywhere routes to the matching plan.
 *
 * Server-component-safe: no state, no `'use client'`.
 */
export function CourseWhoFor({ whoFor }: CourseWhoForProps) {
  const total = whoFor.personas.length;
  return (
    <section className="section relative isolate overflow-hidden">
      {/* Subtle backdrop — a single soft orb in the opposite corner from
          WhyChoose's so the two adjacent 2x2 sections don't read identically. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(45% 65% at 0% 100%, color-mix(in oklch, var(--accent-soft) 40%, transparent), transparent)',
        }}
      />

      <div className="container space-y-12">
        <header className="space-y-3 text-center">
          <span className="eyebrow">{whoFor.eyebrow}</span>
          <h2 className="display-h2 mx-auto max-w-3xl">
            {whoFor.headline}
            {whoFor.headlineAccent ? (
              <>
                {' '}
                <span className="display-accent">{whoFor.headlineAccent}</span>
              </>
            ) : null}
          </h2>
          {whoFor.subline ? (
            <p className="lead mx-auto text-center max-w-2xl">{whoFor.subline}</p>
          ) : null}
        </header>

        <ul className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
          {whoFor.personas.map((persona, index) => (
            <li key={persona.id}>
              <PersonaCard persona={persona} index={index} total={total} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

interface PersonaCardProps {
  readonly persona: CourseWhoForPersona;
  readonly index: number;
  readonly total: number;
}

/**
 * Single profile card. The whole card is a click target that anchor-jumps to
 * the matching tier (`#${recommendedTierId}`). Left-edge accent stripe is the
 * visual signature that differentiates this grid from WhyChoose's plate grid.
 */
function PersonaCard({ persona, index, total }: PersonaCardProps) {
  const Icon = ICONS[persona.icon];
  const label = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  return (
    <a
      href={`#${persona.recommendedTierId}`}
      className={cn(
        // Card frame — left padding extra to give the accent stripe room.
        'group relative flex h-full flex-col gap-5 overflow-hidden rounded-3xl border border-border bg-card pl-9 pr-8 pt-8 pb-7 shadow-sm',
        'transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-md',
        'md:pl-10',
      )}
    >
      {/* Left-edge accent stripe — the ID-badge signature. */}
      <span
        aria-hidden="true"
        className="absolute inset-y-5 left-3 w-[3px] rounded-full bg-accent/40 transition-colors group-hover:bg-accent md:inset-y-6"
      />

      <div className="flex items-start justify-between gap-3">
        {/* Icon plate — slightly different proportion from WhyChoose's so the
            two grids don't look like copies of each other. */}
        <span
          aria-hidden="true"
          className="grid h-12 w-12 place-items-center rounded-xl bg-accent-soft text-accent ring-1 ring-accent/20"
        >
          <Icon size={22} strokeWidth={2} />
        </span>
        <span className="font-mono text-[0.75rem] uppercase tracking-[0.3em] text-muted-foreground">
          Persona · {label}
        </span>
      </div>

      <div className="space-y-2">
        <h3 className="font-display text-xl leading-tight tracking-tight md:text-2xl">
          {persona.headline}
        </h3>
        <p className="text-base leading-relaxed text-ink-soft md:text-md md:text-[0.95rem]">
          {persona.description}
        </p>
      </div>

      {/* Bottom CTA — the actual click affordance is the whole card, but
          surfacing it here completes the "this profile → that plan" visual. */}
      <div className="mt-auto flex items-center justify-between gap-3 border-t border-border/60 pt-4">
        <div className="flex flex-col">
          <span className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
            Your match
          </span>
          <span className="font-display text-sm tracking-tight text-foreground">
            {persona.recommendedLabel.replace(/^Best fit:\s*/i, '')}
          </span>
        </div>
        <span
          aria-hidden="true"
          className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-2 text-accent transition-transform group-hover:translate-x-0.5"
        >
          <ArrowRight size={14} strokeWidth={2.25} />
        </span>
      </div>
    </a>
  );
}
