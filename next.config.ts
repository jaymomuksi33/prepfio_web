import { createRequire } from 'node:module';
import type { NextConfig } from 'next';
import { hiddenPageRedirects, standInFor } from './src/modules/core/lib/hidden-pages';

const requireFrom = createRequire(import.meta.url);

// --- Distributed cache handler ---------------------------------------------
// On multi-instance App Hosting, Next's built-in "use cache" handler keeps tag-
// invalidation state per-process, so revalidateTag() only reaches the instance
// that caught the webhook. Opt into the Redis-coordinated handler ONLY when
// REDIS_URL is configured — without it, Next's battle-tested default is used and
// nothing changes. See cache-handlers/redis-cache-handler.cjs and
// /var/www/docs/nextjs-firebase-cache-invalidation.md.
const cacheHandlers = process.env.REDIS_URL
  ? { default: requireFrom.resolve('./cache-handlers/redis-cache-handler.cjs') }
  : undefined;

// --- Security headers -------------------------------------------------------
// Origins come from env (the single source) and FAIL HARD when a required one
// is missing — no hardcoded-domain fallbacks to silently mask misconfiguration.
// The CSP is ENFORCED IN PRODUCTION ONLY: `next dev` needs 'unsafe-eval' for
// HMR/React-Refresh that prod doesn't, so gating avoids weakening the prod
// policy just to satisfy dev.
const isProd = process.env.NODE_ENV === 'production';

/** Resolve a required env URL to its origin, or fail the build loudly. */
function requiredOrigin(envKey: string): string {
  const raw = process.env[envKey];
  if (!raw) {
    throw new Error(
      `[next.config] Required env ${envKey} is not set — refusing to build with an unknown origin.`,
    );
  }
  return new URL(raw).origin;
}

// Allowed remote image hosts — the single source for BOTH next/image and the
// CSP `img-src` below, so the two can't drift.
// Only PrepFio hosts are listed. scripts/rebrand-cdn-urls.sh has now run, so
// all 205 asset URLs in CMS content resolve to cdn.prepfio.com and the old
// entries were removed in the same change — this list is what next/image will
// accept and what the CSP img-src will allow, so a stale host here silently
// breaks every content image.
const imageRemotePatterns = [
  { protocol: 'https', hostname: 'cdn.prepfio.com' },
  { protocol: 'https', hostname: 'staging.prepfio.com' },
  { protocol: 'http', hostname: 'prepfio-cms-app.test' },
  { protocol: 'https', hostname: 'prepfio-cms-app.test' },
] satisfies { protocol: 'http' | 'https'; hostname: string }[];
const imageOrigins = Array.from(
  new Set(imageRemotePatterns.map((pattern) => `${pattern.protocol}://${pattern.hostname}`)),
).join(' ');

// Asserted, not used. Nothing in the CSP names the CMS any more — the browser
// never reaches it — but a build that cannot see STATAMIC_BASE would produce a
// site with no content at all, and failing here is louder than discovering it
// on the first request. `requiredOrigin` also rejects a malformed URL.
void requiredOrigin('STATAMIC_BASE');

// The study app serves the diagrams of the sample lessons shown on the curriculum pages. Images only.
const appOrigin = requiredOrigin('NEXT_PUBLIC_APP_URL');

// Fixed third-party service endpoints (universal hosts, not our infrastructure).
const gtm = 'https://www.googletagmanager.com';
// What Google Analytics reports to, from https://developers.google.com/tag-platform/security/guides/csp. It posts to
// analytics.google.com itself, which `*.analytics.google.com` does not match, and with ad features on to google.com and
// DoubleClick as well. Google's per-country domains (google.co.ke and the like) cannot be wildcarded in a policy, so
// the audience pixel sent to them stays blocked; it does not affect what Analytics records.
const googleAnalytics = 'https://*.google-analytics.com https://*.google.com https://*.g.doubleclick.net';
const googleAdsBeacon = 'https://pagead2.googlesyndication.com';
const facebook = { script: 'https://connect.facebook.net', img: 'https://www.facebook.com' };
// Course walkthrough videos are embedded as YouTube iframes (hero.heroVideoUrl).
const youtube = 'https://www.youtube.com https://www.youtube-nocookie.com';

