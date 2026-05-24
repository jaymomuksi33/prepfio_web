import { PlayCircle, BookOpen, ClipboardCheck, CalendarRange } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type EventKind = 'locked' | 'flex';

interface CalendarEvent {
  /** Event start in 24-hour HH:MM. */
  readonly start: string;
  /** Event end in 24-hour HH:MM. */
  readonly end: string;
  readonly label: string;
  readonly kind: EventKind;
}

interface DaySchedule {
  readonly day: string;
  readonly events: readonly CalendarEvent[];
}

/**
 * The visualised week. Each day mixes locked nursing-school
 * commitments (clinicals, lectures, labs) with Testavia study slots
 * (accent-colored). The point isn't perfect realism — it's showing
 * the visitor that self-paced fits *between* the locked blocks they
 * already have, not into another locked block they don't.
 */
const WEEK: readonly DaySchedule[] = [
  {
    day: 'Mon',
    events: [
      { start: '05:30', end: '06:00', label: '▶ Pharm video', kind: 'flex' },
      { start: '06:00', end: '15:00', label: 'Clinical · Med-Surg', kind: 'locked' },
      { start: '18:00', end: '18:30', label: '✓ Drill 20Q', kind: 'flex' },
      { start: '21:30', end: '22:00', label: '◇ Flashcards', kind: 'flex' },
    ],
  },
  {
    day: 'Tue',
    events: [
      { start: '06:00', end: '06:30', label: '▶ A&P video', kind: 'flex' },
      { start: '08:00', end: '11:00', label: 'Lecture · A&P', kind: 'locked' },
      { start: '13:00', end: '17:00', label: 'Lab · Skills', kind: 'locked' },
      { start: '19:30', end: '20:00', label: '✓ Drill 30Q', kind: 'flex' },
    ],
  },
  {
    day: 'Wed',
    events: [
      { start: '06:00', end: '15:00', label: 'Clinical · OB', kind: 'locked' },
      { start: '17:00', end: '17:20', label: '▶ Recap video', kind: 'flex' },
      { start: '19:00', end: '21:00', label: 'Lab · Pharm Calc', kind: 'locked' },
      { start: '21:00', end: '21:30', label: '◇ Review', kind: 'flex' },
    ],
  },
  {
    day: 'Thu',
    events: [
      { start: '05:30', end: '06:00', label: '▶ Concept video', kind: 'flex' },
      { start: '09:00', end: '12:00', label: 'Lecture · Med-Surg', kind: 'locked' },
      { start: '14:00', end: '17:00', label: 'Lab · Health Assess.', kind: 'locked' },
      { start: '20:00', end: '20:30', label: '✓ Drill 20Q', kind: 'flex' },
    ],
  },
  {
    day: 'Fri',
    events: [
      { start: '06:00', end: '15:00', label: 'Clinical · Mental Health', kind: 'locked' },
      { start: '17:00', end: '18:00', label: '✓ Mock exam', kind: 'flex' },
      { start: '21:00', end: '21:30', label: '◇ Flashcards', kind: 'flex' },
    ],
  },
];

/** Day timeline starts at 5am, ends at 11pm — 18-hour window. */
const DAY_START_HOUR = 5;
const DAY_END_HOUR = 23;

interface Callout {
  readonly icon: LucideIcon;
  readonly label: string;
  readonly description: string;
}

const CALLOUTS: readonly Callout[] = [
  {
    icon: PlayCircle,
    label: '5:30am pre-watch',
    description: 'Watch the 8–12-minute concept video the morning of clinical, lock it in before report.',
  },
  {
    icon: ClipboardCheck,
    label: 'Between-lab drills',
    description: 'Twenty NGN-style questions over a break or commute. Mobile-first; no laptop needed.',
  },
  {
    icon: BookOpen,
    label: 'Before-bed review',
    description: 'Spaced-repetition flashcards cap the day. Whatever you missed in lecture stays on rotation.',
  },
];

/**
 * Convert an HH:MM string into a fractional hour (e.g. "06:30" → 6.5).
 */
function timeToHour(time: string): number {
  const [hours, minutes] = time.split(':');
  return Number(hours ?? 0) + Number(minutes ?? 0) / 60;
}

/**
 * Compute the left/width percentage of an event within the 5am–11pm
 * day timeline. Clamps to the visible range so events that bleed
 * outside the window don't break layout.
 */
function eventPosition(event: CalendarEvent): { left: number; width: number } {
  const startHour = Math.max(
    DAY_START_HOUR,
    Math.min(DAY_END_HOUR, timeToHour(event.start)),
  );
  const endHour = Math.max(
    DAY_START_HOUR,
    Math.min(DAY_END_HOUR, timeToHour(event.end)),
  );
  const dayHours = DAY_END_HOUR - DAY_START_HOUR;
  return {
    left: ((startHour - DAY_START_HOUR) / dayHours) * 100,
    width: Math.max(2, ((endHour - startHour) / dayHours) * 100),
  };
}

/**
 * Nursing-School's bespoke "Self-paced advantage" section.
 *
 * Visual concept: rather than three abstract benefit cards, render an
 * actual nursing-student week as horizontal time-strips. Locked blocks
 * (clinical rotations, lectures, labs) render in muted card chrome;
 * Testavia study slots render in accent. The visualisation makes the
 * argument the section is actually making: the student's week is
 * *already* full of fixed-time commitments — self-paced means Testavia
 * fits into the gaps they have, not into another locked block.
 *
 * Three under-the-week callouts ground the visualisation in concrete
 * study patterns (5:30am pre-watch / between-lab drills / before-bed
 * review).
 *
 * Strongly distinct from the generic 3-card SelfPacedAdvantage shared
 * across other exam pages. Nursing-school is the page that most needs
 * to make this argument *visually* — and gets it.
 */
