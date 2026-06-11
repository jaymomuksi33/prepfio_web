import type { CmsSeoOverrides } from '@/modules/seo/lib/cms-seo';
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
  /**
   * Per-entry SEO overrides from the post blueprint (seo_metadata + og_meta +
   * robots_indexing + structured_data fieldsets). All optional — the CP leaves
   * them blank to inherit code/global defaults. Common fields come from
   * {@link CmsSeoOverrides}.
   */
  readonly seo?: CmsSeoOverrides & {
    /** meta_description. */
    readonly description?: string;
    readonly ogImage?: string;
    readonly ogImageAlt?: string;
    readonly ogImageWidth?: number;
    readonly ogImageHeight?: number;
    /** last_modified → og:modifiedTime / schema dateModified. */
    readonly lastModified?: string;
    /** enable_structured_data toggle. Defaults to true when unset. */
    readonly structuredDataEnabled?: boolean;
    readonly schemaType?: 'Article' | 'BlogPosting' | 'NewsArticle';
  };
  /**
   * Medical reviewers who fact-checked this post. Optional — not every
   * post requires clinical review, but YMHL posts should carry at least
   * one entry for the E-E-A-T trust signal.
   */
  readonly reviewers?: readonly PostReview[];
}

/**
 * A single page of listing results plus the metadata a pager needs.
 *
 * `totalPages` is pre-computed from Statamic's `last_page` (never `0`), so the
 * UI can render the pager without re-deriving it. `total` is the full match
 * count across all pages — used for "{n} posts" labels.
 */
export interface Paginated<T> {
  readonly items: readonly T[];
  readonly currentPage: number;
  readonly totalPages: number;
  readonly total: number;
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
