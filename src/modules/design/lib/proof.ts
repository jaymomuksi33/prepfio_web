import * as z from 'zod';

/**
 * The claims about students, entered by editors in the CMS (global "marketing"). A page shows a block only when its
 * field holds something, so nothing is claimed that nobody entered.
 */
const text = z.string().nullish().transform((value) => value?.trim() ?? '');

const ProofSchema = z.object({
  globalSet: z.object({
    students_served: text,
    student_rating: text,
    pass_rate: text,
    pass_guarantee: text,
    reviews: z
      .array(
        z.object({
          name: z.string(),
          exam: z.object({ value: z.string(), label: z.string() }),
          stars: z.number().int().min(1).max(5).nullish(),
          quote: z.string(),
        }),
      )
      .nullish(),
  }),
});

export interface Review {
  readonly name: string;
  readonly exam: string;
  readonly examLabel: string;
  readonly stars: number | null;
  readonly quote: string;
}

export interface MarketingProof {
  readonly studentsServed: string;
  readonly studentRating: string;
  readonly passRate: string;
  readonly passGuarantee: string;
  readonly reviews: readonly Review[];
}

const NO_PROOF: MarketingProof = { studentsServed: '', studentRating: '', passRate: '', passGuarantee: '', reviews: [] };

export function parseProof(data: unknown): MarketingProof {
  const parsed = ProofSchema.safeParse(data);
  if (!parsed.success) {
    return NO_PROOF;
  }
  const set = parsed.data.globalSet;

  return {
    studentsServed: set.students_served,
    studentRating: set.student_rating,
    passRate: set.pass_rate,
    passGuarantee: set.pass_guarantee,
    reviews: (set.reviews ?? []).map((review) => ({
      name: review.name,
      exam: review.exam.value,
      examLabel: review.exam.label,
      stars: review.stars ?? null,
      quote: review.quote,
    })),
  };
}

