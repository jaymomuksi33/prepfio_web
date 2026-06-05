/**
 * `/llms.txt` — an LLM-readable index of the site (llmstxt.org convention).
 * --------------------------------------------------------------------------
 * Perplexity, ChatGPT Search, and Claude-with-web read this first when asked
 * about Testavia, so it's the canonical "what this site is + where everything
 * lives" digest. Fully CP-driven: brand/nav/course catalog come from the
 * `settings` global, posts/categories from their collections — nothing is
 * hardcoded here, so it tracks the CMS automatically. Shares cache tags with
 * the pages it indexes, so a CMS save flushes it alongside them.
 */

import { cacheLife, cacheTag } from 'next/cache';
import { fetchSiteGlobals } from '@/modules/globals/lib/api-client';
import { fetchAllPosts, fetchAllCategories } from '@/modules/blog/lib/api-client';
import { SITE, SITE_NAME, absoluteUrl } from '@/modules/seo/lib/site';

/** Collapse whitespace/newlines so a CMS string fits one markdown bullet. */
function oneLine(value: string): string {
  return value.replace(/\s+/g, ' ').trim();
}

/** `- [Label](abs-url): description` — description omitted when blank. */
function linkBullet(label: string, href: string, description?: string): string {
  const url = absoluteUrl(href) ?? SITE;
  const tail = description ? `: ${oneLine(description)}` : '';
  return `- [${oneLine(label)}](${url})${tail}`;
}

async function buildLlmsTxt(): Promise<string> {
  'use cache';
  cacheTag('globals', 'posts', 'categories');
  cacheLife({ revalidate: 3600 });

  // A CMS hiccup must degrade gracefully — a partial index beats a 500.
  const [globals, posts, categories] = await Promise.all([
    fetchSiteGlobals(),
    fetchAllPosts().catch(() => [] as const),
    fetchAllCategories().catch(() => [] as const),
  ]);
  const { brand, nav, courseMenu, hero, footer } = globals;

  const sections: string[] = [`# ${SITE_NAME}`, '', `> ${oneLine(brand.tagline)}`];

  sections.push('', `## What ${SITE_NAME} Is`, '', oneLine(footer.description));

  sections.push('', '## Main Sections', '');
  sections.push(linkBullet('Home', '/', brand.tagline));
  for (const link of nav) sections.push(linkBullet(link.label, link.href));

  // Course catalog, grouped exactly as the CP nav groups it.
  sections.push('', '## Exam Prep Courses', '');
  for (const group of courseMenu.groups) {
    sections.push(`### ${oneLine(group.label)}`);
    for (const link of group.links) {
      sections.push(linkBullet(link.label, link.href, link.meta));
    }
    sections.push('');
  }

  if (posts.length > 0) {
    sections.push('## Blog Guides', '');
    for (const post of posts) {
      sections.push(linkBullet(post.title, `/blog/${post.slug}`, post.excerpt));
    }
    sections.push('');
  }

  if (categories.length > 0) {
    sections.push('## Categories', '');
    for (const category of categories) {
      sections.push(
        linkBullet(
          category.name,
          `/blog/category/${category.slug}`,
          category.description || category.tagline,
        ),
      );
    }
    sections.push('');
  }

  // Citable, CP-authored facts an LLM can quote verbatim.
  sections.push('## Key Facts', '');
  if (hero.eyebrow) sections.push(`- ${oneLine(hero.eyebrow)}`);
  if (courseMenu.featured.description) {
    sections.push(`- ${oneLine(courseMenu.featured.description)}`);
  }
  if (brand.contactEmail) sections.push(`- Contact: ${brand.contactEmail}`);

  return `${sections.join('\n').trimEnd()}\n`;
}

export async function GET(): Promise<Response> {
  const body = await buildLlmsTxt();
  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
