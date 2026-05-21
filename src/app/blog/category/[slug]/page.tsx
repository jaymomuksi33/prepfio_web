import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  fetchAllAuthors,
  fetchAllCategories,
  fetchAllCategorySlugs,
  fetchCategoryBySlug,
  fetchPostsByCategory,
} from '@/modules/blog/lib/api-client';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { CategoryHero } from '@/modules/blog/components/category/category-hero';
import { CategoryStrip } from '@/modules/blog/components/index/category-strip';
import { PostGrid } from '@/modules/blog/components/index/post-grid';
import type { Author, Category } from '@/modules/blog/types';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await fetchAllCategorySlugs();
  if (slugs.length === 0) return [{ slug: '__build_placeholder__' }];
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await fetchCategoryBySlug(slug);
  if (!category) return { title: 'Category not found' };
  return buildMetadata({
    title: `${category.name} — Testavia`,
    description: category.description,
    path: `/blog/category/${category.slug}`,
  });
}

function indexBySlug<T extends { readonly slug: string }>(
  items: readonly T[],
): ReadonlyMap<string, T> {
  const map = new Map<string, T>();
  for (const item of items) map.set(item.slug, item);
  return map;
}

export default async function CategoryArchivePage({ params }: PageProps) {
  const { slug } = await params;
  const category = await fetchCategoryBySlug(slug);
  if (!category) notFound();

  const [posts, categories, authors] = await Promise.all([
    fetchPostsByCategory(slug),
    fetchAllCategories(),
    fetchAllAuthors(),
  ]);

  const categoryBySlug: ReadonlyMap<string, Category> = indexBySlug(categories);
  const authorBySlug: ReadonlyMap<string, Author> = indexBySlug(authors);

  return (
    <section className="section">
      <div className="container space-y-12">
        <CategoryHero category={category} postCount={posts.length} />
        <CategoryStrip categories={categories} active={category.slug} />
        <PostGrid
          posts={posts}
          categoryBySlug={categoryBySlug}
          authorBySlug={authorBySlug}
          columns={3}
          emptyMessage={`No posts in ${category.name} yet. Check back soon.`}
        />
      </div>
    </section>
  );
}
