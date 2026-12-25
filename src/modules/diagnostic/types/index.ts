import * as z from 'zod';

/**
 * What the PrepFio app says about its diagnostic preview (`GET /api/v1/diagnostics` and `/diagnostics/{program}`).
 * Questions are parsed strictly: an answer that carried which option is right is refused, never shown.
 */
export const DiagnosticListResponseSchema = z.object({
  data: z.array(
    z.object({
      slug: z.string().min(1),
      name: z.string().min(1),
      question_count: z.number().int().nonnegative(),
      preview_count: z.number().int().positive(),
    }),
  ),
});

const QuestionSchema = z.strictObject({
  id: z.string().min(1),
  /** Single answer, true or false, or select all. */
  type: z.enum(['MSA', 'TOF', 'MMA']),
  /** HTML sanitized by the app. */
  question: z.string(),
  options: z.array(z.strictObject({ label: z.string().min(1), text: z.string() })).min(2),
  subject: z.string(),
  topic: z.string(),
});

export const DiagnosticPreviewResponseSchema = z.object({
  data: z.object({
    program: z.object({ slug: z.string().min(1), name: z.string().min(1) }),
    question_count: z.number().int().nonnegative(),
    /** Where the app that served these questions takes the visitor over. */
    start_url: z.url(),
    questions: z.array(QuestionSchema),
  }),
});

export type DiagnosticSummary = z.infer<typeof DiagnosticListResponseSchema>['data'][number];
export type DiagnosticPreview = z.infer<typeof DiagnosticPreviewResponseSchema>['data'];
export type PreviewQuestion = DiagnosticPreview['questions'][number];
/** The chosen option labels of each question, by question id. */
export type PreviewAnswers = Readonly<Record<string, readonly string[]>>;
