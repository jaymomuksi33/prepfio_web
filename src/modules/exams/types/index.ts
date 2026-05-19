export type ExamColor = 'cyan' | 'violet' | 'emerald' | 'amber' | 'rose' | 'sky';

export type ExamMockupVariant = 'nclex' | 'teas' | 'hesi' | 'banks' | 'exit' | 'fnp' | 'ccrn';

export interface Exam {
  readonly id: string;
  readonly slug: string;
  readonly code: string;
  readonly title: string;
  readonly meta: string;
  readonly mockup: ExamMockupVariant;
  readonly color: ExamColor;
  readonly features: readonly string[];
}
