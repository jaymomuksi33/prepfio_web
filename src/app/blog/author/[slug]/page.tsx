import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  fetchAllAuthorSlugs,
  fetchAllAuthors,
  fetchAllCategories,
  fetchAuthorBySlug,
  fetchPostsByAuthorPage,
} from '@/modules/blog/lib/api-client';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { parsePageParam, pageTitleSuffix, pageCanonical } from '@/modules/core/lib/pagination';
import { ServerPagination } from '@/modules/core/components/pagination/server-pagination';
import { AuthorProfileJsonLd, BreadcrumbJsonLd } from '@/modules/seo/components/json-ld';
import { AuthorHero } from '@/modules/blog/components/author/author-hero';
import { PostGrid } from '@/modules/blog/components/index/post-grid';
import { PostGridSkeleton } from '@/modules/blog/components/shared/post-grid-skeleton';
import type { Author, Category } from '@/modules/blog/types';

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateStaticParams() {
  const slugs = await fetchAllAuthorSlugs();
  if (slugs.length === 0) return [{ slug: '__build_placeholder__' }];
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const [{ slug }, { page }] = await Promise.all([params, searchParams]);
  const author = await fetchAuthorBySlug(slug);
  if (!author) return { title: 'Author not found' };
  const currentPage = parsePageParam(page);
  // Out-of-range pages 404 with a real status before the PPR shell streams
  // (avoids a soft-404). Cached fetch, shared with the page island.
  if (
    currentPage > 1 &&
    (await fetchPostsByAuthorPage(author.id, currentPage)).items.length === 0
  ) {
    notFound();
  }
  return buildMetadata({
    title: `${author.name} — Testavia${pageTitleSuffix(currentPage)}`,
    description: `Posts written by ${author.name}, ${author.credentials}. ${author.role} at Testavia.`,
    path: pageCanonical(`/blog/author/${author.slug}`, currentPage),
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
 * `<Suspense>` boundary) and renders one paginated page of the author's posts,
 * filtered by the author's entry id. The hero count reflects the full `total`.
 */
async function AuthorArchiveBody({
  author,
  searchParams,
}: {
  author: Author;
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const currentPage = parsePageParam(page);

  const [postsPage, categories, authors] = await Promise.all([
    fetchPostsByAuthorPage(author.id, currentPage),
    fetchAllCategories(),
    fetchAllAuthors(),
  ]);

  // A page past the end is only reachable via a hand-typed URL — 404, not empty.
  if (currentPage > 1 && postsPage.items.length === 0) notFound();

  const categoryBySlug: ReadonlyMap<string, Category> = indexBySlug(categories);
  const authorBySlug: ReadonlyMap<string, Author> = indexBySlug(authors);

  return (
    <>
      <AuthorHero author={author} postCount={postsPage.total} />
      <PostGrid
        posts={postsPage.items}
        categoryBySlug={categoryBySlug}
        authorBySlug={authorBySlug}
        columns={3}
        emptyMessage={`${author.name} hasn’t published yet.`}
      />
      <ServerPagination
        currentPage={currentPage}
        totalPages={postsPage.totalPages}
        baseHref={`/blog/author/${author.slug}`}
      />
    </>
  );
}

export default async function AuthorArchivePage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const author = await fetchAuthorBySlug(slug);
  if (!author) notFound();

  return (
    <section className="section">
      <div className="container space-y-12">
        <AuthorProfileJsonLd author={author} path={`/blog/author/${author.slug}`} />
        <BreadcrumbJsonLd
          items={[
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: author.name, path: `/blog/author/${author.slug}` },
          ]}
        />
        <Suspense fallback={<PostGridSkeleton columns={3} />}>
          <AuthorArchiveBody author={author} searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
}
