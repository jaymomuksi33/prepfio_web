import { ImageResponse } from 'next/og';
import {
  COURSE_OG_CONTENT_TYPE,
  COURSE_OG_SIZE,
} from '@/modules/courses/components/og/course-og';

export const runtime = 'nodejs';
export const alt = 'NurseAce — every course in one place';
export const size = COURSE_OG_SIZE;
export const contentType = COURSE_OG_CONTENT_TYPE;

export default function Image() {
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
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 22, color: '#22d3ee', letterSpacing: 2, textTransform: 'uppercase' }}>
          <span style={{ display: 'inline-block', width: 10, height: 10, borderRadius: 999, background: '#22d3ee' }} />
          Every program. One place.
        </div>
        <div style={{ display: 'flex', flex: 1, alignItems: 'center', fontSize: 96, lineHeight: 1, letterSpacing: -3, fontWeight: 800 }}>
          <span>Find your{' '}</span>
          <span style={{ marginLeft: 24, background: 'linear-gradient(135deg, #22d3ee, #a5f3fc)', backgroundClip: 'text', color: 'transparent', WebkitBackgroundClip: 'text' }}>
            NurseAce prep.
          </span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.5 }}>NurseAce</div>
          <div style={{ fontSize: 18, color: '#6e7f98' }}>nurse-ace.com / courses</div>
        </div>
      </div>
    ),
    { ...COURSE_OG_SIZE },
  );
}
