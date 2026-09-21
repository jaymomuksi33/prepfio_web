import { ImageResponse } from 'next/og';
import { SITE_NAME } from '@/modules/seo/lib/site';
import { OG_BRAND, OG_FIELD, OG_TAGLINE } from '@/modules/seo/lib/og-brand';

/**
 * Site-wide default Open Graph image.
 *
 * As a root-segment file convention this provides the og:image (and, via
 * crawler fallback, the twitter:image) for every route that doesn't ship its
 * own `opengraph-image` or pass a custom `ogImage` through `buildMetadata`.
 * It replaces the previously-referenced `/og/default.png`, which never existed
 * and left those pages with a 404 social preview.
 *
 * Text-only by design — no logo asset dependency, so it can't silently break
 * if brand files move.
 */
export const alt = 'PrepFio — Pass the NCLEX. Built by nurses who passed.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function SiteOgImage() {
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
          {/* The dot from the wordmark, standing in for the full lockup —
              Satori cannot render the PNG tile at this size without a
              network fetch, and the dot is the mark's most recognisable
              element on its own. */}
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
          <div
            style={{
              display: 'flex',
              fontSize: 92,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: '-0.03em',
            }}
          >
            Pass the NCLEX.
          </div>
          {/* The Aha Yellow swash, the same device .display-accent paints
              under accented headlines on the site itself. */}
          <div
            style={{
              display: 'flex',
              width: 268,
              height: 10,
              marginTop: 14,
              borderRadius: 5,
              background: OG_BRAND.yellow,
            }}
          />
          <div
            style={{
              display: 'flex',
              marginTop: 26,
              fontSize: 52,
              fontWeight: 400,
              lineHeight: 1.05,
              letterSpacing: '-0.01em',
              color: OG_BRAND.inkSoft,
            }}
          >
            Built by nurses who passed.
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
    { ...size },
  );
}
