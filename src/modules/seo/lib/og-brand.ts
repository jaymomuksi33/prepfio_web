/**
 * Brand palette for Open Graph card rendering.
 *
 * Social cards are rasterised by Satori, which resolves no CSS custom
 * properties — it never sees the stylesheet, so the `--primary` / `--ink`
 * tokens in `globals.css` are unavailable and the values must be literal hex.
 *
 * They live here rather than in each renderer because there are two of them
 * (the root `opengraph-image.tsx` and the parameterised `/api/og` route) and
 * the previous arrangement kept two copies in sync by a comment asking nicely.
 *
 * These are the PrepFio Brand Identity System v1.0 values; run
 * `node scripts/brand-tokens.mjs` to re-derive or contrast-check them.
 */
export const OG_BRAND = {
  /** Prep Navy — the deep end of the card gradient. */
  navy: '#0B2D4A',
  /** PrepFio Blue — the bright end of the card gradient. */
  blue: '#1F5FE0',
  /** Aha Yellow — the swash under the headline and the wordmark's dot. */
  yellow: '#FBBF24',
  /** Near-white headline ink. 14.11:1 on navy. */
  ink: '#FFFFFF',
  /** Secondary line under the headline. Tinted toward the field, not gray. */
  inkSoft: '#B8CCE4',
  /** Footer / URL line. Deliberately quiet. */
  muted: '#7E9AB8',
} as const;

/** The card gradient, navy into blue on the diagonal. */
export const OG_FIELD = `linear-gradient(135deg, ${OG_BRAND.navy} 0%, ${OG_BRAND.navy} 38%, ${OG_BRAND.blue} 100%)`;

/** Brand tagline, per the identity system's message hierarchy. */
export const OG_TAGLINE = 'Prepare to figure it out.';
