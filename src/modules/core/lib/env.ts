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
  // Deliberately NOT a NEXT_PUBLIC_ var. Anything prefixed that way is
  // inlined into the client bundle by the compiler, and the CMS origin is
  // exactly what the proxy architecture exists to keep out of the browser.
  STATAMIC_BASE: z.url(),

  // Two DISTINCT credentials, not one value in two headers.
  //
  // STATAMIC_API_TOKEN is sent as X-API-Key and checked by the CMS's own
  // ApiKeyAuth (fail-closed, hash_equals). STATAMIC_GRAPHQL_AUTH_TOKEN is sent
  // as the Bearer token and checked by Statamic's HandleAuthentication, which
  // fails OPEN when its configured token is falsy. They were the same value
  // until 2026-08-25, which made the second header decorative: leaking one
  // credential handed over both. Separate Secret Manager entries now.
  //
  // Both are `.min(1)` and required, so a build missing either fails here
  // rather than serving a site with no content.
  STATAMIC_API_TOKEN: z.string().min(1),
  STATAMIC_GRAPHQL_AUTH_TOKEN: z.string().min(1),

  // Public site origin used for canonicals, sitemap, OG
  NEXT_PUBLIC_SITE_URL: z.url(),

  // On-demand revalidation secrets
  REVALIDATE_SECRET: z.string().min(1),
  STATAMIC_WEBHOOK_SECRET: z.string().min(1),

  // Customers' dashboard origin — the app subdomain (e.g. https://app.prepfio.com)
  // that auth CTAs (register, login) link out to. Required: every CTA derives its
  // destination from this base, so a missing value should fail the build, not fall back.
  NEXT_PUBLIC_APP_URL: z.url(),

  // Origin of the PrepFio study app (e.g. https://study.prepfio.com) whose open
  // `GET /api/v1/catalog` says which programs are really running. The site only
  // advertises what that answers with. Server-only and required: pointing at the
  // wrong app would advertise the wrong exams, so a missing value fails the build.
  PREPFIO_API_URL: z.url(),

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
 * Client-side trap for {@link ENV}. `ENV` is **server-only**: secrets are never
 * shipped to the browser bundle, and public values are read via the
 * `NEXT_PUBLIC_*` exports below — not via `ENV`. Rather than fill required fields
 * with fake empty strings (which would let a stray client read return
 * silently-wrong data), any read on the client **throws loudly**. No
 * client-bundled code reads `ENV` today; this keeps it that way and turns any
 * future misuse into an obvious crash instead of a silent `''`.
 */
function clientEnvTrap(): ServerEnv {
  return new Proxy(Object.create(null), {
    get(_target, key) {
      throw new Error(
        `ENV.${String(key)} was read in the browser. ENV is server-only — ` +
          `read the NEXT_PUBLIC_* constants instead.`,
      );
    },
  });
}

/**
 * Validated server-side environment. `ServerEnvSchema.parse` fails loud at boot
 * if any required variable is missing or empty. On the client, reading any field
 * throws (see {@link clientEnvTrap}) — never a silent empty value.
 */
export const ENV =
  typeof window === 'undefined' ? ServerEnvSchema.parse(process.env) : clientEnvTrap();

const trimSlash = (u: string) => u.replace(/\/$/, '');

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
 * Customers' dashboard origin — the app subdomain (no trailing slash). Auth CTAs
 * (register, login) derive their destinations from this base; see
 * {@link import('./routes').appUrls}. Required env, validated at boot; no
 * hardcoded fallback, so a missing value fails loudly instead of pointing users
 * at a wrong/dead host.
 */
export const APP_URL = trimSlash(
  typeof window === 'undefined'
    ? ENV.NEXT_PUBLIC_APP_URL
    : process.env.NEXT_PUBLIC_APP_URL ?? '',
);

export {
  CACHE_DURATION_PAGE,
  CACHE_DURATION_CONTENT,
  CACHE_DURATION_LISTINGS,
} from './cache';
