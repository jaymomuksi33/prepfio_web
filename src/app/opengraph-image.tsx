import { ImageResponse } from 'next/og';
import { SITE_NAME } from '@/modules/seo/lib/site';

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
export const alt = 'Testavia — Pass the NCLEX. Built by nurses who passed.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function SiteOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#07101c',
          color: '#f6f8fc',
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
            fontSize: 40,
            fontWeight: 700,
            letterSpacing: '-0.01em',
            color: '#0f87a8',
          }}
        >
          {SITE_NAME}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              fontSize: 92,
              fontWeight: 600,
              lineHeight: 1.02,
              letterSpacing: '-0.02em',
            }}
          >
            Pass the NCLEX.
          </div>
          <div
            style={{
              display: 'flex',
              marginTop: 12,
              fontSize: 56,
              fontWeight: 400,
              lineHeight: 1.05,
              letterSpacing: '-0.01em',
              color: '#9fb4c7',
            }}
          >
            Built by nurses who passed.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            fontSize: 24,
            color: '#5f7488',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
        >
          testavia.com
        </div>
      </div>
    ),
    { ...size },
  );
}
