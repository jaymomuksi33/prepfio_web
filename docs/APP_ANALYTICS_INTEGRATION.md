# app.prepfio.com — Analytics integration guide (GTM / GA4)

> **Rebrand note (PrepFio).** The hostnames below were updated from
> testavia.com when the site rebranded. The GA4 data streams and the Search
> Console property are **not** updated by editing this file — they are
> configured in the Google UIs and still carry the old domain. Before trusting
> any number here after the cutover:
>
> 1. GA4 → Admin → Data streams → edit each stream's URL to the prepfio.com host.
>    Stream IDs stay the same; only the URL changes.
> 2. Search Console → add `sc-domain:prepfio.com` as a new Domain property and
>    re-link it to the GA4 web stream. A Domain property cannot be renamed, and
>    the testavia.com property keeps its history — keep both while the 308s from
>    the old domain are being crawled.
> 3. GTM → the cross-domain "Configure your domains" list must name the new
>    hosts, or the `_ga` cookie stops carrying across marketing → app and
>    signups start attributing to a self-referral.



**Audience:** the app.prepfio.com engineering team.
**Goal:** wire the customer app into the **same** analytics pipeline the
marketing site (`www.prepfio.com`) already uses, so one GA4 property sees the
whole funnel — ad click → marketing → signup → checkout → purchase → in‑app
engagement — as **one session per user**.

You only push events to `window.dataLayer`. GA4, conversions, and any pixels are
configured inside GTM — **you never touch GA4 config or add `gtag.js`.**

---

## 0. TL;DR — what you must do

1. Load **one GTM container** on every page of app.prepfio.com:
   **`GTM-T7655RWJ`** (same container as the marketing site).
2. Do **not** add a direct `gtag.js` / GA4 loader. GTM is the only GA path.
3. Add the `trackEvent()` helper (§3) and fire the events in the contract (§4)
   at the real funnel moments.
4. Call `identify()` right after login/signup so `user_id` stitches sessions.
5. Verify in GTM Preview + GA4 DebugView (§8).

