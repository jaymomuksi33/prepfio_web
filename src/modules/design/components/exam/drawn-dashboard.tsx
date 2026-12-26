import type { ReactNode } from 'react';
import type { Tool } from '../../lib/exams';

/** The illustrative preview the design draws for HESI A2 and NCLEX-RN, where it has no screenshot of the app. */
interface View {
  readonly nav: string;
  readonly sub: string;
  readonly title: string;
  readonly body: ReactNode;
  readonly side: ReactNode;
}

const NAV = ['Learn', 'Practice', 'Mock Exams', 'Review', 'Performance', 'Study Plan', 'Settings'];

const flow = (steps: readonly string[]) => (
  <div className="circulation">
    {steps.map((step, index) => (
      <span key={step} style={{ display: 'contents' }}>
        {index > 0 ? <div className="circ-line">→</div> : null}
        <div className={index % 2 === 1 ? 'circ-box heart' : 'circ-box'}>{step}</div>
      </span>
    ))}
  </div>
);

const card = (title: string, text: ReactNode, action?: string) => (
  <div className="dash-card">
    <h5>{title}</h5>
    <p>{text}</p>
    {action ? <span className="demo-button">{action}</span> : null}
  </div>
);

const bar = (percent: number) => (
  <div className="bar">
    <i style={{ width: `${percent}%` }} />
  </div>
);

const list = (items: readonly string[], current: number) => (
  <div className="dash-side-list">
    {items.map((item, index) => (
      <span key={item}>
        {index > 0 ? <br /> : null}
        {index === current ? <b>{item}</b> : item}
      </span>
    ))}
  </div>
);

function lesson(sub: string, title: string, heading: string, steps: readonly string[], learn: string, objectives: readonly string[], progress: string, topics: readonly string[]): View {
  return {
    nav: 'Learn',
    sub,
    title,
    body: (
      <div className="dash-lesson">
        <div className="dash-tabs">
          <b>Learn</b>
          <span>Practice</span>
          <span>Key Takeaways</span>
        </div>
        <h4>{heading}</h4>
        {flow(steps)}
        {card('What you’ll learn', learn)}
        {card('Learning objectives', objectives.map((objective) => <span key={objective}>✓ {objective}<br /></span>))}
      </div>
    ),
    side: (
      <>
        <h5>Lesson progress</h5>
        {bar(35)}
        <p>{progress}</p>
        {list(topics, 1)}
      </>
    ),
  };
}

function practice(sub: string, title: string, tag: string, question: string, options: readonly string[], chosen: number, why: string): View {
  return {
    nav: 'Practice',
    sub,
    title,
    body: (
      <div className="dash-card">
        <span className="dash-tag">{tag}</span>
        <h5>{question}</h5>
        {options.map((option, index) => (
          <div key={option} className={index === chosen ? 'dash-option chosen' : 'dash-option'}>
            {option}
          </div>
        ))}
        <div className="dash-success">
          <b>Correct!</b>
          <p>{why}</p>
        </div>
      </div>
    ),
    side: (
      <>
        <h5>Session progress</h5>
        {bar(20)}
        <p>Sample session</p>
        <div className="dash-number-grid">
          {Array.from({ length: 10 }, (_, index) => (
            <span key={index}>{index + 1}</span>
          ))}
        </div>
        <h5>Review tools</h5>
        <p>
          Bookmark question
          <br />
          Flag for review
          <br />
          Add notes
        </p>
      </>
    ),
  };
}

function performance(sub: string, heading: string, scores: ReadonlyArray<readonly [string, number]>, advice: string, weak: readonly string[]): View {
  return {
    nav: 'Performance',
    sub,
    title: 'Your performance',
    body: (
      <>
        <div className="dash-stats">
          <div>
            <b>76%</b>
            <small>Practice accuracy</small>
          </div>
          <div>
            <b>42</b>
            <small>Questions answered</small>
          </div>
        </div>
        <div className="dash-card">
          <h5>{heading}</h5>
          {scores.map(([label, percent]) => (
            <div className="dash-chart" key={label}>
              <span>{label}</span>
              {bar(percent)}
              <b>{percent}%</b>
            </div>
          ))}
        </div>
      </>
    ),
    side: (
      <>
        <h5>Recommended review</h5>
        <p>{advice}</p>
        {list(weak, 0)}
        <p>Illustrative data only</p>
      </>
    ),
  };
}

