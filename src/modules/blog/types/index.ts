import type { Block } from './blocks';
import type { PostReview } from './reviewers';

/**
 * Lightweight post shape used on listing surfaces (index, category, author,
 * related-posts). Excludes the full body to keep payloads small when many
 * cards are rendered. Joined views (post + category + author) are built by
 * the API client, not at component level.
 */
export interface BlogPostCard {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly excerpt: string;
  readonly publishedAt: string;
  readonly readingMinutes: number;
  readonly categorySlug: string;
  readonly authorSlug: string;
  /** Optional override; when absent the UI renders generated cover art. */
  readonly coverImage?: string;
  /** Marks the post for the index hero / featured row. */
  readonly featured?: boolean;
}

/**
 * Full post shape with structured body blocks. Replaces the legacy
 * `content: string` (markdown HTML blob) — the body is now an ordered
 * `Block[]` that maps 1:1 to Statamic Bard JSON.
 */
export interface BlogPost extends BlogPostCard {
  readonly blocks: readonly Block[];
  readonly seo?: {
    readonly ogImage?: string;
    readonly description?: string;
  };
  /**
   * Medical reviewers who fact-checked this post. Optional — not every
   * post requires clinical review, but YMHL posts should carry at least
   * one entry for the E-E-A-T trust signal.
   */
  readonly reviewers?: readonly PostReview[];
}

export type { Block, BlockKind } from './blocks';
export type {
  BannerBlock,
  BannerKind,
  CohortStatus,
  OfferBannerBlock,
  QuoteBannerBlock,
  StatBannerBlock,
  ChecklistBannerBlock,
  DiagnosticBannerBlock,
  ComparisonBannerBlock,
  CohortUrgencyBannerBlock,
  RoadmapBannerBlock,
  VideoBannerBlock,
  NewsletterBannerBlock,
  PassGuaranteeBannerBlock,
  ClinicalCaseBannerBlock,
  DrugCardBannerBlock,
  LabValuePanelBannerBlock,
  PriorityFrameworkBannerBlock,
  CATBandBannerBlock,
  PriceTierBannerBlock,
  ExamCountdownBannerBlock,
  RetakerSupportBannerBlock,
  InstructorSpotlightBannerBlock,
} from './banners';
export type { Category } from './categories';
export type { Author, AuthorStat } from './authors';
export type { Reviewer, PostReview } from './reviewers';
