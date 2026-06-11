import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  fetchAllAuthors,
  fetchAllCategories,
  fetchAllCategorySlugs,
  fetchCategoryBySlug,
  fetchPostsByCategoryPage,
} from '@/modules/blog/lib/api-client';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { parsePageParam, pageTitleSuffix, pageCanonical } from '@/modules/core/lib/pagination';
import { ServerPagination } from '@/modules/core/components/pagination/server-pagination';
import { CollectionPageJsonLd, BreadcrumbJsonLd } from '@/modules/seo/components/json-ld';
import { CategoryHero } from '@/modules/blog/components/category/category-hero';
import { CategoryStrip } from '@/modules/blog/components/index/category-strip';
import { PostGrid } from '@/modules/blog/components/index/post-grid';
import { PostGridSkeleton } from '@/modules/blog/components/shared/post-grid-skeleton';
import type { Author, Category } from '@/modules/blog/types';

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateStaticParams() {
  const slugs = await fetchAllCategorySlugs();
  if (slugs.length === 0) return [{ slug: '__build_placeholder__' }];
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const [{ slug }, { page }] = await Promise.all([params, searchParams]);
  const category = await fetchCategoryBySlug(slug);
  if (!category) return { title: 'Category not found' };
  const currentPage = parsePageParam(page);
  // Out-of-range pages 404 with a real status before the PPR shell streams
  // (avoids a soft-404). Cached fetch, shared with the page island.
  if (
    currentPage > 1 &&
    (await fetchPostsByCategoryPage(category.slug, currentPage)).items.length === 0
  ) {
    notFound();
  }
  const seo = category.seo;
  return buildMetadata({
    title: `${seo?.title ?? `${category.name} — Testavia`}${pageTitleSuffix(currentPage)}`,
    description: seo?.description ?? category.description,
    path: pageCanonical(`/blog/category/${category.slug}`, currentPage),
    ogImage: seo?.ogImage,
    ogImageAlt: seo?.ogImageAlt,
    ogImageWidth: seo?.ogImageWidth,
    ogImageHeight: seo?.ogImageHeight,
    ogTitle: seo?.ogTitle,
    ogDescription: seo?.ogDescription,
    type: seo?.ogType ?? 'website',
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

/**
 * Dynamic island: reads `?page=N` (request-time, so it lives inside the page's
 * `<Suspense>` boundary) and renders one paginated page of the category
 * archive. The post count in the hero reflects the full match `total`.
 */
async function CategoryArchiveBody({
  category,
  searchParams,
}: {
  category: Category;
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const currentPage = parsePageParam(page);

  const [postsPage, categories, authors] = await Promise.all([
    fetchPostsByCategoryPage(category.slug, currentPage),
    fetchAllCategories(),
    fetchAllAuthors(),
  ]);

  // A page past the end is only reachable via a hand-typed URL — 404, not empty.
  if (currentPage > 1 && postsPage.items.length === 0) notFound();

  const categoryBySlug: ReadonlyMap<string, Category> = indexBySlug(categories);
  const authorBySlug: ReadonlyMap<string, Author> = indexBySlug(authors);

  return (
    <>
      <CategoryHero category={category} postCount={postsPage.total} />
      <CategoryStrip categories={categories} active={category.slug} />
      <PostGrid
        posts={postsPage.items}
        categoryBySlug={categoryBySlug}
        authorBySlug={authorBySlug}
        columns={3}
        emptyMessage={`No posts in ${category.name} yet. Check back soon.`}
      />
      <ServerPagination
        currentPage={currentPage}
        totalPages={postsPage.totalPages}
        baseHref={`/blog/category/${category.slug}`}
      />
    </>
  );
}

export default async function CategoryArchivePage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const category = await fetchCategoryBySlug(slug);
  if (!category) notFound();

  return (
    <section className="section">
      <div className="container space-y-12">
        <CollectionPageJsonLd
          name={category.name}
          description={category.seo?.description ?? category.description}
          path={`/blog/category/${category.slug}`}
        />
        <BreadcrumbJsonLd
          items={[
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: category.name, path: `/blog/category/${category.slug}` },
          ]}
        />
        <Suspense fallback={<PostGridSkeleton columns={3} />}>
          <CategoryArchiveBody category={category} searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
}