const contentSecurityPolicy = [
  `default-src 'self'`,
  `base-uri 'self'`,
  `object-src 'none'`,
  `frame-ancestors 'none'`,
  // No CMS origin here or in connect-src. Nothing in the browser fetches or
  // posts to it — every read is a Server Component and every write goes
  // through a route handler on this origin — so naming it only published the
  // hostname in a response header on every request.
  `form-action 'self'`,
  // GTM + inline JSON-LD/dataLayer need 'unsafe-inline'; no 'unsafe-eval' in prod.
  `script-src 'self' 'unsafe-inline' ${gtm} ${facebook.script} https://*.google-analytics.com`,
  `style-src 'self' 'unsafe-inline'`,
  `img-src 'self' data: blob: ${imageOrigins} ${appOrigin} ${gtm} ${googleAnalytics} ${facebook.img}`,
  `font-src 'self' data:`,
  `connect-src 'self' ${gtm} ${googleAnalytics} ${googleAdsBeacon} ${facebook.script}`,
  `frame-src ${gtm} ${youtube}`,
  `upgrade-insecure-requests`,
]
  .join('; ')
  .replace(/\s+/g, ' ')
  .trim();

// Disable powerful browser features this marketing site never uses.
const permissionsPolicy =
  'accelerometer=(), camera=(), geolocation=(), gyroscope=(), microphone=(), payment=(), usb=()';

