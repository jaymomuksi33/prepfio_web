import { SITE_URL } from '@/modules/core/lib/env';

/**
 * Single source of truth for the canonical site origin. `SITE_URL` is required
 * env, validated at boot — no literal fallback, so a missing/blank value fails
 * loudly rather than silently serving the wrong origin.
 */
export const SITE = SITE_URL;

export const SITE_NAME = 'PrepFio';

/**
 * What the site says about itself wherever no page says more. It names no exam: which exams are sold is the app's to
 * say, and each exam page describes its own.
 */
export const SITE_TITLE = 'PrepFio: Nursing Exam Preparation Academy';
export const SITE_DESCRIPTION =
  'Structured lessons, realistic practice, and clear explanations for nursing entrance exams, built around the FIO reasoning method.';

/** Open Graph locale (`og:locale` uses the underscore form). Single-language site for now. */
export const SITE_LOCALE = 'en_US';

/**
 * BCP-47 content language for JSON-LD `inLanguage` and any hyphenated-locale
 * consumer. Derived from {@link SITE_LOCALE} so the language is defined once:
 * `en_US` → `en-US`. Change SITE_LOCALE and both forms move together.
 */
export const SITE_LANGUAGE = SITE_LOCALE.replace('_', '-');

/**
 * DOM id of the article's lead-paragraph TL;DR, referenced by BOTH the post
 * template (the element that carries it) and the Article JSON-LD
 * `speakable` selector. Single-sourced here so the schema selector and the
 * rendered anchor can never drift apart.
 */
export const ARTICLE_SUMMARY_ANCHOR_ID = 'post-summary';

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
