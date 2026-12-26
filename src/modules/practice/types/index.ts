import * as z from 'zod';

/**
 * The free practice the PrepFio app offers (`GET /api/v1/practice`): which subjects of which programs, and for one set
 * the questions themselves, with their answers, since a visitor learns from them.
 */
const SubjectSchema = z.object({ slug: z.string().min(1), name: z.string().min(1) });

export const PracticeListResponseSchema = z.object({
  data: z.array(
    z.object({
      slug: z.string().min(1),
      name: z.string().min(1),
      website_question_count: z.number().int().positive(),
      free_question_count: z.number().int().positive(),
      subjects: z.array(SubjectSchema),
    }),
  ),
});

const QuestionSchema = z.object({
  id: z.string().min(1),
  question: z.string().min(1),
  options: z.array(z.object({ label: z.string().min(1), text: z.string(), correct: z.boolean() })).min(2),
  explanation: z.string(),
  /** The Find, Identify, Optimize reasoning, only for questions it helps with. */
  fio: z.object({ find: z.string(), identify: z.string(), optimize: z.string() }).nullable(),
  subject: z.string(),
  topic: z.string(),
});

export const PracticeSetResponseSchema = z.object({
  data: z.object({
    program: SubjectSchema,
    subject: SubjectSchema,
    question_count: z.number().int().positive(),
    free_question_count: z.number().int().positive(),
    start_url: z.url(),
    questions: z.array(QuestionSchema).min(1),
  }),
});

export type PracticeProgram = z.infer<typeof PracticeListResponseSchema>['data'][number];
export type PracticeSet = z.infer<typeof PracticeSetResponseSchema>['data'];
export type PracticeQuestion = PracticeSet['questions'][number];
