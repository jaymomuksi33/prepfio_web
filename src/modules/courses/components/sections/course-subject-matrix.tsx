'use client';

import { useState } from 'react';
import {
  Calculator,
  BookOpen,
  Languages,
  PenLine,
  Leaf,
  FlaskConical,
  HeartPulse,
  Atom,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import { cn } from '@/modules/core/lib/cn';
import type {
  CourseSubjectIcon,
  CourseSubjectMatrixSection,
  CourseSubjectMatrixSubject,
} from '@/modules/courses/types';

const ICONS: Record<CourseSubjectIcon, LucideIcon> = {
  math: Calculator,
  reading: BookOpen,
  vocab: Languages,
  grammar: PenLine,
  biology: Leaf,
  chemistry: FlaskConical,
  anatomy: HeartPulse,
  physics: Atom,
};

interface CourseSubjectMatrixProps {
  readonly section: CourseSubjectMatrixSection;
}

/**
 * HESI A2's signature section — the eight subjects as an interactive 4×2
 * grid (2×4 on mobile, 4×2 on desktop). Each tile is a Base UI Tabs.Tab;
 * selecting a subject expands the detail panel beneath the grid with
 * what's tested, question-count, video-hours, and the school-context hint.
 *
 * Design intent: the "eight subjects" IS HESI's distinctive value prop
 * vs. TEAS — making the grid the visual centerpiece (not a buried bullet
 * list) is the conversion lever. Competitors bury the subject list in
 * a long paragraph; we make the subject grid the moment the visitor
 * remembers.
 *
 * The Base UI `Tabs` primitive provides keyboard navigation, ARIA, and
 * focus management — the component supplies the layout and styling but
 * inherits accessibility from the primitive.
 */
export function CourseSubjectMatrix({ section }: CourseSubjectMatrixProps) {
  const initialId = section.subjects[0]?.id;
  const [activeId, setActiveId] = useState<string | undefined>(initialId);
  if (!initialId) return null;
  const activeSubject =
    section.subjects.find((s) => s.id === activeId) ?? section.subjects[0];
  if (!activeSubject) return null;

  return (
    <section className="section relative isolate overflow-hidden">
      {/* Atmospheric backdrop — slight emerald wash via the accent tint. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(55% 70% at 0% 0%, color-mix(in oklch, var(--accent-soft) 55%, transparent), transparent), radial-gradient(45% 60% at 100% 100%, color-mix(in oklch, var(--accent-soft) 40%, transparent), transparent)',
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
          className="mx-auto max-w-6xl space-y-6"
        >
          {/* 8-subject tile grid — the editorial moment. 2×4 mobile → 4×2 desktop. */}
          <BaseTabs.List
            aria-label="HESI A2 subjects"
            className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
          >
            {section.subjects.map((subject) => (
              <SubjectTile
                key={subject.id}
                subject={subject}
                isActive={subject.id === activeSubject.id}
              />
            ))}
          </BaseTabs.List>

          {/* Active-subject detail panel. Rendered once outside the tile loop
              for a single source of truth — Tab/Panel pairs only need their
              `value` props to align. */}
          <BaseTabs.Panel
            value={activeSubject.id}
            keepMounted={false}
            className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm"
          >
            <SubjectDetailPanel subject={activeSubject} />
          </BaseTabs.Panel>
        </BaseTabs.Root>
      </div>
    </section>
  );
}

interface SubjectTileProps {
  readonly subject: CourseSubjectMatrixSubject;
  readonly isActive: boolean;
}

/**
 * Single subject tile — icon-on-plate over name + meta tag. Active tile
 * shifts to the accent-soft background with a left-edge stripe so the
 * reader can scan the grid for "which one am I on" at a glance.
 */
function SubjectTile({ subject, isActive }: SubjectTileProps) {
  const Icon = ICONS[subject.icon];
  return (
    <BaseTabs.Tab
      value={subject.id}
      className={cn(
        'group relative flex flex-col items-start gap-3 overflow-hidden rounded-2xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-5',
        isActive
          ? 'border-accent/50 bg-accent-soft/40 shadow-sm'
          : 'border-border bg-card hover:border-accent/30 hover:bg-bg-tint/30',
      )}
    >
      {/* Active-state left stripe. */}
      <span
        aria-hidden="true"
        className={cn(
          'absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full transition-colors',
          isActive ? 'bg-accent' : 'bg-transparent',
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          'grid h-10 w-10 place-items-center rounded-xl border border-accent/25 transition-colors',
          isActive
            ? 'bg-accent text-background'
            : 'bg-accent-soft text-accent group-hover:bg-accent-soft/80',
        )}
      >
        <Icon size={20} strokeWidth={2} aria-hidden="true" />
      </span>
      <div className="space-y-1">
        <p className="font-display text-base leading-tight tracking-tight">
          {subject.name}
        </p>
        <p className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
          {subject.meta}
        </p>
      </div>
    </BaseTabs.Tab>
  );
}

interface SubjectDetailPanelProps {
  readonly subject: CourseSubjectMatrixSubject;
}

/**
 * Detail panel for the active subject — split layout with prose on the
 * left and a small stats column (questions, video hours, optional school
 * note) on the right. Stacks vertically on mobile.
 */
function SubjectDetailPanel({ subject }: SubjectDetailPanelProps) {
  const Icon = ICONS[subject.icon];
  return (
    <div className="grid gap-6 p-6 md:grid-cols-[1fr_220px] md:gap-10 md:p-8">
      <div className="space-y-4">
        <header className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-accent"
          >
            <Icon size={22} strokeWidth={2} />
          </span>
          <div>
            <h3 className="font-display text-xl leading-tight tracking-tight">
              {subject.name}
            </h3>
            <p className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
              {subject.meta}
            </p>
          </div>
        </header>
        <p className="text-base leading-relaxed text-ink-soft">
          {subject.tested}
        </p>
        {subject.schoolNote ? (
          <p className="inline-flex items-start gap-2.5 rounded-2xl border border-border bg-bg-tint/40 px-3.5 py-2.5 text-sm">
            <span
              aria-hidden="true"
              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
            />
            <span className="text-foreground">{subject.schoolNote}</span>
          </p>
        ) : null}
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
        <SubjectStat label="Questions" value={subject.questionCount} />
        <SubjectStat label="Video" value={subject.videoHours} />
      </div>
    </div>
  );
}

interface SubjectStatProps {
  readonly label: string;
  readonly value: string;
}

function SubjectStat({ label, value }: SubjectStatProps) {
  return (
    <div className="rounded-2xl border border-border bg-bg-tint/30 px-4 py-3">
      <div className="font-display text-2xl leading-none tracking-tight text-foreground">
        {value}
      </div>
      <div className="mt-1 font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
        {label}
      </div>
    </div>
  );
}
