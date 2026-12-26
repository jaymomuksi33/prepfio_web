'use client';

import { useState } from 'react';
import { MapPin, GraduationCap, Trophy } from 'lucide-react';
import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import { cn } from '@/modules/core/lib/cn';
import type {
  CourseSchoolCutoff,
  CourseSchoolCutoffSection,
  CourseSchoolTier,
} from '@/modules/courses/types';

interface CourseSchoolCutoffExplorerProps {
  readonly section: CourseSchoolCutoffSection;
}

const TIER_COPY: Record<
  CourseSchoolTier,
  { readonly label: string; readonly tone: string }
> = {
  'ultra-competitive': {
    label: 'Ultra-competitive',
    tone: 'border-destructive/40 bg-destructive/10 text-destructive',
  },
  reach: {
    label: 'Reach',
    tone: 'border-warning/40 bg-warning/10 text-warning-text',
  },
  target: {
    label: 'Target',
    tone: 'border-success/40 bg-success/10 text-success-text',
  },
  safety: {
    label: 'Safety',
    tone: 'border-accent/40 bg-accent-soft/40 text-accent',
  },
};

/**
 * TEAS 7's signature section — a scannable list of major BSN / ABSN
 * programs with their published TEAS minimum cutoffs, sorted from
 * ultra-competitive down to safety. Selecting a school expands a detail
 * panel beneath the list with the optional context note (e.g. "weights
 * Reading and Science equally" or "uses composite, not section, cutoff").
 *
 * Design intent: the score IS the story. Each row anchors on the big
 * cutoff number (left), school + program (middle), and tier badge
 * (right). The visitor instantly sees "where does an 84 get me?" without
 * needing a calculator — the cutoffs form a visual gradient.
 *
 * Layout intent: vertical list (not a grid like HESI's subject matrix) —
 * the comparison axis is the cutoff number, which reads best in a
 * scannable column. Distinct from HESI's 4×2 grid layout so the two
 * pages don't feel templated.
 */
export function CourseSchoolCutoffExplorer({
  section,
}: CourseSchoolCutoffExplorerProps) {
  const initialId = section.schools[0]?.id;
  const [activeId, setActiveId] = useState<string | undefined>(initialId);
  if (!initialId) return null;
  const activeSchool =
    section.schools.find((s) => s.id === activeId) ?? section.schools[0];

  const cutoffSuffix = section.cutoffSuffix ?? '';

  return (
    <section className="section relative isolate overflow-hidden">
      {/* Atmospheric backdrop — violet wash via the tinted --accent-soft. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(40% 60% at 100% 0%, color-mix(in oklch, var(--accent-soft) 55%, transparent), transparent), radial-gradient(55% 70% at 0% 100%, color-mix(in oklch, var(--accent-soft) 40%, transparent), transparent)',
        }}
      />

      <div className="container space-y-10">
        <header className="space-y-3 text-center">
          {section.eyebrow ? (
            <span className="eyebrow">{section.eyebrow}</span>
          ) : null}
          <h2 className="display-h2 mx-auto max-w-3xl">
            {section.headline}
            {section.headlineAccent ? (
              <>
                {' '}
                <span className="display-accent">
                  {section.headlineAccent}
                </span>
              </>
            ) : null}
            {section.headlineSuffix ? <> {section.headlineSuffix}</> : null}
          </h2>
          {section.subline ? (
            <p className="lead mx-auto text-center max-w-2xl">
              {section.subline}
            </p>
          ) : null}
        </header>

        <BaseTabs.Root
          value={activeId}
          onValueChange={(value) =>
            setActiveId(typeof value === 'string' ? value : initialId)
          }
          className="mx-auto max-w-4xl space-y-5"
        >
          {/* Scrollable cutoff list — vertical, sorted in data order. */}
          <BaseTabs.List
            aria-label="BSN and ABSN programs"
            className="flex flex-col gap-2"
          >
            {section.schools.map((school) => (
              <SchoolRow
                key={school.id}
                school={school}
                cutoffSuffix={cutoffSuffix}
                isActive={school.id === activeSchool?.id}
              />
            ))}
          </BaseTabs.List>

          {activeSchool ? (
            <BaseTabs.Panel
              value={activeSchool.id}
              keepMounted={false}
              className="rounded-3xl border border-accent/30 bg-card p-6 shadow-sm md:p-7"
            >
              <SchoolDetailPanel
                school={activeSchool}
                cutoffSuffix={cutoffSuffix}
              />
            </BaseTabs.Panel>
          ) : null}
        </BaseTabs.Root>
      </div>
    </section>
  );
}

