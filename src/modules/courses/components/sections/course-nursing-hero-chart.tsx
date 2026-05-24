import { TrendingUp, GraduationCap } from 'lucide-react';

interface GpaPoint {
  readonly term: string;
  readonly gpa: number;
  readonly classHighlight: string;
  readonly testaviaActive: boolean;
}

/**
 * Synthetic GPA trajectory shown in the hero — 4 semesters from a 2.7
 * starting point up to a 3.8 senior-year exit. The "before" segment
 * (Fall Y1, Spring Y1) renders muted; the "with Testavia" segment
 * (Fall Y2, Spring Y2) renders in the accent palette so the lift is
 * the unmistakable narrative beat of the chart.
 */
const GPA_TRAJECTORY: readonly GpaPoint[] = [
  { term: 'Fall Y1', gpa: 2.7, classHighlight: 'Pharm C+', testaviaActive: false },
  { term: 'Spring Y1', gpa: 2.9, classHighlight: 'Med-Surg D', testaviaActive: false },
  { term: 'Fall Y2', gpa: 3.4, classHighlight: 'Pharm A', testaviaActive: true },
  { term: 'Spring Y2', gpa: 3.8, classHighlight: 'OB A-', testaviaActive: true },
];

const GPA_MIN = 2.5;
const GPA_MAX = 4.0;
const SVG_W = 320;
const SVG_H = 200;
const PADDING_X = 32;
const PADDING_Y = 24;

/**
 * Map a GPA value to its Y-coordinate inside the SVG viewport. Higher
 * GPA → smaller Y (top of the chart).
 */
function gpaToY(gpa: number): number {
  const clamped = Math.max(GPA_MIN, Math.min(GPA_MAX, gpa));
  const ratio = (clamped - GPA_MIN) / (GPA_MAX - GPA_MIN);
  return SVG_H - PADDING_Y - ratio * (SVG_H - PADDING_Y * 2);
}

/** Map a term index to its X-coordinate inside the SVG viewport. */
function termToX(index: number, total: number): number {
  const usableWidth = SVG_W - PADDING_X * 2;
  return PADDING_X + (usableWidth * index) / Math.max(total - 1, 1);
}

/**
 * Nursing School's distinctive hero visual — a GPA trajectory chart
 * across 4 semesters showing the lift from 2.7 (pre-Testavia) to 3.8
 * (with Testavia). The lift IS the value prop, so the chart is the
 * hero's editorial moment instead of a generic portrait.
 *
 * The line is split into two segments: the muted "before" segment for
 * Fall Y1 / Spring Y1, and the accent-tinted "with Testavia" segment
 * for Fall Y2 / Spring Y2. Each datapoint carries a class-grade
 * caption that grounds the abstract GPA number in a concrete subject.
 *
 * SVG is server-renderable — no client-side animation library needed.
 * Visual treatments (grid lines, area fill, milestone dots) are pure
 * SVG and CSS.
 */
