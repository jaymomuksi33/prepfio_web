import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  fetchAllAuthors,
  fetchAllCategories,
  fetchFeaturedPosts,
  fetchPostsPage,
} from '@/modules/blog/lib/api-client';
import { fetchPageSeo } from '@/modules/pages/lib/api-client';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { parsePageParam, pageTitleSuffix, pageCanonical } from '@/modules/core/lib/pagination';
import { ServerPagination } from '@/modules/core/components/pagination/server-pagination';
import { BlogIndexHero } from '@/modules/blog/components/index/blog-index-hero';
import { CategoryStrip } from '@/modules/blog/components/index/category-strip';
import { FeaturedRow } from '@/modules/blog/components/index/featured-row';
import { PostGrid } from '@/modules/blog/components/index/post-grid';
import { PostGridSkeleton } from '@/modules/blog/components/shared/post-grid-skeleton';
import { NewsletterBanner } from '@/modules/blog/components/banners/newsletter-banner';
import type { Author, BlogPostCard, Category } from '@/modules/blog/types';
import Link from 'next/link';
import { LayoutTemplate } from 'lucide-react';

type SearchParams = { page?: string };

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}): Promise<Metadata> {
  const { page } = await searchParams;
  const currentPage = parsePageParam(page);
  // Out-of-range pages (only reachable by hand-typed URLs) render the not-found
  // UI and, crucially, canonicalise AWAY from `?page=N` instead of emitting an
  // indexable "Page N" soft-404. Calling notFound() in generateMetadata commits
  // before the page body builds its own metadata. (The HTTP status stays 200:
  // under Cache Components the PPR shell flushes before the dynamic island
  // resolves, so a hard 404 status isn't possible for a searchParams-driven
  // not-found — the canonical + not-found content de-index it in practice.)
  // The fetch is cached and shared with the page island, so no extra CMS call.
  if (currentPage > 1 && (await fetchPostsPage(currentPage)).items.length === 0) notFound();
  const seo = await fetchPageSeo('blog-index');
  return buildMetadata({
    title: `${seo.title}${pageTitleSuffix(currentPage)}`,
    description: seo.description,
    path: pageCanonical('/blog', currentPage),
  });
}

/**
 * Build slug → entity lookup maps from a list. Used to resolve
 * `categorySlug` / `authorSlug` on post cards without N-many fetches.
 */
function indexBySlug<T extends { readonly slug: string }>(
  items: readonly T[],
): ReadonlyMap<string, T> {
  const map = new Map<string, T>();
  for (const item of items) map.set(item.slug, item);
  return map;
}

/**
 * Dynamic island: reads the `?page=N` search param (request-time data, so it
 * must live inside the page's `<Suspense>` boundary under Cache Components) and
 * renders one paginated page of the feed. The editorial masthead (hero +
 * featured row) appears on page 1 only; deeper pages are the grid + pager.
 */
async function BlogIndexContent({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const { page } = await searchParams;
  const currentPage = parsePageParam(page);
  const isFirstPage = currentPage === 1;

  const [postsPage, categories, authors, featuredPosts] = await Promise.all([
    fetchPostsPage(currentPage),
    fetchAllCategories(),
    fetchAllAuthors(),
    isFirstPage ? fetchFeaturedPosts() : Promise.resolve<readonly BlogPostCard[]>([]),
  ]);

  // A page past the end is only reachable via a hand-typed URL — the pager
  // never links past the last page — so it's a 404, not an empty grid.
  if (currentPage > 1 && postsPage.items.length === 0) notFound();

  const categoryBySlug: ReadonlyMap<string, Category> = indexBySlug(categories);
  const authorBySlug: ReadonlyMap<string, Author> = indexBySlug(authors);

  // The masthead leads with an editorially-pinned post when one exists;
  // otherwise it auto-promotes the newest post so the hero always showcases
  // real, clickable content (mirrors twigera's guides directory, which always
  // hoists cards[0]). When the newest post is auto-promoted it's sliced out of
  // the grid below so it isn't shown twice. Pinned posts are already kept out of
  // the grid by the `featured: false` filter on fetchPostsPage, so the slice is
  // only needed for the auto-promoted case.
  const editorialFeatured = featuredPosts[0] ?? null;
  const heroPost = isFirstPage ? (editorialFeatured ?? postsPage.items[0] ?? null) : null;
  const autoPromotedLatest = isFirstPage && editorialFeatured === null && heroPost !== null;
  const gridPosts = autoPromotedLatest ? postsPage.items.slice(1) : postsPage.items;
  const secondaryFeatured = featuredPosts.slice(1, 3);

  return (
    <>
      {isFirstPage ? (
        <BlogIndexHero
          featuredPost={heroPost}
          category={heroPost ? categoryBySlug.get(heroPost.categorySlug) ?? null : null}
          author={heroPost ? authorBySlug.get(heroPost.authorSlug) ?? null : null}
        />
      ) : null}

      <CategoryStrip categories={categories} active={null} />

      {isFirstPage && secondaryFeatured.length > 0 ? (
        <FeaturedRow
          posts={secondaryFeatured}
          categoryBySlug={categoryBySlug}
          authorBySlug={authorBySlug}
        />
      ) : null}

      <div className="space-y-7">
        <header className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-medium tracking-tight">
            Latest posts
          </h2>
          <p className="font-mono text-[12px] uppercase tracking-[0.22em] text-ink-soft">
            {postsPage.total} {postsPage.total === 1 ? 'post' : 'posts'}
          </p>
        </header>
        <PostGrid
          posts={gridPosts}
          categoryBySlug={categoryBySlug}
          authorBySlug={authorBySlug}
          columns={2}
        />
        <ServerPagination
          currentPage={currentPage}
          totalPages={postsPage.totalPages}
          baseHref="/blog"
        />
      </div>

      <NewsletterBanner
        block={{
          kind: 'newsletter',
          eyebrow: 'The Testavia digest',
          headline: 'One letter a month.',
          italicAccent: 'No filler.',
          valueProps: [
            'Long-form strategy essays from our educators.',
            'Curated round-up of the month’s NCLEX, TEAS, and NP news.',
            'Cancel anytime. Archive stays free.',
          ],
          submitLabel: 'Subscribe',
        }}
      />

      {/* Editorial-only — discreet link to the banner kits showcase. */}
      <div className="flex justify-end pt-2">
        <Link
          href="/blog/banner-kits"
          className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.22em] text-ink-soft transition-colors hover:text-accent"
        >
          <LayoutTemplate size={11} aria-hidden="true" />
          Banner kits · editorial reference
        </Link>
      </div>
    </>
  );
}

export default function BlogIndex({ searchParams }: { searchParams: Promise<SearchParams> }) {
  return (
    <section className="section">
      <div className="container space-y-14">
        <Suspense fallback={<PostGridSkeleton columns={2} />}>
          <BlogIndexContent searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
}
