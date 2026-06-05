import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  fetchAllAuthorSlugs,
  fetchAllAuthors,
  fetchAllCategories,
  fetchAuthorBySlug,
  fetchPostsByAuthor,
} from '@/modules/blog/lib/api-client';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { AuthorProfileJsonLd, BreadcrumbJsonLd } from '@/modules/seo/components/json-ld';
import { AuthorHero } from '@/modules/blog/components/author/author-hero';
import { PostGrid } from '@/modules/blog/components/index/post-grid';
import type { Author, Category } from '@/modules/blog/types';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await fetchAllAuthorSlugs();
  if (slugs.length === 0) return [{ slug: '__build_placeholder__' }];
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const author = await fetchAuthorBySlug(slug);
  if (!author) return { title: 'Author not found' };
  return buildMetadata({
    title: `${author.name} — Testavia`,
    description: `Posts written by ${author.name}, ${author.credentials}. ${author.role} at Testavia.`,
    path: `/blog/author/${author.slug}`,
  });
}

function indexBySlug<T extends { readonly slug: string }>(
  items: readonly T[],
): ReadonlyMap<string, T> {
  const map = new Map<string, T>();
  for (const item of items) map.set(item.slug, item);
  return map;
}

export default async function AuthorArchivePage({ params }: PageProps) {
  const { slug } = await params;
  const author = await fetchAuthorBySlug(slug);
  if (!author) notFound();

  const [posts, categories, authors] = await Promise.all([
    fetchPostsByAuthor(slug),
    fetchAllCategories(),
    fetchAllAuthors(),
  ]);

  const categoryBySlug: ReadonlyMap<string, Category> = indexBySlug(categories);
  const authorBySlug: ReadonlyMap<string, Author> = indexBySlug(authors);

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
        <AuthorHero author={author} postCount={posts.length} />
        <PostGrid
          posts={posts}
          categoryBySlug={categoryBySlug}
          authorBySlug={authorBySlug}
          columns={3}
          emptyMessage={`${author.name} hasn’t published yet.`}
        />
      </div>
    </section>
  );
}
