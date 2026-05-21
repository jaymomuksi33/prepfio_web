/**
 * Author — a Testavia content contributor (nurse-educator, item writer, etc.).
 *
 * Slug-keyed so posts reference authors via `BlogPost.authorSlug`. Avatar
 * is optional — when absent, components fall back to deterministic
 * initials art (see `cover-art.ts`). Bio supports markdown-lite the same
 * way paragraph blocks do.
 *
 * `stats` is an editorial-facing trio of (label, value) pairs that the
 * author card renders as a tiny dashboard — quantified expertise reads
 * stronger than bio prose. Up to three entries; the card layout assumes
 * three but tolerates 1-2.
 */
export interface AuthorStat {
  readonly label: string;
  readonly value: string;
}

export interface Author {
  readonly slug: string;
  readonly name: string;
  readonly credentials: string;
  readonly role: string;
  readonly bio: string;
  readonly avatarSrc?: string;
  readonly stats?: readonly AuthorStat[];
  readonly linkedinUrl?: string;
}
