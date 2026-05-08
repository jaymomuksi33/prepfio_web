import { ImageResponse } from 'next/og';
import type { Course } from '@/modules/courses/types';

/**
 * Shared Open Graph image renderer for course pages.
 *
 * Each `(marketing)/<slug>/opengraph-image.tsx` calls this with its course
 * slug — Next 16 invokes the file at build time and emits a static PNG.
 */

export const COURSE_OG_SIZE = { width: 1200, height: 630 } as const;
export const COURSE_OG_CONTENT_TYPE = 'image/png';

export function renderCourseOg(course: Course): ImageResponse {
  const lowestPrice = course.pricingTiers
    .flatMap((t) => Object.values(t.prices).map((p) => p?.sale))
    .filter((p): p is number => typeof p === 'number')
    .sort((a, b) => a - b)[0];

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          padding: 80,
          background:
            'radial-gradient(60% 50% at 0% 0%, rgba(34,211,238,0.18), transparent), radial-gradient(40% 50% at 100% 100%, rgba(34,211,238,0.14), transparent), #07101c',
          color: '#e6eef8',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            fontSize: 22,
            color: '#22d3ee',
            letterSpacing: 2,
            textTransform: 'uppercase',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              width: 10,
              height: 10,
              borderRadius: 999,
              background: '#22d3ee',
            }}
          />
          {course.hero.eyebrow}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center', gap: 28 }}>
          <div
            style={{
              fontSize: 96,
              lineHeight: 1.0,
              letterSpacing: -3,
              fontWeight: 800,
              maxWidth: 1000,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <span>{course.hero.h1}</span>
            {course.hero.h1Accent ? (
              <span
                style={{
                  background:
                    'linear-gradient(135deg, #22d3ee, #a5f3fc)',
                  backgroundClip: 'text',
                  color: 'transparent',
                  WebkitBackgroundClip: 'text',
                }}
              >
                {course.hero.h1Accent}
              </span>
            ) : null}
          </div>
          <div
            style={{
              fontSize: 30,
              color: '#a8b6cc',
              maxWidth: 900,
              lineHeight: 1.4,
            }}
          >
            {course.socialProof.passRate.value} {course.socialProof.passRate.label}.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.5 }}>NurseAce</div>
            <div style={{ fontSize: 18, color: '#6e7f98' }}>nurse-ace.com</div>
          </div>
          {typeof lowestPrice === 'number' ? (
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: 8,
                padding: '14px 22px',
                borderRadius: 16,
                background: 'rgba(34,211,238,0.14)',
                border: '1px solid rgba(34,211,238,0.4)',
              }}
            >
              <span style={{ fontSize: 18, color: '#22d3ee', letterSpacing: 2, textTransform: 'uppercase' }}>From</span>
              <span style={{ fontSize: 56, fontWeight: 800, letterSpacing: -2 }}>${lowestPrice}</span>
            </div>
          ) : null}
        </div>
      </div>
    ),
    {
      ...COURSE_OG_SIZE,
    },
  );
}
