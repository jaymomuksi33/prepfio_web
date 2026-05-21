import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { fetchAllPosts } from '@/modules/blog/lib/api-client';
import { buildMetadata } from '@/modules/seo/lib/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'Blog',
  description:
    'Strategy, study plans, and pass stories from the Testavia content team — written by practicing nurses.',
  path: '/blog',
});

export default async function BlogIndex() {
  const posts = await fetchAllPosts();
  return (
    <section className="section">
      <div className="container space-y-12">
        <header className="space-y-3">
          <span className="eyebrow">Blog</span>
          <h1 className="display-h1 max-w-3xl">
            Strategy from the floor. <span className="display-accent">Stories from the test centre.</span>
          </h1>
        </header>

        <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <li
              key={p.id}
              className="group flex flex-col gap-4 rounded-3xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              {p.coverImage ? (
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-bg-tint">
                  <Image
                    src={p.coverImage}
                    alt={p.title}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ) : null}
              <div className="flex items-center gap-3 font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                <span>{p.category}</span>
                <span>·</span>
                <span>{p.readingMinutes} min read</span>
              </div>
              <h2 className="font-display text-2xl leading-tight tracking-tight">
                <Link href={`/blog/${p.slug}`} className="transition-colors group-hover:text-accent">
                  {p.title}
                </Link>
              </h2>
              <p className="text-sm leading-relaxed text-ink-soft">{p.excerpt}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
