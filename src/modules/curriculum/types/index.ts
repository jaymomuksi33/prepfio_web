import * as z from 'zod';

/**
 * What the website may say about one subject (`GET /api/v1/programs/{program}/subjects/{subject}`): its units and
 * lessons, and the opening of its first lesson, which is the only lesson content that is free.
 */
export const CurriculumResponseSchema = z.object({
  data: z.object({
    program: z.object({ slug: z.string().min(1), name: z.string().min(1) }),
    subject: z.object({ slug: z.string().min(1), name: z.string().min(1) }),
    units: z.array(
      z.object({
        name: z.string().min(1),
        summary: z.string().nullable(),
        lessons: z.array(
          z.object({
            title: z.string().min(1),
            objectives: z.array(z.string()),
            estimated_minutes: z.number().int().nonnegative().nullable(),
          }),
        ),
      }),
    ),
    sample: z
      .object({
        title: z.string().min(1),
        unit: z.string().min(1),
        /** HTML the app has already sanitized. */
        blocks: z.array(z.object({ type: z.enum(['heading', 'paragraph']), html: z.string() })),
        image: z.object({ url: z.url(), caption: z.string().nullable() }).nullable(),
        takeaway: z.string().nullable(),
      })
      .nullable(),
  }),
});

export type Curriculum = z.infer<typeof CurriculumResponseSchema>['data'];
export type CurriculumSample = NonNullable<Curriculum['sample']>;
