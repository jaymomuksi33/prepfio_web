'use client';

import { useId } from 'react';
import { cn } from '@/modules/core/lib/cn';
import {
  EXAM_FAMILY_LABEL,
  EXAM_FAMILY_ORDER,
  type ExamFamily,
} from '@/modules/pricing/types';

interface ExamPersonaPillsProps {
  readonly value: ExamFamily | null;
  readonly onChange: (next: ExamFamily | null) => void;
  readonly counts: Readonly<Record<ExamFamily, number>>;
}

/**
 * Radio-group of exam family filters. "All" deselects to null. Counts come
 * from the catalog so we can suppress families with zero courses (none today,
 * but defensive against future CMS reshuffles).
 */
export function ExamPersonaPills({ value, onChange, counts }: ExamPersonaPillsProps) {
  const groupId = useId();
  const visibleFamilies = EXAM_FAMILY_ORDER.filter((f) => (counts[f] ?? 0) > 0);

  return (
    <section className="container max-w-5xl pb-8 pt-12">
      <div className="space-y-4 text-center">
        <span className="font-mono text-[0.72rem] uppercase tracking-widest text-muted-foreground">
          I&apos;m prepping for
        </span>
        <div
          role="radiogroup"
          aria-labelledby={`${groupId}-label`}
          className="flex flex-wrap items-center justify-center gap-2"
        >
          <Pill
            selected={value === null}
            onClick={() => onChange(null)}
            count={Object.values(counts).reduce((a, b) => a + b, 0)}
          >
            All courses
          </Pill>
          {visibleFamilies.map((f) => (
            <Pill
              key={f}
              selected={value === f}
              onClick={() => onChange(f)}
              count={counts[f] ?? 0}
            >
              {EXAM_FAMILY_LABEL[f]}
            </Pill>
          ))}
        </div>
      </div>
    </section>
  );
}

interface PillProps {
  readonly selected: boolean;
  readonly onClick: () => void;
  readonly count: number;
  readonly children: React.ReactNode;
}

function Pill({ selected, onClick, count, children }: PillProps) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onClick}
      className={cn(
        'group inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        selected
          ? 'border-accent bg-accent text-accent-foreground shadow-glow'
          : 'border-border bg-card/60 text-ink-soft hover:border-foreground/40 hover:text-foreground',
      )}
    >
      <span>{children}</span>
      <span
        className={cn(
          'font-mono text-[0.7rem]',
          selected ? 'text-accent-foreground/80' : 'text-muted-foreground',
        )}
      >
        {count}
      </span>
    </button>
  );
}
