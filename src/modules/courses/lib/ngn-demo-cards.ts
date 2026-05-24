import type { CourseNgnDemoCard } from '@/modules/courses/components/sections/course-ngn-demo-grid';

/**
 * Worked examples of the 7 distinct NGN (Next Generation NCLEX) item types
 * shipped on the April 2026 test plan. Shared across the NCLEX hub,
 * NCLEX-RN, and NCLEX-PN landing pages — the item types are identical on
 * both RN and PN tracks, so the demo content is family-wide reference
 * material rather than per-page data.
 */
export const NGN_DEMO_CARDS: readonly CourseNgnDemoCard[] = [
  {
    id: 'ngn-emr',
    layout: 'multi-select',
    itemTypeLabel: 'Extended multiple response',
    bankCount: '380+ items · RN + PN',
    category: 'Cardiovascular · RN scope · Post-procedure',
    stem:
      'A client returns to the unit 6 hours after right-femoral cardiac catheterization. Which findings require immediate intervention? Select all that apply.',
    options: [
      { text: 'Cool, pale right foot with weak pedal pulse', correct: true },
      { text: 'Heart rate 78, regular', correct: false },
      { text: '3 cm expanding hematoma at insertion site', correct: true },
      { text: 'BP 110/72 mmHg', correct: false },
      { text: 'Numbness with decreased capillary refill', correct: true },
    ],
    rationale:
      'Three findings signal vascular compromise or active bleeding after femoral catheterization — all require immediate response. HR 78 and BP 110/72 are within normal limits.',
  },
  {
    id: 'ngn-bowtie',
    layout: 'bowtie',
    itemTypeLabel: 'Bowtie',
    bankCount: '145+ items · RN + PN',
    category: 'Respiratory · RN scope · Acute care',
    stem:
      "A client with COPD presents with SpO₂ 86%, RR 30, accessory muscle use. Select 2 priority actions and 2 parameters to monitor.",
    bowtieCondition: 'COPD exacerbation',
    options: [
      { text: 'Position upright', correct: true },
      { text: 'Lay supine', correct: false },
      { text: 'Apply low-flow O₂ 2 L/NC', correct: true },
      { text: 'Restrict activity', correct: false },
      { text: 'SpO₂', correct: true },
      { text: 'Respiratory rate', correct: true },
      { text: 'Bowel sounds', correct: false },
      { text: 'Skin turgor', correct: false },
    ],
    rationale:
      'Sitting up improves ventilation; low-flow O₂ avoids CO₂ retention in chronic CO₂ retainers. Monitor SpO₂ and RR — the two parameters that signal whether the intervention is working.',
  },
  {
    id: 'ngn-cloze',
    layout: 'cloze',
    itemTypeLabel: 'Drag-and-drop / cloze',
    bankCount: '215+ items · RN + PN',
    category: 'Pharmacology · PN scope · Diabetes',
    stem:
      'Complete the sentence about checking a fingerstick blood glucose before insulin:',
    clozeSentence:
      'Check fingerstick glucose {0}; the pre-meal target range is {1}, and meals are covered with {2} insulin.',
    clozeBlanks: ['before meals', '70–110 mg/dL', 'fast-acting'],
    clozeChips: [
      'before meals',
      'after meals',
      '70–110 mg/dL',
      '180–250 mg/dL',
      'fast-acting',
      'long-acting',
    ],
    rationale:
      'Check fingerstick glucose before meals. Normal pre-meal range is 70–110 mg/dL. Fast-acting insulin (lispro, aspart) is given with meals to cover postprandial glucose.',
  },
  {
    id: 'ngn-matrix',
    layout: 'matrix',
    itemTypeLabel: 'Matrix multiple response',
    bankCount: '190+ items · RN + PN',
    category: 'Med-surg · RN scope · Triage',
    stem:
      'For each finding, indicate whether the nurse should report immediately or continue routine monitoring.',
    matrixColumns: ['Report now', 'Routine'],
    matrixRows: [
      { label: 'Temp 102.8°F (39.3°C), new onset', correctColumn: 0 },
      { label: 'BP 118/72, baseline 116/70', correctColumn: 1 },
      { label: 'RR 32, accessory muscle use', correctColumn: 0 },
      { label: 'Urine output 65 mL/hr', correctColumn: 1 },
    ],
    rationale:
      'Temp 102.8°F and RR 32 with accessory muscle use both signal acute deterioration and warrant escalation. BP within baseline and urine output >30 mL/hr are reassuring.',
  },
  {
    id: 'ngn-trend',
    layout: 'trend',
    itemTypeLabel: 'Trend items',
    bankCount: '100+ items · RN + PN',
    category: 'Vital signs · PN scope · Long-term care',
    stem:
      "Resident's BP readings over the shift. Which warrants reporting to the RN?",
    trendSeries: [
      { time: '0800', value: '128/82' },
      { time: '1000', value: '120/78' },
      { time: '1200', value: '102/68' },
      { time: '1400', value: '88/54', flag: true },
    ],
    rationale:
      'BP 88/54 at 1400 is below the typical adult threshold (<90 systolic) and continues a downward trend — report immediately for evaluation.',
  },
  {
    id: 'ngn-highlight',
    layout: 'highlight',
    itemTypeLabel: 'Highlight in text',
    bankCount: '90+ items · RN + PN',
    category: 'Cardiac · RN scope · ED triage',
    stem:
      'Read the chart note below. Findings that warrant follow-up are highlighted.',
    highlightText:
      'Pt 64M arrives c/o "pressure" in chest x 2 hrs. [[mark]]Diaphoretic[[/mark]], anxious. HR 112, [[mark]]BP 162/98[[/mark]], RR 22, SpO₂ 95% RA. Denies SOB at rest. Skin pale, [[mark]]radiating pain to left jaw[[/mark]].',
    rationale:
      'Diaphoresis, hypertension, and pain radiating to the jaw together meet acute coronary syndrome screening criteria. Each individually is concerning; together they require immediate ECG + troponin.',
  },
  {
    id: 'ngn-cluster',
    layout: 'cluster',
    itemTypeLabel: 'Unfolding case-study cluster',
    bankCount: '100+ clusters · 600+ items · RN + PN',
    category: 'Sepsis · RN scope · Critical thinking',
    stem:
      'A 72-year-old presents from a long-term care facility with confusion, BP 88/52, and Temp 101.4°F. Walk through the cluster.',
    clusterSteps: [
      {
        label: 'Recognize cues',
        outcome: 'Hypotension, fever, altered mental status — pattern fits sepsis criteria.',
      },
      {
        label: 'Analyze cues',
        outcome: 'Probable source: pulmonary (cough x 3 days) or UTI (foley in place x 2 wks).',
      },
      {
        label: 'Prioritize hypotheses',
        outcome: 'Sepsis from suspected UTI takes priority — start sepsis bundle immediately.',
      },
    ],
    rationale:
      'NGN clusters walk through the Clinical Judgment Measurement Model (CJMM). The pass-rate signal is consistency — getting each step right in sequence, not just the final answer.',
  },
];
