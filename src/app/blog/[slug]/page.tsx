import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  fetchAllAuthors,
  fetchAllCategories,
  fetchAllPostSlugs,
  fetchAllReviewers,
  fetchAuthorBySlug,
  fetchCategoryBySlug,
  fetchPostBySlug,
  fetchPostsByCategory,
  fetchRelatedPosts,
} from '@/modules/blog/lib/api-client';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { ArticleJsonLd, BreadcrumbJsonLd } from '@/modules/seo/components/json-ld';
import { SITE_URL } from '@/modules/core/lib/env';
import { preloadLcpImage } from '@/modules/core/lib/preload-image';
import { PageEvent } from '@/modules/core/components/tracking/page-event';
import { PostHero } from '@/modules/blog/components/post/post-hero';
import { PostBody } from '@/modules/blog/components/post/block-renderer';
import { AuthorCard } from '@/modules/blog/components/post/author-card';
import { RelatedPosts } from '@/modules/blog/components/post/related-posts';
import { PostSidebar } from '@/modules/blog/components/post/post-sidebar';
import { buildToc } from '@/modules/blog/lib/toc';
import type { Author, Category, Reviewer } from '@/modules/blog/types';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await fetchAllPostSlugs();
  if (slugs.length === 0) return [{ slug: '__build_placeholder__' }];
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchPostBySlug(slug);
  if (!post) return { title: 'Post not found' };
  const author = await fetchAuthorBySlug(post.authorSlug);
  const seo = post.seo;
  return buildMetadata({
    title: seo?.title ?? post.title,
    description: seo?.description ?? post.excerpt,
    path: `/blog/${post.slug}`,
    ogImage: seo?.ogImage ?? post.coverImage,
    ogImageAlt: seo?.ogImageAlt,
    ogImageWidth: seo?.ogImageWidth,
    ogImageHeight: seo?.ogImageHeight,
    ogTitle: seo?.ogTitle,
    ogDescription: seo?.ogDescription,
    type: seo?.ogType ?? 'article',
    publishedTime: post.publishedAt,
    modifiedTime: seo?.lastModified,
    authors: author ? [author.name] : undefined,
    noIndex: seo?.noIndex,
    noFollow: seo?.noFollow,
  });
}

function indexBySlug<T extends { readonly slug: string }>(
  items: readonly T[],
): ReadonlyMap<string, T> {
  const map = new Map<string, T>();
  for (const item of items) map.set(item.slug, item);
  return map;
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await fetchPostBySlug(slug);
  if (!post) notFound();

  // Preload the hero cover (the documented LCP element) — `sizes` must match
  // PostCover exactly or the browser fetches the wrong variant.
  if (post.coverImage) {
    preloadLcpImage({
      src: post.coverImage,
      sizes: '(min-width: 1024px) 720px, 90vw',
    });
  }

  const [
    category,
    author,
    related,
    moreInCategory,
    allCategories,
    allAuthors,
    allReviewers,
  ] = await Promise.all([
    fetchCategoryBySlug(post.categorySlug),
    fetchAuthorBySlug(post.authorSlug),
    fetchRelatedPosts(post.slug, post.categorySlug, 3),
    fetchPostsByCategory(post.categorySlug),
    fetchAllCategories(),
    fetchAllAuthors(),
    fetchAllReviewers(),
  ]);

  const categoryBySlug: ReadonlyMap<string, Category> = indexBySlug(allCategories);
  const authorBySlug: ReadonlyMap<string, Author> = indexBySlug(allAuthors);
  const reviewersBySlug: ReadonlyMap<string, Reviewer> = indexBySlug(allReviewers);
  const reviews = post.reviewers ?? [];

  const toc = buildToc(post.blocks);
  const sidebarMore = moreInCategory
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  // Medical/editorial reviewers → schema.org reviewedBy (E-E-A-T for YMYL content).
  const reviewerNames = reviews
    .map((review) => reviewersBySlug.get(review.reviewerSlug)?.name)
    .filter((name): name is string => Boolean(name));

  return (
    <>
      {/*
        Tighter top padding than the site-wide `.section` class — editorial
        rhythm prefers the title close to the header (32-56px breathing
        room) instead of the marketing-page 64-112px. Bottom padding stays
        generous since the related-posts section sits below.
      */}
      <article className="pt-8 pb-16 md:pt-12 md:pb-24 lg:pt-14 lg:pb-28">
        <div className="container">
          <PageEvent
            name="view_post"
            params={{ slug: post.slug, category: post.categorySlug }}
          />
          {post.seo?.structuredDataEnabled !== false ? (
            <>
              <ArticleJsonLd
                title={post.title}
                description={post.seo?.description ?? post.excerpt}
                url={`${SITE_URL}/blog/${post.slug}`}
                publishedAt={post.publishedAt}
                authorName={author?.name ?? 'Testavia'}
                authorPath={author ? `/blog/author/${author.slug}` : undefined}
                image={post.coverImage}
                modifiedAt={post.seo?.lastModified}
                schemaType={post.seo?.schemaType}
                articleSection={category?.name}
                reviewerNames={reviewerNames}
              />
              <BreadcrumbJsonLd
                items={[
                  { name: 'Home', path: '/' },
                  { name: 'Blog', path: '/blog' },
                  ...(category
                    ? [{ name: category.name, path: `/blog/category/${category.slug}` }]
                    : []),
                  { name: post.title, path: `/blog/${post.slug}` },
                ]}
              />
            </>
          ) : null}

          {/*
            Two-column grid. The grid defaults to `align-items: stretch`,
            so the aside fills the height of the article column — that
            gives `position: sticky` inside the aside something to stick
            against. The sticky boundary is the grid row, so the sidebar
            releases naturally when the article column ends (after
            AuthorCard). RelatedPosts lives outside the grid as a
            full-width "keep reading" footer.
          */}
          <div className="grid gap-10 md:gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16 xl:gap-20">
            <div className="min-w-0 mx-auto w-full max-w-[720px] lg:mx-0">
              <PostHero
                post={post}
                category={category}
                author={author}
                reviews={reviews}
                reviewersBySlug={reviewersBySlug}
              />
              <PostBody blocks={post.blocks} />
              {author ? <AuthorCard author={author} /> : null}
            </div>

            <aside className="hidden min-w-0 lg:block">
              <div className="lg:sticky lg:top-24">
                <PostSidebar
                  category={category}
                  toc={toc}
                  moreInCategory={sidebarMore}
                />
              </div>
            </aside>
          </div>
        </div>
      </article>

      {/*
        Related posts — full-width footer section beneath the grid. Border
        + tinted background visually separate it from the article body
        and signal "you have left the post." Same container width as the
        article, so the row list stays readable.
      */}
      {related.length > 0 ? (
        <section className="border-t border-border bg-bg-tint">
          <div className="container max-w-3xl py-16 md:py-20">
            <RelatedPosts
              posts={related}
              categoryBySlug={categoryBySlug}
              authorBySlug={authorBySlug}
            />
          </div>
        </section>
      ) : null}
    </>
  );
}
