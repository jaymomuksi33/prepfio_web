/**
 * Thin wrapper over the GTM `dataLayer`. Page-surface and engagement events
 * push through here so call sites never touch `window` directly.
 *
 * GA4 event parameters must be primitives, so params are constrained to
 * string/number/boolean — this is both type-safe and the actual contract GTM
 * forwards to GA4.
 */

/** Allowed shape for analytics event parameters (GA4 accepts primitives only). */
export type AnalyticsParams = Record<string, string | number | boolean>;

interface DataLayerEvent extends AnalyticsParams {
  event: string;
}

declare global {
  interface Window {
    dataLayer?: DataLayerEvent[];
  }
}

/**
 * Push a named event into the GTM dataLayer. No-op during SSR. The dataLayer is
 * created lazily so events fired before the GTM container loads are still
 * captured once it initializes.
 *
 * @param name - GA4-style event name, e.g. `view_post`, `scroll_50`.
 * @param params - Optional primitive parameters merged into the push.
 */
export function trackEvent(name: string, params?: AnalyticsParams): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event: name, ...params });
}
