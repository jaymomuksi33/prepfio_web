import { hashSlug } from './slug-hash';

/**
 * Cover-art palette. Two CSS variable refs per palette — used as the two
 * gradient stops. All vars come from `globals.css` so dark/light parity is
 * automatic. No hex, no oklch() inline.
 */
const PALETTES: readonly { readonly fromVar: string; readonly toVar: string }[] = [
  { fromVar: 'var(--primary)', toVar: 'var(--accent)' },
  { fromVar: 'var(--accent)', toVar: 'var(--accent-soft)' },
  { fromVar: 'var(--primary)', toVar: 'var(--accent-soft)' },
  { fromVar: 'var(--accent-soft)', toVar: 'var(--bg-deep)' },
  { fromVar: 'var(--success)', toVar: 'var(--primary)' },
  { fromVar: 'var(--warning)', toVar: 'var(--accent)' },
];

/**
 * Simple monoline glyphs (medical/learning vocabulary). Each glyph is a
 * stroke-based SVG path string drawn on a 200x200 canvas. Stroked, not
 * filled, so they sit cleanly over the gradient.
 */
const GLYPHS: readonly { readonly name: string; readonly path: string }[] = [
  // stethoscope
  {
    name: 'stethoscope',
    path: 'M60 50v40a30 30 0 0 0 60 0V50 M90 120v20a40 40 0 0 0 80 0v-10 a15 15 0 1 1 0-2',
  },
  // heartbeat / pulse
  {
    name: 'pulse',
    path: 'M30 110h35l12-30 18 60 18-40 12 10h45',
  },
  // brain (simplified)
  {
    name: 'brain',
    path: 'M70 70a25 25 0 0 1 30-20 25 25 0 0 1 30 20 v40 a25 25 0 0 1-30 20 25 25 0 0 1-30-20 z M100 50v90',
  },
  // book
  {
    name: 'book',
    path: 'M50 60 v90 L100 130 L150 150 V60 L100 80 Z M100 80 v50',
  },
  // checklist
  {
    name: 'checklist',
    path: 'M55 60h90 M55 100h90 M55 140h90 M40 60l5 5 8-10 M40 100l5 5 8-10 M40 140l5 5 8-10',
  },
  // capsule / pill
  {
    name: 'capsule',
    path: 'M55 95a25 25 0 0 1 25-25h60a25 25 0 0 1 0 50h-60a25 25 0 0 1-25-25z M105 70v50',
  },
  // chart / dial
  {
    name: 'chart',
    path: 'M40 140h120 M55 140V90 M85 140V60 M115 140V100 M145 140V70',
  },
  // syringe
  {
    name: 'syringe',
    path: 'M40 160 L100 100 M70 130 l30 30 M115 85 l-15-15 l30-30 l15 15 z M140 55 l15 15',
  },
];

export interface GeneratedCover {
  readonly fromVar: string;
  readonly toVar: string;
  readonly glyphPath: string;
  readonly glyphName: string;
}

/**
 * Deterministic cover-art selection. Hashes the slug and picks one palette
 * and one glyph. Stable across requests — same slug always gets the same
 * cover.
 *
 * @example
 *   const art = pickCoverArt('how-to-pass-nclex');
 *   // → { fromVar: 'var(--primary)', toVar: 'var(--accent)',
 *   //     glyphPath: '...', glyphName: 'stethoscope' }
 */
export function pickCoverArt(slug: string): GeneratedCover {
  const hash = hashSlug(slug);
  const palette = PALETTES[hash % PALETTES.length] ?? PALETTES[0];
  const glyph = GLYPHS[(hash >>> 8) % GLYPHS.length] ?? GLYPHS[0];
  if (!palette || !glyph) {
    // Defensive — PALETTES/GLYPHS are non-empty, so this is unreachable.
    // Falls back to the first entries to keep the return type concrete.
    return {
      fromVar: 'var(--primary)',
      toVar: 'var(--accent)',
      glyphPath: 'M0 0',
      glyphName: 'fallback',
    };
  }
  return {
    fromVar: palette.fromVar,
    toVar: palette.toVar,
    glyphPath: glyph.path,
    glyphName: glyph.name,
  };
}

/**
 * Author-avatar variant — uses the same palette table but no glyph; meant
 * to be rendered as a 2-letter initials block.
 *
 * @example
 *   pickAvatarPalette('mara-chen'); // → { fromVar, toVar }
 */
export function pickAvatarPalette(slug: string): {
  readonly fromVar: string;
  readonly toVar: string;
} {
  const hash = hashSlug(slug);
  const palette = PALETTES[hash % PALETTES.length] ?? PALETTES[0];
  if (!palette) return { fromVar: 'var(--primary)', toVar: 'var(--accent)' };
  return { fromVar: palette.fromVar, toVar: palette.toVar };
}

/**
 * Derive 1-2 initials from a person's display name. Used by the avatar
 * fallback. "Dr. Mara Chen, RN" → "MC".
 */
export function deriveInitials(name: string): string {
  const clean = name.replace(/(dr\.|prof\.|mr\.|mrs\.|ms\.|rn|msn|dnp|bsn|ph\.?d)/giu, '').trim();
  const parts = clean.split(/\s+/u).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) {
    const first = parts[0];
    return first ? first.slice(0, 2).toUpperCase() : '?';
  }
  const first = parts[0];
  const last = parts[parts.length - 1];
  const firstInitial = first ? first[0] ?? '' : '';
  const lastInitial = last ? last[0] ?? '' : '';
  return `${firstInitial}${lastInitial}`.toUpperCase();
}
