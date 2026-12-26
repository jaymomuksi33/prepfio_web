import {
  ArrowRight,
  BookOpen,
  PlayCircle,
  CircleCheck,
  Calendar,
} from 'lucide-react';
import { Button } from '@/modules/core/components/ui/button';
import type {
  CourseCurriculumGroupId,
  CourseCurriculumModule,
  CourseCurriculumSection,
} from '@/modules/courses/types';

interface TermMeta {
  readonly termLabel: string;
  readonly semester: string;
  readonly codePrefix: string;
  readonly codeStart: number;
}

/**
 * Each curriculum group is rendered as a real nursing-school "term
 * sheet" — the kind of paper course catalog students get at
 * registration. The meta values below carry the term label (Term One,
 * Term Two...), the semester banner (Fall · Y1, Spring · Y1, etc.),
 * and the course-code prefix (PRE-, NUR-2xx, NUR-3xx, NUR-4xx) that
 * mirrors how nursing programs actually number their courses.
 */
const TERM_META: Record<CourseCurriculumGroupId, TermMeta> = {
  prerequisites: {
    termLabel: 'Term one',
    semester: 'Fall · Year 1',
    codePrefix: 'PRE',
    codeStart: 101,
  },
  introductory: {
    termLabel: 'Term two',
    semester: 'Spring · Year 1',
    codePrefix: 'NUR',
    codeStart: 201,
  },
  core: {
    termLabel: 'Term three',
    semester: 'Junior year',
    codePrefix: 'NUR',
    codeStart: 301,
  },
  transition: {
    termLabel: 'Term four',
    semester: 'Senior year',
    codePrefix: 'NUR',
    codeStart: 401,
  },
};

interface CourseCurriculumNavigatorProps {
  readonly sections: readonly CourseCurriculumSection[];
}

/**
 * Curriculum navigator — the visitor's "what's covered?" answer
 * rendered as four stacked **academic term sheets**, modelled on the
 * paper course-catalog / registration forms nursing programs actually
 * issue. Each term sheet has:
 *
 *  - a top banner with the term label, semester, and module count
 *  - a tabular module listing with NUR-XXX course codes, content-
 *    density chips (videos + questions), and a status indicator
 *  - a footer with term totals and the bundle CTA
 *
 * The course-catalog metaphor matches nursing-school's identity — the
 * student is reading a curriculum block that looks like the
 * registration form they'll fill out next term. Distinct from any
 * competitor's "panel grid" pattern; price is not duplicated per
 * module (the pricing block below answers that question).
 */