const VIEWS: Readonly<Record<'hesi' | 'nclex', Readonly<Record<Tool['key'], View>>>> = {
  hesi: {
    lesson: lesson(
      'Anatomy & Physiology / Body systems',
      'The Cardiovascular System',
      'How blood circulates through the body',
      ['Body tissues', 'Right heart', 'Lungs', 'Left heart'],
      'Distinguish pulmonary and systemic circulation and explain the role of the four chambers of the heart.',
      ['Trace blood flow through the heart and lungs.', 'Identify the major chambers, vessels and valves.'],
      'Body systems',
      ['Introduction to anatomy', 'Cardiovascular system', 'Respiratory system', 'Digestive system', 'Urinary system'],
    ),
    dashboard: practice(
      'Mathematics / Ratios & proportions',
      'Practice: Ratios & Proportions',
      'Tutor mode · Untimed',
      'A supply box contains 48 items. If three-eighths are used, how many remain?',
      ['A. 18', 'B. 24', 'C. 30', 'D. 42'],
      2,
      'Three-eighths of 48 is 18. Subtract 18 from 48 to get 30 items remaining.',
    ),
    mock: {
      nav: 'Mock Exams',
      sub: 'Mock exam overview',
      title: 'HESI A2 Mock Exams',
      body: (
        <>
          {card('Build your exam readiness', 'Choose practice sections according to your nursing program’s requirements.')}
          {card('Mathematics practice simulation', 'Fractions, decimals, ratios and conversions', 'Start simulation')}
          {card('Reading comprehension simulation', 'Passages, details, inferences and purpose', 'Start simulation')}
        </>
      ),
      side: (
        <>
          <h5>Exam readiness</h5>
          <p>Practice sessions</p>
          {bar(48)}
          <p>Review completed simulations and focus on weak areas.</p>
        </>
      ),
    },
    performance: performance(
      'Sample progress / All subjects',
      'Performance by subject',
      [['Math', 82], ['Reading', 76], ['Vocabulary', 72], ['Grammar', 80], ['A&P', 64], ['Biology', 70], ['Chemistry', 67]],
      'Prioritize topics with lower practice accuracy.',
      ['Anatomy & Physiology', 'Chemistry', 'Biology'],
    ),
  },
  nclex: {
    lesson: lesson(
      'Safe & Effective Care / Clinical judgment',
      'Clinical judgment in nursing',
      'From recognizing cues to evaluating outcomes',
      ['Recognize cues', 'Analyze & prioritize', 'Plan & act', 'Evaluate'],
      'Connect clinical observations to nursing decisions and review how outcomes inform subsequent care.',
      ['Recognize relevant cues.', 'Explain the role of evaluation in clinical judgment.'],
      'Clinical judgment',
      ['Introduction', 'Recognizing cues', 'Analyzing cues', 'Prioritization', 'Evaluating outcomes'],
    ),
    dashboard: practice(
      'Safe & Effective Care / Communication',
      'Practice: Clinical judgment',
      'Case-based sample · Tutor mode',
      'A client says they do not understand the instructions. What is the best response?',
      ['A. Ask them to sign anyway.', 'B. Clarify and use teach-back.', 'C. Repeat the same explanation faster.', 'D. Assume they will read it later.'],
      1,
      'Clarification and teach-back support understanding; they help identify remaining questions.',
    ),
    mock: {
      nav: 'Mock Exams',
      sub: 'Mock exam overview',
      title: 'NCLEX-RN readiness assessments',
      body: (
        <>
          {card('Build your exam readiness', 'Review your performance across Client Needs categories.')}
          {card('Baseline assessment', 'Identify strengths and areas to revisit', 'Start assessment')}
          {card('Timed readiness simulation', 'Mixed topics and clinical judgment practice', 'Start simulation')}
        </>
      ),
      side: (
        <>
          <h5>Readiness review</h5>
          <p>Practice sessions</p>
          {bar(48)}
          <p>Review completed assessments and focus on weak areas. Practice scores are not a pass prediction.</p>
        </>
      ),
    },
    performance: performance(
      'Sample progress / Client Needs',
      'Performance by category',
      [['Safe care', 82], ['Health promotion', 76], ['Psychosocial', 72], ['Physiological', 64]],
      'Focus on categories with lower practice accuracy.',
      ['Physiological integrity', 'Psychosocial integrity'],
    ),
  },
};

export function DrawnDashboard({ exam, course, tool }: { exam: 'hesi' | 'nclex'; course: string; tool: Tool['key'] }) {
  const view = VIEWS[exam][tool];

  return (
    <div className="hesi-dashboard" role="img" aria-label={`Illustrative ${course} ${view.nav} interface`}>
      <div className="dash-rail" aria-hidden="true">
        <div className="dash-logo">
          Prep<span>Fio</span>
        </div>
        <div className="dash-course">
          {course}
          <br />
          <small>Complete Preparation</small>
        </div>
        {NAV.map((item) => (
          <div key={item} className={item === view.nav ? 'dash-nav current' : 'dash-nav'}>
            {item}
          </div>
        ))}
      </div>
      <div className="dash-work" aria-hidden="true">
        <div className="dash-header">
          <span>Search lessons, topics, or questions…</span>
          <b>Student</b>
        </div>
        <div className="dash-title">
          <small>{view.sub}</small>
          <h4>{view.title}</h4>
        </div>
        <div className="dash-columns">
          <div>{view.body}</div>
          <aside>{view.side}</aside>
        </div>
      </div>
    </div>
  );
}
