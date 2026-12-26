/**
 * The public origins, safe to import from browser code. The build replaces these `process.env` reads with their values.
 * {@link import('./env')} validates that they are set; this file stays free of that so the validation library is not
 * shipped to every page.
 */
const trimSlash = (u: string) => u.replace(/\/$/, '');

/** Public site origin (no trailing slash). */
export const SITE_URL = trimSlash(process.env.NEXT_PUBLIC_SITE_URL ?? '');

/**
 * Customers' dashboard origin, the app subdomain (no trailing slash). Auth CTAs derive their destinations from this;
 * see {@link import('./routes').appUrls}.
 */
export const APP_URL = trimSlash(process.env.NEXT_PUBLIC_APP_URL ?? '');