export function CourseCurriculumNavigator({
  sections,
}: CourseCurriculumNavigatorProps) {
  if (sections.length === 0) return null;
  return (
    <section id="curriculum" className="section">
      <div className="container space-y-12">
        <header className="space-y-3 text-center">
          <span className="eyebrow inline-flex items-center gap-2">
            <Calendar size={11} aria-hidden="true" className="text-accent" />
            Course catalog · 4 terms
          </span>
          <h2 className="display-h2 mx-auto max-w-3xl">
            Your <span className="display-accent">complete</span>{' '}
            nursing-school catalog.
          </h2>
          <p className="lead mx-auto text-center max-w-2xl">
            Every nursing-school class your professor will assign, mapped to
            its term and content coverage. Term by term, NUR-101 to NUR-401.
          </p>
        </header>

        {/* Vertical stack of 4 term sheets — NOT a 2×2 panel grid. */}
        <div className="mx-auto max-w-5xl space-y-6">
          {sections.map((sec, index) => (
            <TermSheet
              key={sec.group}
              section={sec}
              termIndex={index}
              meta={TERM_META[sec.group]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface TermSheetProps {
  readonly section: CourseCurriculumSection;
  readonly termIndex: number;
  readonly meta: TermMeta;
}

/** Sum the videoCount of all modules in the section. Returns 0 if none. */
function sumVideos(section: CourseCurriculumSection): number {
  return section.modules.reduce((total, m) => total + (m.videoCount ?? 0), 0);
}

/** Sum the questionCount of all modules in the section. Returns 0 if none. */
function sumQuestions(section: CourseCurriculumSection): number {
  return section.modules.reduce(
    (total, m) => total + (m.questionCount ?? 0),
    0,
  );
}

/**
 * Single term sheet — institutional banner, tabular module listing,
 * term-total + bundle footer. Renders as one continuous "page" so the
 * course-catalog metaphor reads end-to-end on every term.
 */
function TermSheet({ section, termIndex, meta }: TermSheetProps) {
  const termNumber = String(termIndex + 1).padStart(2, '0');
  const videosTotal = sumVideos(section);
  const questionsTotal = sumQuestions(section);

  return (
    <article className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
      {/* Institutional top banner. */}
      <header className="flex flex-col gap-3 border-b-2 border-foreground/10 bg-bg-tint/40 px-5 py-4 sm:flex-row sm:items-end sm:justify-between sm:px-7">
        <div className="space-y-1">
          <p className="inline-flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.3em] text-accent">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            {meta.termLabel} · {termNumber}
          </p>
          <h3 className="font-display text-2xl leading-tight tracking-tight sm:text-3xl">
            {section.title}
          </h3>
          {section.description ? (
            <p className="text-sm leading-relaxed text-muted-foreground">
              {section.description}
            </p>
          ) : null}
        </div>
        <div className="flex flex-row gap-3 sm:flex-col sm:items-end sm:gap-1">
          <p className="font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
            {meta.semester}
          </p>
          <p className="font-mono text-[0.65rem] uppercase tracking-widest text-foreground">
            {section.modules.length} courses
          </p>
        </div>
      </header>

      {/* Module table — desktop layout. Hidden on mobile in favor of stacked rows. */}
      <div className="hidden md:block">
        <div className="grid grid-cols-[110px_1fr_auto_auto_auto] items-center gap-4 border-b border-border/60 bg-bg-tint/20 px-7 py-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
          <span>Code</span>
          <span>Course title</span>
          <span className="text-right">Videos</span>
          <span className="text-right">Ques.</span>
          <span className="text-right">Status</span>
        </div>
        <ul>
          {section.modules.map((m, i) => (
            <DesktopModuleRow
              key={m.id}
              module={m}
              code={`${meta.codePrefix}-${meta.codeStart + i}`}
              isLast={i === section.modules.length - 1}
            />
          ))}
        </ul>
      </div>

      {/* Module cards — mobile layout. Stacks vertically since 5-column
          tables don't fit on 390px viewports. */}
      <ul className="space-y-2 p-4 md:hidden">
        {section.modules.map((m, i) => (
          <MobileModuleCard
            key={m.id}
            module={m}
            code={`${meta.codePrefix}-${meta.codeStart + i}`}
          />
        ))}
      </ul>

      {/* Term-total + bundle CTA footer. */}
      <footer className="flex flex-col gap-3 border-t border-border bg-bg-tint/30 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[0.7rem] uppercase tracking-widest text-foreground">
          <span>Term total</span>
          {videosTotal > 0 ? (
            <span className="inline-flex items-center gap-1.5 text-accent">
              <PlayCircle size={11} strokeWidth={2} aria-hidden="true" />
              {videosTotal} videos
            </span>
          ) : null}
          {questionsTotal > 0 ? (
            <span className="inline-flex items-center gap-1.5 text-accent">
              <BookOpen size={11} strokeWidth={2} aria-hidden="true" />
              {questionsTotal} questions
            </span>
          ) : null}
        </div>
        {section.bundlePrice ? (
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-success/40 bg-success/10 px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-widest text-success-text">
              Save ${section.bundleSavings}
            </span>
            <Button variant="primary" asChild size="sm">
              <a href="#pricing">
                Bundle ${section.bundlePrice}
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </Button>
          </div>
        ) : null}
      </footer>
    </article>
  );
}

interface ModuleRowProps {
  readonly module: CourseCurriculumModule;
  readonly code: string;
  readonly isLast: boolean;
}

/**
 * Single desktop module row — table-row layout matching the catalog
 * column headers (Code · Title · Videos · Questions · Status).
 * Outcome-proof callout renders as a small second line under the title
 * when present (e.g. "+18% on first A&P midterm").
 */
function DesktopModuleRow({ module: m, code, isLast }: ModuleRowProps) {
  return (
    <li
      className={
        isLast
          ? 'grid grid-cols-[110px_1fr_auto_auto_auto] items-start gap-4 px-7 py-3 transition-colors hover:bg-bg-tint/30'
          : 'grid grid-cols-[110px_1fr_auto_auto_auto] items-start gap-4 border-b border-border/40 px-7 py-3 transition-colors hover:bg-bg-tint/30'
      }
    >
      <span className="font-mono text-[0.7rem] uppercase tracking-widest text-accent">
        {code}
      </span>
      <div>
        <p className="font-display text-base leading-tight tracking-tight">
          {m.name}
        </p>
        {m.outcomeProof ? (
          <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-[0.65rem] uppercase tracking-widest text-success-text">
            ↗ {m.outcomeProof}
          </p>
        ) : null}
      </div>
      <span className="font-mono text-[0.7rem] uppercase tracking-widest text-foreground tabular-nums text-right">
        {m.videoCount !== undefined && m.videoCount > 0 ? m.videoCount : '—'}
      </span>
      <span className="font-mono text-[0.7rem] uppercase tracking-widest text-foreground tabular-nums text-right">
        {m.questionCount !== undefined && m.questionCount > 0
          ? m.questionCount
          : '—'}
      </span>
      <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent-soft/40 px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-widest text-accent">
        <CircleCheck size={10} strokeWidth={2.5} aria-hidden="true" />
        Open
      </span>
    </li>
  );
}

interface MobileModuleCardProps {
  readonly module: CourseCurriculumModule;
  readonly code: string;
}

/**
 * Mobile module card — stacks course code chip, title, and content-
 * density chips vertically since 5-column tables don't fit on small
 * viewports.
 */
function MobileModuleCard({ module: m, code }: MobileModuleCardProps) {
  return (
    <article className="space-y-2 rounded-2xl border border-border bg-bg-tint/20 p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[0.65rem] uppercase tracking-widest text-accent">
          {code}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-accent/30 bg-accent-soft/40 px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-widest text-accent">
          <CircleCheck size={9} strokeWidth={2.5} aria-hidden="true" />
          Open
        </span>
      </div>
      <p className="font-display text-sm leading-tight tracking-tight">
        {m.name}
      </p>
      <div className="flex flex-wrap items-center gap-2 text-[0.65rem] font-mono uppercase tracking-widest text-foreground">
        {m.videoCount !== undefined && m.videoCount > 0 ? (
          <span className="inline-flex items-center gap-1">
            <PlayCircle
              size={10}
              strokeWidth={2}
              aria-hidden="true"
              className="text-accent"
            />
            {m.videoCount} videos
          </span>
        ) : null}
        {m.questionCount !== undefined && m.questionCount > 0 ? (
          <span className="inline-flex items-center gap-1">
            <BookOpen
              size={10}
              strokeWidth={2}
              aria-hidden="true"
              className="text-accent"
            />
            {m.questionCount} ques.
          </span>
        ) : null}
      </div>
      {m.outcomeProof ? (
        <p className="font-mono text-[0.6rem] uppercase tracking-widest text-success-text">
          ↗ {m.outcomeProof}
        </p>
      ) : null}
    </article>
  );
}
