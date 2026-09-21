import { ImageResponse } from 'next/og';
import { SITE_NAME } from '@/modules/seo/lib/site';
import { OG_BRAND, OG_FIELD, OG_TAGLINE } from '@/modules/seo/lib/og-brand';

/**
 * Dynamic Open Graph card — the single, parameterized social-image renderer for
 * the whole site.
 *
 * Why a route (not per-segment `opengraph-image.tsx` files): `buildMetadata`
 * always returns an `openGraph` object, which — verified locally — suppresses
 * the file-convention `opengraph-image` auto-injection. So those segment cards
 * were structurally dead. By naming THIS url explicitly in `openGraph.images`,
 * `buildMetadata` sidesteps the suppression entirely and one route serves every
 * entity (courses, posts, categories, N dynamic slugs) with zero per-route files.
 *
 * Query params:
 * - `title`  — the headline (clamped; falls back to the brand tagline)
 * - `eyebrow` — optional uppercase kicker (course eyebrow, section name, …)
 *
 * The card is a fixed 1200×630 raster, so the params only ever affect text —
 * not an XSS surface (Satori renders to PNG, never HTML). Output is immutable
 * for a given querystring, so it is cached hard at the edge and the browser.
 */

const SIZE = { width: 1200, height: 630 } as const;

const DEFAULT_TITLE = 'Pass the NCLEX. Built by nurses who passed.';

/** Clamp untrusted text to keep the fixed-size card from overflowing. */
function clamp(value: string | null, max: number): string {
  const trimmed = (value ?? '').trim();
  return trimmed.length > max ? `${trimmed.slice(0, max - 1).trimEnd()}…` : trimmed;
}

/**
 * Scale the headline down as it gets longer so the card stays balanced across
 * a 6-word course title and a 14-word blog headline alike.
 */
function titleFontSize(length: number): number {
  if (length > 80) return 56;
  if (length > 45) return 70;
  return 88;
}

export function GET(request: Request): ImageResponse {
  const params = new URL(request.url).searchParams;
  const title = clamp(params.get('title'), 100) || DEFAULT_TITLE;
  const eyebrow = clamp(params.get('eyebrow'), 40);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: OG_FIELD,
          color: OG_BRAND.ink,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '80px 96px',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            fontSize: 40,
            fontWeight: 800,
            letterSpacing: '-0.02em',
          }}
        >
          {SITE_NAME}
          <div
            style={{
              display: 'flex',
              width: 14,
              height: 14,
              borderRadius: 7,
              background: OG_BRAND.yellow,
            }}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {eyebrow ? (
            <div
              style={{
                display: 'flex',
                marginBottom: 20,
                fontSize: 26,
                fontWeight: 600,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: OG_BRAND.yellow,
              }}
            >
              {eyebrow}
            </div>
          ) : null}
          <div
            style={{
              display: 'flex',
              fontSize: titleFontSize(title.length),
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: '-0.03em',
            }}
          >
            {title}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            fontSize: 24,
            color: OG_BRAND.muted,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
        >
          {OG_TAGLINE}
        </div>
      </div>
    ),
    {
      ...SIZE,
      headers: {
        // Immutable per-querystring → cache hard; tolerate a day of staleness.
        'Cache-Control': 'public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800',
      },
    },
  );
}