interface SchoolRowProps {
  readonly school: CourseSchoolCutoff;
  readonly cutoffSuffix: string;
  readonly isActive: boolean;
}

/**
 * Single school row. Big cutoff number on the left, school + program in
 * the middle, tier badge on the right. The cutoff number IS the visual
 * anchor — it's typographic, large, and tinted with the accent.
 */
function SchoolRow({ school, cutoffSuffix, isActive }: SchoolRowProps) {
  const tier = TIER_COPY[school.tier];
  return (
    <BaseTabs.Tab
      value={school.id}
      className={cn(
        'group grid w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-5 sm:px-5 sm:py-4',
        'grid-cols-[auto_1fr_auto]',
        isActive
          ? 'border-accent/60 bg-accent-soft/30 shadow-sm'
          : 'border-border bg-card hover:border-accent/30 hover:bg-bg-tint/30',
      )}
    >
      {/* Cutoff numeric anchor — a band label (e.g. "70–78%") overrides the number. */}
      <div className="flex items-baseline gap-0.5">
        <span
          className={cn(
            'font-display leading-none tracking-tight tabular-nums',
            school.cutoffLabel ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl',
            isActive ? 'text-accent' : 'text-foreground',
          )}
        >
          {school.cutoffLabel ?? school.cutoff}
        </span>
        {school.cutoffLabel ? null : (
          <span className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
            {cutoffSuffix}
          </span>
        )}
      </div>

      {/* School + program block. */}
      <div className="min-w-0 space-y-0.5">
        <p className="truncate font-display text-base leading-tight tracking-tight">
          {school.school}
        </p>
        <p className="flex flex-wrap items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
          <span>{school.programLabel}</span>
          {school.location ? (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin size={10} aria-hidden="true" />
                {school.location}
              </span>
            </>
          ) : null}
        </p>
      </div>

      {/* Tier badge. */}
      <span
        className={cn(
          'hidden shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-widest sm:inline-flex',
          tier.tone,
        )}
      >
        {tier.label}
      </span>
    </BaseTabs.Tab>
  );
}

interface SchoolDetailPanelProps {
  readonly school: CourseSchoolCutoff;
  readonly cutoffSuffix: string;
}

function SchoolDetailPanel({
  school,
  cutoffSuffix,
}: SchoolDetailPanelProps) {
  const tier = TIER_COPY[school.tier];
  return (
    <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-start md:gap-8">
      <div className="space-y-3">
        <header className="space-y-1">
          <p className="flex items-center gap-2 font-display text-xl leading-tight tracking-tight">
            <GraduationCap
              size={20}
              aria-hidden="true"
              className="shrink-0 text-accent"
            />
            {school.school}
          </p>
          <p className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
            {school.location ? `${school.programLabel} · ${school.location}` : school.programLabel}
          </p>
        </header>
        {school.note ? (
          <p className="text-sm leading-relaxed text-ink-soft">
            {school.note}
          </p>
        ) : (
          <p className="text-sm leading-relaxed text-muted-foreground">
            Published TEAS composite cutoff for the most recent admission
            cycle. Check the program page for any subject-level minimums
            on top of the composite.
          </p>
        )}
      </div>

      <div className="flex flex-col items-start gap-3 md:items-end">
        <div className="rounded-2xl border border-accent/30 bg-bg-tint/40 px-4 py-3">
          <p className="flex items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
            <Trophy size={11} aria-hidden="true" className="text-accent" />
            Cutoff
          </p>
          <p className="mt-1 font-display text-3xl leading-none tracking-tight text-accent tabular-nums">
            {school.cutoffLabel ?? school.cutoff}
            {school.cutoffLabel ? null : (
              <span className="ml-0.5 align-baseline font-mono text-base text-muted-foreground">
                {cutoffSuffix}
              </span>
            )}
          </p>
        </div>
        <span
          className={cn(
            'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-widest',
            tier.tone,
          )}
        >
          {tier.label}
        </span>
      </div>
    </div>
  );
}
