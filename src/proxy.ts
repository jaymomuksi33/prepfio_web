import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Host canonicalization proxy.
 *
 * The App Hosting default origin (`*.hosted.app`) plus the `www` and `preview`
 * subdomains all serve this same backend. `next.config` `has:host` redirects do
 * NOT fire reliably behind App Hosting's proxy/CDN, so we consolidate those
 * hosts onto the canonical apex here with a 308 (the proxy runs before render).
 * Path-only redirects stay in `next.config` — this file handles host rewriting
 * exclusively.
 */

/** Canonical apex host, derived from the single source of truth (fails loud if unset). */
const canonicalHost: string = (() => {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!siteUrl) {
    throw new Error('[proxy] NEXT_PUBLIC_SITE_URL is required for host canonicalization');
  }
  return new URL(siteUrl).host;
})();

/**
 * Pre-rebrand hosts. These are NOT derived from `canonicalHost` — that is the
 * point: they are a different registrable domain, kept here so every inbound
 * link, backlink and indexed URL from the Testavia era lands on the PrepFio
 * apex instead of dying.
 *
 * This only fires if testavia.com is still attached to this App Hosting
 * backend as a custom domain. Detach it and these become dead entries, and the
 * old domain's traffic and search equity go with it — so the domain stays
 * attached until the redirects have been crawled through.
 */
const legacyHosts: readonly string[] = ['testavia.com', 'www.testavia.com'];

/**
 * Non-canonical public hosts that must 308 to the apex.
 *
 * The `*.hosted.app` entry is the App Hosting backend's own default origin,
 * which is publicly reachable and would otherwise serve the whole site as a
 * duplicate of the apex. It is a literal rather than a construction because it
 * identifies ONE backend in ONE project: it changes whenever the backend is
 * recreated, and a stale value fails silently — the duplicate origin simply
 * stays un-redirected. Verified against the live backend on 2026-09-21.
 */
const aliasHosts: ReadonlySet<string> = new Set([
  `www.${canonicalHost}`,
  `preview.${canonicalHost}`,
  'prepfio-cms-web--prepfio.us-east4.hosted.app',
  ...legacyHosts,
]);

/**
 * Resolve the externally-requested host. App Hosting forwards the original host
 * on `x-forwarded-host`; fall back to the `Host` header, then the parsed URL.
 * Strips a possible comma-separated proxy chain and any `:port`.
 */
function requestedHost(request: NextRequest): string {
  const raw =
    request.headers.get('x-forwarded-host') ??
    request.headers.get('host') ??
    request.nextUrl.host;
  return raw.split(',')[0].trim().split(':')[0].toLowerCase();
}

/**
 * 308-redirect www/preview/*.hosted.app to the canonical apex, preserving path
 * and query. All other hosts (the apex itself, internal health checks) pass
 * through untouched.
 */
export function proxy(request: NextRequest): NextResponse {
  if (aliasHosts.has(requestedHost(request))) {
    const url = request.nextUrl.clone();
    url.protocol = 'https:';
    url.host = canonicalHost;
    url.port = '';
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = {
  // Run on every route except Next internals + static assets (no host
  // canonicalization needed there, and skipping avoids needless invocations).
  matcher: ['/((?!_next/static|_next/image).*)'],
};