export function CourseNursingHeroChart() {
  const points = GPA_TRAJECTORY;
  const total = points.length;

  // Pre-compute pixel positions for every datapoint.
  const positions = points.map((p, i) => ({
    ...p,
    x: termToX(i, total),
    y: gpaToY(p.gpa),
  }));

  // Find the split between before/after Testavia. Used to render the line
  // as two visually distinct segments with a connector through the boundary.
  const beforeIndex = positions.findIndex((p) => p.testaviaActive) - 1;
  const beforeSegment = positions.slice(0, beforeIndex + 2);
  const afterSegment = positions.slice(beforeIndex + 1);

  const beforePath = beforeSegment
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`)
    .join(' ');
  const afterPath = afterSegment
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`)
    .join(' ');

  // Build an area-fill polygon under the accent segment so the lift reads
  // as a region, not just a line.
  const areaPolygon = `${afterSegment
    .map((p) => `${p.x},${p.y}`)
    .join(' ')} ${afterSegment[afterSegment.length - 1]?.x ?? 0},${SVG_H - PADDING_Y} ${afterSegment[0]?.x ?? 0},${SVG_H - PADDING_Y}`;

  return (
    <div className="relative animate-in-up [animation-delay:120ms]">
      {/* Anchor badge — sits over the chart edge, branding the visual. */}
      <span className="absolute -top-3 left-4 z-10 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-card px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-widest text-foreground shadow-sm">
        <TrendingUp size={11} aria-hidden="true" className="text-accent" />
        Avg lift: +0.6 GPA / term
      </span>

      {/* Chart frame. */}
      <div className="relative overflow-hidden rounded-3xl border border-border bg-card/60 p-5 shadow-xl backdrop-blur-sm sm:p-6">
        {/* Atmospheric halo behind the chart. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(60% 50% at 70% 70%, color-mix(in oklch, var(--accent-soft) 75%, transparent), transparent), radial-gradient(50% 60% at 10% 20%, color-mix(in oklch, var(--accent-soft) 50%, transparent), transparent)',
          }}
        />

        {/* Chart title strip. */}
        <header className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-muted-foreground">
            <GraduationCap
              size={12}
              aria-hidden="true"
              className="text-accent"
            />
            GPA · 4 semesters
          </span>
          <span className="font-mono text-[0.6rem] uppercase tracking-widest text-accent">
            with · Testavia
          </span>
        </header>

        {/* SVG chart. */}
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          role="img"
          aria-label="GPA improvement across four semesters from 2.7 to 3.8 with Testavia"
          className="block h-auto w-full"
        >
          {/* Horizontal gridlines — 4 levels (2.5 / 3.0 / 3.5 / 4.0). */}
          {[2.5, 3.0, 3.5, 4.0].map((g) => {
            const y = gpaToY(g);
            return (
              <g key={g}>
                <line
                  x1={PADDING_X}
                  y1={y}
                  x2={SVG_W - PADDING_X}
                  y2={y}
                  stroke="color-mix(in oklch, var(--foreground) 8%, transparent)"
                  strokeWidth="1"
                  strokeDasharray="2 4"
                />
                <text
                  x={PADDING_X - 6}
                  y={y + 3}
                  textAnchor="end"
                  className="fill-muted-foreground font-mono text-[8px]"
                >
                  {g.toFixed(1)}
                </text>
              </g>
            );
          })}

          {/* Accent area fill under the "with Testavia" segment. */}
          <polygon
            points={areaPolygon}
            fill="color-mix(in oklch, var(--accent) 18%, transparent)"
          />

          {/* Before-Testavia line — muted. */}
          <path
            d={beforePath}
            fill="none"
            stroke="color-mix(in oklch, var(--foreground) 35%, transparent)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="4 3"
          />

          {/* With-Testavia line — accent, solid. */}
          <path
            d={afterPath}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Datapoint dots with halos. */}
          {positions.map((p, i) => (
            <g key={p.term}>
              {p.testaviaActive ? (
                <>
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r="9"
                    fill="color-mix(in oklch, var(--accent) 25%, transparent)"
                  />
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r="5"
                    fill="var(--accent)"
                    stroke="var(--background)"
                    strokeWidth="2"
                  />
                </>
              ) : (
                <circle
                  cx={p.x}
                  cy={p.y}
                  r="4"
                  fill="var(--card)"
                  stroke="color-mix(in oklch, var(--foreground) 35%, transparent)"
                  strokeWidth="2"
                />
              )}
              {/* GPA value labels next to dots. */}
              <text
                x={p.x}
                y={p.y - 12}
                textAnchor="middle"
                className={
                  p.testaviaActive
                    ? 'fill-foreground font-display text-[11px] font-medium'
                    : 'fill-muted-foreground font-display text-[10px]'
                }
              >
                {p.gpa.toFixed(1)}
              </text>
              {/* Term labels along the x axis. */}
              <text
                x={p.x}
                y={SVG_H - PADDING_Y / 2 + 4}
                textAnchor="middle"
                className="fill-muted-foreground font-mono text-[8px] uppercase tracking-widest"
                style={{ letterSpacing: '0.12em' }}
              >
                {i + 1}
              </text>
            </g>
          ))}
        </svg>

        {/* Per-semester class-grade chips. Two columns; first row is before
            Testavia (muted), second row is with Testavia (accent). */}
        <ul className="mt-4 grid grid-cols-2 gap-2.5">
          {positions.map((p) => (
            <li
              key={p.term}
              className={
                p.testaviaActive
                  ? 'flex items-center justify-between gap-2 rounded-2xl border border-accent/40 bg-accent-soft/40 px-3 py-2'
                  : 'flex items-center justify-between gap-2 rounded-2xl border border-border bg-bg-tint/30 px-3 py-2'
              }
            >
              <span
                className={
                  p.testaviaActive
                    ? 'font-mono text-[0.6rem] uppercase tracking-widest text-accent'
                    : 'font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground'
                }
              >
                {p.term}
              </span>
              <span
                className={
                  p.testaviaActive
                    ? 'font-display text-xs leading-none tracking-tight text-foreground'
                    : 'font-display text-xs leading-none tracking-tight text-foreground/70'
                }
              >
                {p.classHighlight}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
