import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/modules/core/lib/env';

/**
 * AI/LLM crawlers we explicitly welcome — the training, search-index, and
 * user-fetch agents for the major assistants. Naming them (rather than leaning
 * on the `*` wildcard alone) is the GEO best practice: an explicit opt-in that
 * survives any future tightening of the wildcard and documents intent.
 */
const AI_CRAWLERS = [
  'GPTBot', //            OpenAI training crawler
  'OAI-SearchBot', //     ChatGPT Search index
  'ChatGPT-User', //      fires when a user asks ChatGPT to read a URL
  'ClaudeBot', //         Anthropic
  'PerplexityBot', //     Perplexity
  'Googlebot-Extended', // Google AI Overviews / Gemini training opt-in
] as const;

/**
 * Paths kept out of every index: internal APIs and the fixture-rendered
 * banner-kit (an editorial reference + deploy smoke-test, also page-level
 * noindex'd). Shared by the wildcard and the AI-crawler rules so the policy
 * is defined once.
 */
const DISALLOWED_PATHS = ['/api/', '/blog/banner-kits'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: DISALLOWED_PATHS },
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: '/',
        disallow: DISALLOWED_PATHS,
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
