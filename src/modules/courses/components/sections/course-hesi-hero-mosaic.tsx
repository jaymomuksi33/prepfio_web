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

interface MosaicTile {
  readonly id: string;
  readonly icon: LucideIcon;
  readonly name: string;
  /** Tightening tag, mono-style — rendered under the name. */
  readonly meta: string;
}

const HESI_SUBJECT_TILES: readonly MosaicTile[] = [
  { id: 'math', icon: Calculator, name: 'Math', meta: '50 items' },
  { id: 'reading', icon: BookOpen, name: 'Reading', meta: '47 items' },
  { id: 'vocab', icon: Languages, name: 'Vocab', meta: '50 items' },
  { id: 'grammar', icon: PenLine, name: 'Grammar', meta: '50 items' },
  { id: 'biology', icon: Leaf, name: 'Biology', meta: '30 items' },
  { id: 'chemistry', icon: FlaskConical, name: 'Chemistry', meta: '30 items' },
  { id: 'anatomy', icon: HeartPulse, name: 'Anatomy + Phys.', meta: '30 items' },
  { id: 'physics', icon: Atom, name: 'Physics', meta: '25 items' },
];

/**
 * HESI A2's distinctive hero visual — the eight subjects as a staggered
 * 2-column brick mosaic. The "eight subjects" IS HESI's value prop, so
 * this visual treats the subject inventory as the editorial moment
 * instead of a generic student portrait.
 *
 * The right column is offset vertically by half a tile so the pattern
 * reads as a brick wall rather than a plain grid — distinct from the
 * NCLEX-RN portrait and the TEAS counter visuals. The "8 subjects"
 * badge anchors the top edge as the editorial label.
 */
export function CourseHesiHeroMosaic() {
  return (
    <div className="relative animate-in-up [animation-delay:120ms]">
      {/* Anchor badge — sits over the mosaic edge to brand the visual. */}
      <span className="absolute -top-3 left-4 z-10 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-card px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-widest text-foreground shadow-sm">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-accent"
        />
        All 8 subjects
      </span>

      {/* Atmospheric backdrop on the mosaic itself. */}
      <div className="relative grid grid-cols-2 gap-3 rounded-3xl border border-border bg-card/40 p-4 shadow-xl backdrop-blur-sm sm:p-5">
        {/* Soft halo behind tiles. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 rounded-3xl"
          style={{
            background:
              'radial-gradient(60% 50% at 25% 20%, color-mix(in oklch, var(--accent-soft) 80%, transparent), transparent), radial-gradient(50% 60% at 80% 80%, color-mix(in oklch, var(--accent-soft) 60%, transparent), transparent)',
          }}
        />

        {/* Two columns; right column offsets vertically so the tiles read
            as a brick wall instead of a clean grid. */}
        <ul className="space-y-3">
          {HESI_SUBJECT_TILES.filter((_, i) => i % 2 === 0).map((tile, i) => (
            <li
              key={tile.id}
              className="animate-in-up"
              style={{ animationDelay: `${160 + i * 80}ms` }}
            >
              <MosaicCell tile={tile} accented={i === 0} />
            </li>
          ))}
        </ul>
        <ul className="mt-8 space-y-3">
          {HESI_SUBJECT_TILES.filter((_, i) => i % 2 === 1).map((tile, i) => (
            <li
              key={tile.id}
              className="animate-in-up"
              style={{ animationDelay: `${200 + i * 80}ms` }}
            >
              <MosaicCell tile={tile} accented={i === 1} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

interface MosaicCellProps {
  readonly tile: MosaicTile;
  readonly accented: boolean;
}

/**
 * Single mosaic tile. The "accented" variant inverts to the accent fill —
 * one or two tiles per column carry it so the wall has chromatic weight
 * without every cell shouting.
 */
function MosaicCell({ tile, accented }: MosaicCellProps) {
  const Icon = tile.icon;
  if (accented) {
    return (
      <div className="flex items-center gap-3 rounded-2xl bg-accent px-3.5 py-3 text-background shadow-sm">
        <span
          aria-hidden="true"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-background/15 text-background"
        >
          <Icon size={18} strokeWidth={2} />
        </span>
        <div className="min-w-0 space-y-0.5">
          <p className="truncate font-display text-sm leading-tight tracking-tight">
            {tile.name}
          </p>
          <p className="truncate font-mono text-[0.65rem] uppercase tracking-widest text-background/80">
            {tile.meta}
          </p>
        </div>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-border bg-card px-3.5 py-3 shadow-sm">
      <span
        aria-hidden="true"
        className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent"
      >
        <Icon size={18} strokeWidth={2} />
      </span>
      <div className="min-w-0 space-y-0.5">
        <p className="truncate font-display text-sm leading-tight tracking-tight">
          {tile.name}
        </p>
        <p className="truncate font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
          {tile.meta}
        </p>
      </div>
    </div>
  );
}
