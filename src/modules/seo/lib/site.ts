import { SITE_URL } from '@/modules/core/lib/env';

/**
 * Single source of truth for the canonical site origin. `SITE_URL` is required
 * env (validated at boot), so the literal fallback only ever applies in tooling
 * contexts where env isn't loaded.
 */
export const SITE = SITE_URL || 'https://testavia.com';

export const SITE_NAME = 'Testavia';

/** BCP-47-ish OG locale. Single-language site for now. */
export const SITE_LOCALE = 'en_US';

/**
 * X/Twitter handle (without the leading @) used for `twitter:site` /
 * `twitter:creator`. Intentionally empty until the official handle is
 * confirmed — we omit the tags rather than emit a wrong handle and mis-attribute
 * shares. Set this (or wire it from the CP socials) to enable card attribution.
 */
export const TWITTER_HANDLE = '';

/** Resolve a site-relative path to an absolute URL; pass through absolute URLs. */
export function absoluteUrl(input: string | null | undefined): string | undefined {
  if (!input) return undefined;
  if (/^https?:\/\//i.test(input)) return input;
  return input.startsWith('/') ? `${SITE}${input}` : `${SITE}/${input}`;
}
