/**
 * Environment variable schema. Server-side reads use the validated `ENV` object;
 * client-side reads use the build-time-replaced `NEXT_PUBLIC_*` constants.
 *
 * Statamic keys are REQUIRED: the CP is the single source of truth for all
 * content and there is no mock fallback, so a missing endpoint or token fails
 * loudly here at boot rather than serving stale placeholder copy.
 */
import * as z from 'zod';

const ServerEnvSchema = z.object({
  // Statamic CMS endpoints — required; the app reads all content live.
  STATAMIC_BASE: z.url(),
  NEXT_PUBLIC_STATAMIC_BASE: z.url(),
  STATAMIC_API_TOKEN: z.string().min(1),

  // Public site origin used for canonicals, sitemap, OG
  NEXT_PUBLIC_SITE_URL: z.url(),

  // On-demand revalidation secrets
  REVALIDATE_SECRET: z.string().min(1),
  STATAMIC_WEBHOOK_SECRET: z.string().min(1),

  // Signup destination — the app subdomain that signup CTAs link out to. Required:
  // every CTA depends on it, so a missing value should fail the build, not fall back.
  NEXT_PUBLIC_SIGNUP_URL: z.url(),

  // Optional analytics
  NEXT_PUBLIC_GA_MEASUREMENT_ID: z.string().optional(),

  // Optional: Redis connection string for the distributed "use cache" handler
  // (cache-handlers/redis-cache-handler.cjs). When set, revalidateTag is
  // coordinated across App Hosting instances; absent, Next's in-memory handler
  // is used. The handler reads process.env.REDIS_URL directly (it loads before
  // this module); declared here for visibility + boot-time validation.
  REDIS_URL: z.url().optional(),

  // Local dev only — accept self-signed certs against Herd
  NODE_TLS_REJECT_UNAUTHORIZED: z.string().optional(),
});

type ServerEnv = z.infer<typeof ServerEnvSchema>;

/**
 * Validated server-side environment. Reading any field on the client returns undefined.
 */
export const ENV =
  typeof window === 'undefined'
    ? ServerEnvSchema.parse(process.env)
    : ({} as ServerEnv);

const trimSlash = (u: string) => u.replace(/\/$/, '');

/** Public Statamic origin (no trailing slash). Safe on server + client. */
export const STATAMIC_PUBLIC = trimSlash(
  typeof window === 'undefined'
    ? ENV.NEXT_PUBLIC_STATAMIC_BASE ?? ''
    : process.env.NEXT_PUBLIC_STATAMIC_BASE ?? '',
);

/** Server-only Statamic origin used for proxied requests (no trailing slash). */
export const STATAMIC_SERVER =
  typeof window === 'undefined' ? trimSlash(ENV.STATAMIC_BASE ?? '') : '';

/** Public site origin (no trailing slash). Safe on server + client. */
export const SITE_URL = trimSlash(
  typeof window === 'undefined'
    ? ENV.NEXT_PUBLIC_SITE_URL
    : process.env.NEXT_PUBLIC_SITE_URL ?? '',
);

/**
 * Where signup CTAs send users — the app subdomain (no trailing slash).
 * Required env, validated at boot; no hardcoded fallback, so a missing value
 * fails loudly instead of pointing users at a wrong/dead host.
 */
export const SIGNUP_URL = trimSlash(
  typeof window === 'undefined'
    ? ENV.NEXT_PUBLIC_SIGNUP_URL
    : process.env.NEXT_PUBLIC_SIGNUP_URL ?? '',
);

/** Google Analytics measurement ID (empty string when unset). */
export const GA_MEASUREMENT_ID =
  (typeof window === 'undefined'
    ? ENV.NEXT_PUBLIC_GA_MEASUREMENT_ID
    : process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) || '';

export {
  CACHE_DURATION_PAGE,
  CACHE_DURATION_CONTENT,
  CACHE_DURATION_LISTINGS,
} from './cache';
