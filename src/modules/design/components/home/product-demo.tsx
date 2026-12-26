'use client';

import Image from 'next/image';
import { useTabs } from '../use-tabs';

const SCREENS = [
  { key: 'lessons', label: 'Lessons', image: 'lesson', alt: 'PrepFio Human Anatomy and Physiology lesson dashboard', caption: 'Step-by-step lessons with visuals and clear explanations.' },
  { key: 'practice', label: 'Practice', image: 'dashboard', alt: 'PrepFio anatomy practice dashboard', caption: 'Targeted questions with detailed explanations and feedback.' },
  { key: 'mock', label: 'Mock Exams', image: 'mock', alt: 'PrepFio mock exam dashboard', caption: 'Practice for exam day with full-length mock exams.' },
  { key: 'performance', label: 'Performance', image: 'performance', alt: 'PrepFio performance dashboard', caption: 'Measure your performance, identify weaknesses, and assess your readiness.' },
  { key: 'plan', label: 'Study Plan', image: 'plan', alt: 'PrepFio weekly study plan dashboard', caption: 'Follow a personalized study plan and stay focused on your goals.' },
] as const;

/** The app's screens on a laptop, one per tab. */
export function ProductDemo() {
  const { selected, tabProps } = useTabs(SCREENS.map((screen) => screen.key));

  return (
    <div>
      <div className="laptop">
        <div className="laptop-screen">
          {SCREENS.map((screen) => (
            <div key={screen.key} role="tabpanel" id={`product-${screen.key}`} aria-labelledby={`product-tab-${screen.key}`} hidden={screen.key !== selected} style={{ height: '100%' }}>
              <Image src={`/images/design/${screen.image}.webp`} alt={screen.alt} width={1500} height={1000} sizes="(max-width: 850px) 100vw, 680px" />
            </div>
          ))}
        </div>
        <div className="laptop-base" />
      </div>
      <div className="tablist product-tabs" role="tablist" aria-label="Product demonstration">
        {SCREENS.map((screen) => (
          <button key={screen.key} id={`product-tab-${screen.key}`} aria-controls={`product-${screen.key}`} {...tabProps(screen.key)}>
            {screen.label}
          </button>
        ))}
      </div>
      <p className="product-caption" aria-live="polite">
        {SCREENS.find((screen) => screen.key === selected)?.caption}
      </p>
    </div>
  );
}
