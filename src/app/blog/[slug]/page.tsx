import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { fetchAllPostSlugs, fetchPostBySlug } from '@/modules/blog/lib/api-client';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { ArticleJsonLd } from '@/modules/seo/components/json-ld';
import { SITE_URL } from '@/modules/core/lib/env';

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
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    ogImage: post.coverImage ?? undefined,
    type: 'article',
    publishedTime: post.publishedAt,
    authors: [post.authorName],
  });
}

function renderBody(content: string): string {
  // Light-touch markdown → HTML for the mock posts. When Statamic Bard is wired,
  // swap this for the proper Bard renderer (see twigera's bard-html module).
  return content
    .split(/\n\n+/)
    .map((block) => {
      if (block.startsWith('## ')) {
        return `<h2>${block.replace(/^## /, '')}</h2>`;
      }
      return `<p>${block.replace(/\n/g, '<br/>')}</p>`;
    })
    .join('');
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await fetchPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="section">
      <div className="container max-w-3xl space-y-8">
        <ArticleJsonLd
          title={post.title}
          description={post.excerpt}
          url={`${SITE_URL}/blog/${post.slug}`}
          publishedAt={post.publishedAt}
          authorName={post.authorName}
          image={post.coverImage ?? undefined}
        />
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground"
        >
          ← Back to all posts
        </Link>
        <header className="space-y-4">
          <div className="flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
            <span>{post.category}</span>
            <span>·</span>
            <time dateTime={post.publishedAt}>
              {new Date(post.publishedAt).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </time>
            <span>·</span>
            <span>{post.readingMinutes} min read</span>
          </div>
          <h1 className="display-h1">{post.title}</h1>
          <p className="lead">{post.excerpt}</p>
        </header>

        {post.coverImage ? (
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-bg-tint">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              sizes="(min-width: 1024px) 720px, 90vw"
              className="object-cover"
            />
          </div>
        ) : null}

        <div
          className="prose prose-lg max-w-none prose-headings:font-display prose-headings:font-normal prose-headings:tracking-tight prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-4 prose-p:text-ink-soft prose-p:leading-relaxed prose-strong:text-foreground"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: renderBody(post.content) }}
        />

        <footer className="rounded-3xl border border-border bg-card p-6">
          <p className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
            Written by
          </p>
          <p className="mt-1 font-display text-xl tracking-tight">{post.authorName}</p>
          <p className="mt-2 text-sm text-ink-soft">{post.authorBio}</p>
        </footer>
      </div>
    </article>
  );
}
