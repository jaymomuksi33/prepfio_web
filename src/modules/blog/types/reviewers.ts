/**
 * Reviewer — a clinician who has fact-checked a blog post.
 *
 * Separate entity from `Author` for E-E-A-T integrity: Google's YMHL
 * (Your-Money-or-Your-Health) content guidelines distinguish *who wrote
 * a piece* from *who clinically vouched for it*. A nurse-educator
 * authoring + a board-certified doctor reviewing is a strong trust
 * signal; conflating the two dilutes it.
 *
 * Reviewer is referenced by `BlogPost.reviewers[].reviewerSlug` joined
 * to a `reviewedAt` ISO date.
 */
export interface Reviewer {
  readonly slug: string;
  readonly name: string;
  /** Post-nominals — e.g., "MD, FACEP" or "DNP, FNP-BC, FAANP". */
  readonly credentials: string;
  readonly specialty: string;
  readonly role: string;
  readonly bio?: string;
}

/**
 * A single review event on a post — pairs a reviewer with the date they
 * reviewed. A post can have multiple reviewers; each review is its own
 * record.
 */
export interface PostReview {
  readonly reviewerSlug: string;
  /** ISO date string (YYYY-MM-DD). */
  readonly reviewedAt: string;
}
