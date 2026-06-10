import type { Metadata } from 'next';
import {
  fetchAllAuthors,
  fetchAllCategories,
  fetchAllPosts,
  fetchFeaturedPosts,
} from '@/modules/blog/lib/api-client';
import { fetchPageSeo } from '@/modules/pages/lib/api-client';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { BlogIndexHero } from '@/modules/blog/components/index/blog-index-hero';
import { CategoryStrip } from '@/modules/blog/components/index/category-strip';
import { FeaturedRow } from '@/modules/blog/components/index/featured-row';
import { PostGrid } from '@/modules/blog/components/index/post-grid';
import { NewsletterBanner } from '@/modules/blog/components/banners/newsletter-banner';
import type { Author, Category } from '@/modules/blog/types';
import Link from 'next/link';
import { LayoutTemplate } from 'lucide-react';

export async function generateMetadata(): Promise<Metadata> {
  const seo = await fetchPageSeo('blog-index');
  return buildMetadata({ title: seo.title, description: seo.description, path: '/blog' });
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

export default async function BlogIndex() {
  const [allPosts, featuredPosts, categories, authors] = await Promise.all([
    fetchAllPosts(),
    fetchFeaturedPosts(),
    fetchAllCategories(),
    fetchAllAuthors(),
  ]);

  const categoryBySlug: ReadonlyMap<string, Category> = indexBySlug(categories);
  const authorBySlug: ReadonlyMap<string, Author> = indexBySlug(authors);

  const heroPost = featuredPosts[0] ?? null;
  const secondaryFeatured = featuredPosts.slice(1, 3);
  const featuredSlugs = new Set(featuredPosts.map((p) => p.slug));
  const recentPosts = allPosts.filter((p) => !featuredSlugs.has(p.slug));

  return (
    <section className="section">
      <div className="container space-y-14">
        <BlogIndexHero
          featuredPost={heroPost}
          category={heroPost ? categoryBySlug.get(heroPost.categorySlug) ?? null : null}
          author={heroPost ? authorBySlug.get(heroPost.authorSlug) ?? null : null}
        />

        <CategoryStrip categories={categories} active={null} />

        {secondaryFeatured.length > 0 ? (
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
              {recentPosts.length} {recentPosts.length === 1 ? 'post' : 'posts'}
            </p>
          </header>
          <PostGrid
            posts={recentPosts}
            categoryBySlug={categoryBySlug}
            authorBySlug={authorBySlug}
            columns={2}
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
      </div>
    </section>
  );
}
