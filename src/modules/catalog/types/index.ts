import * as z from 'zod';

/**
 * What the PrepFio app (`GET /api/v1/catalog`) says it runs today. The website parses every response with this
 * schema, so a change in the app's shape fails loudly here instead of rendering wrong numbers: anything that does
 * not match is treated as "the app could not be reached" and the site falls back to its safe default.
 */
const CountsSchema = z.object({
  subjects: z.number().int().nonnegative(),
  topics: z.number().int().nonnegative(),
  lessons: z.number().int().nonnegative(),
  questions: z.number().int().nonnegative(),
});

const ProgramSchema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  exam_short_name: z.string().nullable(),
  counts: CountsSchema,
  subjects: z.array(
    z.object({
      slug: z.string().min(1),
      name: z.string().min(1),
      topics_count: z.number().int().nonnegative(),
      topics: z.array(z.object({ slug: z.string().min(1), name: z.string().min(1) })).default([]),
      lessons_count: z.number().int().nonnegative(),
    }),
  ),
  /** The plans on sale, in the order the app lists them; none until an administrator adds one. */
  plans: z
    .array(
      z.object({
        name: z.string().min(1),
        description: z.string().nullable(),
        features: z.array(z.string()),
        price: z.string().min(1),
        interval: z.string().min(1),
        checkout_url: z.url(),
      }),
    )
    .default([]),
  /** Most studied first; only topics students have used, so it can be shorter than five or empty. */
  top_topics: z.array(
    z.object({
      slug: z.string().min(1),
      name: z.string().min(1),
      subject: z.string(),
      lessons_count: z.number().int().nonnegative(),
    }),
  ),
  /** Most studied first; only lessons students have used, so it can be shorter than five or empty. */
  top_lessons: z.array(
    z.object({
      slug: z.string().min(1),
      title: z.string().min(1),
      topic: z.string(),
      estimated_minutes: z.number().int().nonnegative().nullable(),
    }),
  ),
});

export const CatalogResponseSchema = z.object({
  data: z.object({
    generated_at: z.string(),
    features: z.object({
      flashcards: z.boolean(),
      video_library: z.boolean(),
    }),
    programs: z.array(ProgramSchema),
  }),
});

export type LiveCatalog = z.infer<typeof CatalogResponseSchema>['data'];
export type LiveProgram = LiveCatalog['programs'][number];
export type LivePlan = LiveProgram['plans'][number];