export function CourseNursingSelfPaced() {
  return (
    <section className="section section-tint relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(50% 60% at 0% 0%, color-mix(in oklch, var(--accent-soft) 50%, transparent), transparent), radial-gradient(50% 60% at 100% 100%, color-mix(in oklch, var(--accent-soft) 35%, transparent), transparent)',
        }}
      />

      <div className="container space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow inline-flex items-center gap-2">
            <CalendarRange
              size={11}
              aria-hidden="true"
              className="text-accent"
            />
            Nursing School · Self-paced
          </span>
          <h2 className="display-h2 mx-auto max-w-3xl">
            Built for the only schedule{' '}
            <span className="display-accent">you actually have.</span>
          </h2>
          <p className="lead mx-auto text-center max-w-2xl">
            Nursing school already locks your week. Self-paced means Testavia
            fits the gaps you have — not into another fixed-time cohort block
            you don&rsquo;t.
          </p>
        </header>

        {/* Week visualization. */}
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
          {/* Time-of-day axis header. */}
          <div className="hidden border-b border-border bg-bg-tint/40 px-5 py-2 md:block">
            <div className="grid grid-cols-[60px_1fr] items-center gap-4">
              <span className="font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground">
                Day
              </span>
              <div className="relative h-3">
                {['6 AM', '9 AM', '12 PM', '3 PM', '6 PM', '9 PM'].map(
                  (h, i) => (
                    <span
                      key={h}
                      className="absolute top-0 -translate-x-1/2 font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground"
                      style={{ left: `${(i + 1) * (100 / 7)}%` }}
                    >
                      {h}
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>

          {/* Day rows. */}
          <ul className="divide-y divide-border">
            {WEEK.map((schedule) => (
              <DayRow key={schedule.day} schedule={schedule} />
            ))}
          </ul>

          {/* Legend strip. */}
          <div className="flex flex-wrap items-center gap-4 border-t border-border bg-bg-tint/40 px-5 py-3">
            <div className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="block h-3 w-5 rounded-sm border border-foreground/20 bg-bg-deep"
              />
              <span className="font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground">
                Locked · clinical / lecture / lab
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="block h-3 w-5 rounded-sm bg-accent"
              />
              <span className="font-mono text-[0.6rem] uppercase tracking-widest text-accent">
                Flex · Testavia study slot
              </span>
            </div>
          </div>
        </div>

        {/* Three concrete-pattern callouts beneath the week. */}
        <ul className="mx-auto grid max-w-5xl gap-4 md:grid-cols-3 md:gap-5">
          {CALLOUTS.map((c) => (
            <li
              key={c.label}
              className="rounded-2xl border border-border bg-card p-5 shadow-sm"
            >
              <span
                aria-hidden="true"
                className="grid h-9 w-9 place-items-center rounded-xl bg-accent-soft text-accent"
              >
                <c.icon size={16} strokeWidth={2} />
              </span>
              <h3 className="mt-3 font-display text-base leading-tight tracking-tight">
                {c.label}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                {c.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

interface DayRowProps {
  readonly schedule: DaySchedule;
}

/**
 * Single day row — day label on the left, timeline strip on the right
 * with positioned event blocks. On mobile the strip falls back to a
 * vertical list since horizontal time-strips lose readability at
 * narrow widths.
 */
function DayRow({ schedule }: DayRowProps) {
  return (
    <li className="px-5 py-3">
      <div className="grid grid-cols-[60px_1fr] items-center gap-4">
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-foreground">
          {schedule.day}
        </span>

        {/* Desktop: horizontal positioned time-strip. */}
        <div className="relative hidden h-9 md:block">
          {/* Faint hour tick lines for visual rhythm. */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to right, transparent 0, transparent calc(100% / 18 - 1px), var(--border) calc(100% / 18 - 1px), var(--border) calc(100% / 18))',
            }}
          />
          {schedule.events.map((event, i) => {
            const { left, width } = eventPosition(event);
            return (
              <span
                key={i}
                className={
                  event.kind === 'flex'
                    ? 'absolute top-1 bottom-1 inline-flex items-center justify-start gap-1 overflow-hidden rounded-md bg-accent px-2 font-mono text-[0.65rem] uppercase tracking-widest text-background shadow-sm'
                    : 'absolute top-1 bottom-1 inline-flex items-center justify-start gap-1 overflow-hidden rounded-md border border-foreground/20 bg-bg-deep px-2 font-mono text-[0.65rem] uppercase tracking-widest text-foreground/80'
                }
                style={{ left: `${left}%`, width: `${width}%` }}
                title={`${event.start}–${event.end} · ${event.label}`}
              >
                <span className="truncate">{event.label}</span>
              </span>
            );
          })}
        </div>

        {/* Mobile: vertical event list. */}
        <ul className="space-y-1.5 md:hidden">
          {schedule.events.map((event, i) => (
            <li
              key={i}
              className={
                event.kind === 'flex'
                  ? 'flex items-center justify-between gap-2 rounded-md bg-accent px-2 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-background'
                  : 'flex items-center justify-between gap-2 rounded-md border border-foreground/15 bg-bg-deep px-2 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-foreground/80'
              }
            >
              <span className="truncate">{event.label}</span>
              <span className="shrink-0 opacity-60">
                {event.start}–{event.end}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