**Identifiers (already provisioned — do not create new ones):**
- GTM container: `GTM-T7655RWJ`
- GA4 Measurement ID: `G-7BFKD2BGDY` (configured **inside** GTM — you don't need it in code)

---

## 1. Architecture & the rules that matter

- **GTM‑led.** Code only does `dataLayer.push({ event, ...params })`. A generic
  GA4 Event tag in the container forwards every event to GA4 automatically, so
  **new events you push need no GTM change** as long as their param keys match
  existing Data Layer Variables (see the full list in the Appendix).
- **One container, both subdomains.** The same `GTM-T7655RWJ` runs on
  `www.prepfio.com` and `app.prepfio.com`. Same GA4 measurement id +
  default `cookie_domain: auto` sets the `_ga` cookie on `.prepfio.com`, so
  `client_id` carries across the subdomains and **one session spans the funnel.**
- **DON'T create a second GA4 property or data stream.** A new stream/measurement
  id breaks session stitching. Reuse what exists.
- **DON'T load `gtag.js` directly.** Loading gtag *and* GTM double‑counts
  `page_view`/`session_start`. GTM only.
- **No PII in the dataLayer.** Never push email, name, raw phone, or payment
  details. `user_id` must be an opaque account id, not an email.

---

## 2. Install the GTM container

### If the app is Next.js (App Router) — recommended

Use `@next/third-parties` (already the Next‑recommended way to load GTM):

```bash
npm install @next/third-parties
```

```tsx
// app/layout.tsx
import { GoogleTagManager } from '@next/third-parties/google';

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID; // set to GTM-T7655RWJ

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
      {GTM_ID ? <GoogleTagManager gtmId={GTM_ID} /> : null}
    </html>
  );
}
```

Set in the app's production env: `NEXT_PUBLIC_GTM_ID=GTM-T7655RWJ`. Leaving it
unset disables tracking (good for local/preview).

### Any framework — raw snippet

```html
<!-- In <head>, as early as possible -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;
j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-T7655RWJ');</script>

<!-- Immediately after <body> -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-T7655RWJ"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
```

---

## 3. The `trackEvent` + `identify` helper (copy‑paste)

This mirrors the marketing repo's helper so both apps push an identical shape.
GA4 accepts primitive params only; `items` (ecommerce array) is the one allowed
exception and is handled explicitly.

```ts
// src/lib/analytics.ts
/** GA4 accepts primitive params; `items` is the one structured exception. */
export type AnalyticsParams = Record<string, string | number | boolean>;

interface DataLayerEvent {
  event: string;
  [key: string]: unknown;
}

declare global {
  interface Window {
    dataLayer?: DataLayerEvent[];
  }
}

/** Push a named event into the GTM dataLayer. No‑op during SSR. */
export function trackEvent(name: string, params?: AnalyticsParams): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event: name, ...params });
}

/**
 * Set identity once per session, right after login/signup. `user_id` stitches
 * sessions across devices and the www ↔ app subdomains. NEVER pass an email —
 * use the opaque account id.
 */
export function identify(userId: string, props?: AnalyticsParams): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event: 'set_user', user_id: userId, ...props });
}
```

---

## 4. Event contract — fire these at the real moments

Use **exactly these event names and param keys.** The names in **bold** are
Google‑reserved names GA4 auto‑understands; the param keys already have Data
Layer Variables in the container, so **no GTM change is needed** (except `items`
— see §5).

| Event | Fire when | Params | Key event? |
|---|---|---|---|
| `set_user` | Right after login/signup (via `identify()`) | `user_id`, `subscription_plan`, `email_verified` | — (identity, not a report event) |
| **`sign_up`** | Account successfully created | `method` (`'email'` / `'google'` / …) | ✅ |
| **`login`** | Returning user signs in | `method` | — |
| **`begin_checkout`** | User lands on / opens checkout | `plan_name`, `value`, `currency` (`'USD'`) | ✅ |
| **`purchase`** | Payment confirmed | `transaction_id`, `value`, `currency`, `plan_name`, `items` (see §5) | ✅ |
| `subscribe` | Recurring subscription starts | `plan_name`, `value`, `currency` | ✅ |
| `start_trial` | Free trial / free plan activated | `plan_name`, `value` (`0`), `currency` | ✅ |
| `quiz_start` | User begins a practice quiz | `quiz_name` | — |
| `quiz_step` | Each question answered | `quiz_step`, `quiz_answer` | — |
| `quiz_complete` | Quiz finished | `quiz_name`, `score` | — |
| `dashboard_viewed` | Dashboard mounts | `has_active_subscription` | — |
| `checkout_cancelled` | User abandons checkout | `plan_name` | — |

✅ = ask the analytics owner to mark it as a **Key Event** in GA4 (Admin →
Events) once it flows. `sign_up`, `begin_checkout`, and `purchase` are the core
conversions.

### Examples

```ts
// After signup succeeds
identify(user.id, { subscription_plan: 'free', email_verified: false });
trackEvent('sign_up', { method: 'email' });

// Checkout page mount
trackEvent('begin_checkout', { plan_name: 'NCLEX-RN Pro', value: 51, currency: 'USD' });

// Payment confirmed
trackEvent('purchase', {
  transaction_id: order.id,   // unique, idempotent
  value: 51,
  currency: 'USD',
  plan_name: 'NCLEX-RN Pro',
});

// Quiz
trackEvent('quiz_start', { quiz_name: 'NCLEX Practice Set 1' });
trackEvent('quiz_complete', { quiz_name: 'NCLEX Practice Set 1', score: 85 });
```

---

## 5. Purchase / ecommerce specifics

- `value` must be a **number** (dollars, not cents), `currency` an ISO code
  (`'USD'`). `transaction_id` must be **unique and idempotent** — reuse the real
  order id so a retried/refreshed confirmation page doesn't double‑count revenue.
- **`items` (product‑level reporting) is the one thing that may need a GTM tweak.**
  The generic event tag forwards scalar params automatically, but the GA4
  ecommerce `items` array needs an `items` Data Layer Variable mapped on the
  purchase path. If you want product/plan breakdowns in GA4's Monetization
  reports, push it and tell the analytics owner to add the `items` DLV:

  ```ts
  trackEvent('purchase', {
    transaction_id: order.id, value: 51, currency: 'USD', plan_name: 'NCLEX-RN Pro',
    items: [{ item_id: 'nclex_rn_pro', item_name: 'NCLEX-RN Pro', price: 51, quantity: 1 }],
  });
  ```

  Without the `items` DLV you still get total revenue via `value` — just no
  per‑product split.
- **Fire `purchase` server‑side too** (GA4 Measurement Protocol) for reliability
  — client `purchase` events are lost to ad blockers, closed tabs, and instant
  redirects off the confirmation page. Client + server with the **same
  `transaction_id`** lets GA4 dedupe. Coordinate the MP api_secret with the
  analytics owner.

---

## 6. Cross‑subdomain session stitching (already handled — don't break it)

- Same container + same measurement id + `cookie_domain: auto` = automatic. A
  user who clicks a `www.prepfio.com` "Get started free" CTA (which fires
  `cta_click` and links to `app.prepfio.com/register`) keeps the same
  `client_id` into the app. **One session, one funnel.**
- Call `identify()` on login so `user_id` also stitches across devices. Ask the
  analytics owner to set GA4 Reporting Identity to **Blended**.
- Do not set a custom `cookie_domain`, and do not add cross‑domain linker params
  by hand — the shared `.prepfio.com` cookie already covers subdomains.

---

## 7. Privacy & consent

- **No PII in `dataLayer`, ever.** No emails, names, phone numbers, card data.
  `user_id` = opaque account id only.
- Consent Mode v2 + a cookie banner (EEA/UK, and anywhere you run Google Ads)
  is a **Phase 2** item owned centrally — build event firing now; consent
  gating will be layered in GTM without app code changes.

---

## 8. Verification checklist

1. **GTM Preview / Tag Assistant** on app.prepfio.com — confirm the GA4 config
   tag + generic event tag fire for each event; `user_id` populates after login.
2. **GA4 DebugView** — walk the full funnel (register → begin_checkout →
   purchase → quiz) and confirm each event + its params land.
3. **GA4 Realtime** — confirm **one** session spans `www.prepfio.com` →
   `app.prepfio.com` (click a marketing CTA, then complete signup in the app).
4. **Double‑count check** — exactly one `page_view` / `session_start` per load.
   If you see two, someone added a direct `gtag.js` — remove it (rule §1).
5. **Revenue sanity** — `purchase` shows correct `value`/`currency` and no
   duplicate `transaction_id`.

---

## Appendix — what's already configured in GTM/GA4 (for reference)

**Container `GTM-T7655RWJ` (Version 3+):** GA4 Configuration tag
(`G-7BFKD2BGDY`, All Pages) · one generic GA4 Event tag (Event Name `{{Event}}`
on a Custom Event trigger matching `.*`, excluding `gtm.*`) · Data Layer
Variables for: `cta_location`, `cta_text`, `cta_destination`, `method`,
`plan_name`, `value`, `currency`, `transaction_id`, `quiz_step`, `quiz_answer`,
`faq_question`, `category` (+ GTM internals).

**GA4 property `G-7BFKD2BGDY`:** Enhanced Measurement on (page_view, scroll,
outbound clicks, site search, file downloads, video) · Search Console linked ·
9 event‑scoped custom dimensions · `cta_click` marked as Key Event.

**Marketing site already emits** (so you don't duplicate them): `cta_click`,
`view_pricing`, `view_post`, `faq_open`, `scroll_50/90`, plus all Enhanced
Measurement. Your job is the **in‑app funnel** events in §4.

**Questions / to add a DLV (e.g. `items`, `score`, `subscription_plan`):**
contact the analytics owner — it's a small GTM change, no app redeploy.