const nextConfig: NextConfig = {
  // Dev build dir: next dev uses .next-dev via NEXT_DIST_DIR so it does not
  // clobber the .next that pm2 (next start) serves. See /var/www/README.md.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  // `redis` is required at runtime by the cache handler, not bundled.
  serverExternalPackages: ['redis'],

  // Redis-coordinated "use cache" handler — only when REDIS_URL is set (see above).
  ...(cacheHandlers ? { cacheHandlers } : {}),

  compiler: {
    removeConsole:
      process.env.NODE_ENV === 'production'
        ? { exclude: ['error', 'warn'] }
        : false,
  },

  productionBrowserSourceMaps: false,
  compress: true,

  images: {
    remotePatterns: imageRemotePatterns,
    deviceSizes: [320, 480, 640, 768, 1024, 1280, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 192, 256, 320, 384, 512],
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 80, 90],
    minimumCacheTTL: 31536000,
  },

  // Firebase App Hosting's CDN honours `stale-while-revalidate`, and Next's
  // default `expireTime` is 31536000 — a full YEAR. A prerendered page can
  // therefore be served stale from the edge indefinitely: revalidateTag purges
  // Next's own cache but never the CDN copy.
  //
  // `s-maxage` (how often the edge revalidates) is unchanged, so this adds no
  // origin load — it only bounds how stale a served copy may be while that
  // revalidation is in flight. Matches `x-nextjs-stale-time: 300`.
  expireTime: 300,

  cacheComponents: true,

  experimental: {
    // Cap build parallelism. nproc reports 14 on this dev box but only 2 are
    // P-cores (Core Ultra 7 155U: 2P + 8E + 2LP-E). Next sizes its worker pool
    // from nproc, oversubscribing the fast cores ~3.5x and pushing the package
    // into its thermal limit, where every core clocks down. Fewer workers
    // finishes sooner. Raise this on a CI box with real sustained cores.
    cpus: 4,
    // Prerendering 205 posts saturated the CMS and tripped the 50s `use cache`
    // timeout, killing the build. It looked like a code bug — Next's error names
    // params/searchParams/cookies — but it is pure resource contention: a
    // DIFFERENT page died each run, including a plain marketing page, and every
    // cached function here takes primitives.
    //
    // Next's defaults are ~8 workers x 8 concurrency = up to 64 concurrent page
    // renders, each firing several GraphQL calls, and `staticGenerationRetryCount`
    // defaults to undefined — ZERO retries, so one slow response discards the
    // entire run.
    //
    // Measured, nothing else running: default -> fails every time (3/3);
    // concurrency 4 -> 3/3 pass in ~2 min. One of those runs hit 2 timeouts and
    // still exited 0, which is the retry earning its place. Both settings are
    // load-bearing: the cap makes timeouts rare, the retry absorbs the rest.
    staticGenerationRetryCount: 2,
    staticGenerationMaxConcurrency: 4,

    serverActions: { bodySizeLimit: '10mb' },
    inlineCss: true,
    webVitalsAttribution: ['FCP', 'LCP', 'CLS', 'TTFB', 'INP'],
  },

  allowedDevOrigins: ['http://localhost:4062', 'http://prepfio-cms-web.test'],

  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: permissionsPolicy },
          ...(isProd ? [{ key: 'Content-Security-Policy', value: contentSecurityPolicy }] : []),
        ],
      },
      {
        source: '/_next/image/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        source: '/_next/static/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },

  async redirects() {
    const moved = [
      { source: '/exams', destination: '/courses', permanent: true },
      { source: '/exams/nclex', destination: '/nclex', permanent: true },
      { source: '/exams/nclex/rn', destination: '/nclex-rn', permanent: true },
      { source: '/exams/nclex/pn', destination: '/nclex-pn', permanent: true },
      { source: '/exams/teas', destination: '/pre-nursing/teas-7', permanent: true },
      { source: '/exams/hesi', destination: '/pre-nursing', permanent: true },
      { source: '/exams/hesi/a2', destination: '/pre-nursing/hesi-a2', permanent: true },
      { source: '/exams/hesi/exit', destination: '/nursing-school', permanent: true },
      { source: '/exams/ccrn', destination: '/ccrn', permanent: true },
      { source: '/exams/fnp', destination: '/nurse-practitioner/fnp', permanent: true },
      { source: '/exams/fnp/aanp', destination: '/nurse-practitioner/fnp', permanent: true },
      { source: '/exams/fnp/ancc', destination: '/nurse-practitioner/fnp', permanent: true },
      { source: '/exams/agnp', destination: '/nurse-practitioner/agnp', permanent: true },
      { source: '/exams/pmhnp', destination: '/nurse-practitioner/pmhnp', permanent: true },
      // Legacy testavia.com marketing paths (bare slugs) per the "CTA Button
      // Mapping: Legacy → Preview" doc. The old nav/footer linked these and they
      // 404 in the new app, so 301 them to their current equivalents. (/nclex
      // already exists as the hub route, so it needs no redirect.)
      { source: '/teas', destination: '/pre-nursing/teas-7', permanent: true },
      { source: '/nursing', destination: '/nursing-school', permanent: true },
      // Legacy `/questions/*` answer pages (retired for thin content) funnel into
      // the `/questions` marketing landing. `:path+` (one-or-more) leaves the bare
      // `/questions` landing untouched so it renders instead of self-redirecting.
      { source: '/questions/:path+', destination: '/questions', permanent: true },
      // Rebrand slug move. The post's CMS filename — which is what Statamic
      // derives the slug from — changed with the rebrand, so the indexed URL
      // would otherwise 404 and drop its link equity. This is the only post
      // whose slug carried the old brand name.
      {
        source: '/blog/testavia-vs-ati-teas',
        destination: '/blog/prepfio-vs-ati-teas',
        permanent: true,
      },
      // NOTE: host canonicalization (www/preview/*.hosted.app → apex) lives in
      // `src/proxy.ts`, not here — `has:host` redirects do not fire reliably
      // behind App Hosting's proxy/CDN, whereas the proxy runs before render.
    ];

    // A hidden page is never the end of an older address: it leads to whatever stands in for the page.
    return [...hiddenPageRedirects(), ...moved.map((rule) => ({ ...rule, destination: standInFor(rule.destination) }))];
  },
};

export default nextConfig;
