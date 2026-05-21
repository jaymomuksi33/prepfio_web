import Link from 'next/link';
import { ArrowRight, Pill, AlertTriangle } from 'lucide-react';
import type { DrugCardBannerBlock } from '../../types';
import { Button } from '@/modules/core/components/ui/button';
import { BannerShell } from './banner-shell';

/**
 * `DrugCardBanner` — Rx-pad-style drug reference.
 *
 * Visual identity: prescription-pad aesthetic — torn-top "header bar"
 * with drug name and class, two columns underneath for *Key teaching*
 * and *Watch for*. Mono labels in tracking-widest caps; body in
 * conversational size. Pill icon top-left.
 *
 * Designed so a reader can scan the card in under five seconds — the
 * way a real nurse scans a Rx label at handoff.
 */
export function DrugCardBanner({ block }: { block: DrugCardBannerBlock }) {
  return (
    <BannerShell tone="surface" className="!p-0" aria-label={`${block.drug} drug card`}>
      {/* Header — drug name + class */}
      <div className="border-b border-dashed border-border bg-bg-tint px-5 py-5 sm:px-7 md:px-9">
        <div className="flex items-start justify-between gap-6">
          <div className="space-y-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
              Drug card
            </p>
            <h3 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-medium leading-tight tracking-tight">
              {block.drug}
            </h3>
            <p className="font-mono text-xs uppercase tracking-widest text-ink-soft">
              {block.drugClass}
            </p>
          </div>
          <Pill
            size={36}
            aria-hidden="true"
            className="shrink-0 text-accent"
            style={{ transform: 'rotate(-25deg)' }}
          />
        </div>
      </div>

      <div className="space-y-6 p-5 sm:p-7 md:p-9">
        {/* Mechanism */}
        <div className="space-y-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-soft">
            Mechanism
          </p>
          <p className="text-[15px] leading-relaxed text-foreground/85">
            {block.mechanism}
          </p>
        </div>

        {/* Two-column body */}
        <div className="grid gap-7 md:grid-cols-2">
          <section>
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
              Key teaching
            </p>
            <ul className="space-y-2">
              {block.keyTeaching.map((item, i) => (
                <li
                  key={i}
                  className="grid grid-cols-[auto_1fr] gap-2 text-[14px] leading-relaxed text-foreground/85"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-px w-4 bg-accent"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <p className="mb-3 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-destructive">
              <AlertTriangle size={11} aria-hidden="true" />
              Watch for
            </p>
            <ul className="space-y-2">
              {block.watchFor.map((item, i) => (
                <li
                  key={i}
                  className="grid grid-cols-[auto_1fr] gap-2 text-[14px] leading-relaxed text-foreground/85"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-px w-4 bg-destructive"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <hr className="rule" />

        <Button asChild variant="ghost" size="md">
          <Link href={block.cta.href}>
            {block.cta.label}
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </BannerShell>
  );
}
