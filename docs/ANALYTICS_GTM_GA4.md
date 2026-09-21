# PrepFio analytics — GA4 / GTM / event contract & console setup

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



How tracking is wired on **www.prepfio.com** (this repo, the marketing site),
the dataLayer event contract the code emits, and the GTM/GA4 **console** steps
that turn those events into reports and conversions.

> Sister doc for reference: `twigera-cms-web/docs/ANALYTICS_GTM_GA4.md`. Same
> GTM-led pattern; different property and a different ID-injection mechanism
> (PrepFio reads IDs from the **CMS**, not env — see [How IDs are injected]).

## GA4 property (from GA admin)

- **Measurement ID:** `G-7BFKD2BGDY`
- **Account ID:** 176657685 · **Property ID:** 505983836
- **Search Console** `sc-domain:prepfio.com` linked to the web stream.
- Enhanced Measurement is **on** (page_view, scrolls, outbound clicks, site
  search, video, file downloads — all captured with **no code**).

## Architecture (GTM-led)

- **One GTM container drives everything.** GA4, conversions, and pixels are
  configured **inside GTM**; code only pushes to `window.dataLayer`. Loading a
  direct `gtag.js` **and** GTM double-counts `page_view`/`session_start`, so we
  run GTM only. (This supersedes the raw-`gtag` snippet in the original
  `info.txt` handoff — that snippet is for a site with no tag pipeline; this
  repo already has one.)
- **This repo is the marketing site only.** `www.prepfio.com`. Account/paywall
  events (`sign_up`, `login`, `begin_checkout`, `purchase`, `subscribe`,
  `start_trial`, `quiz_*`) fire from **app.prepfio.com** — a separate app, not
  in this repo or `testavia-cms-app` (the Statamic backend). See [App-side].
- **Cross-subdomain stitching.** Use **one** GA4 web stream (one measurement
  id) across `www.` and `app.`; the shared `_ga` cookie on `.prepfio.com`
  carries `client_id` across the funnel automatically. Prefer consolidating the
  3 streams currently in the property to one, or configure cross-domain, so one
  session spans marketing → app.
- **Code helper:** `trackEvent(name, params)`
  (`src/modules/core/lib/analytics.ts`) pushes `{ event: name, ...params }`.
  Params are constrained to primitives — GA4's actual contract.

## How IDs are injected (no env, no redeploy)

IDs live in the **Statamic CP → Settings global → Tracking tab**
(`gtm_id` / `ga4_id` / `meta_pixel_id`). `TrackingScripts`
(`src/modules/core/components/layout/tracking-scripts.tsx`) reads them via
GraphQL, regex-validates each, and emits the matching loader — gated so a blank
field ships nothing. **A VA enables analytics by pasting an ID; no code, no
deploy.** The reason GA4 shows "No data received" today is simply that these
fields are **blank** in the CMS — not a missing script.

**Set `gtm_id` only. Leave `ga4_id` blank** (GA4 is configured inside GTM;
setting both would double-count).

## Event contract (what THIS repo emits)

| Event | Params | Where |
|---|---|---|
| `cta_click` ★ | `cta_location`, `cta_text` | Every signup CTA (`SignupTrigger` → app `/register`). The marketing→app conversion signal. |
| `view_pricing` | `catalog_count` | `/pricing` page surface |
| `view_post` | `slug`, `category` | Blog post pages |
| `faq_open` | `faq_id`, `faq_question` | First expand of any FAQ item (shared `FaqBlock`) |
| `scroll_50` / `scroll_90` | `path` | Engagement depth (`ScrollDepth`, mounted in root layout) |

★ = mark as Key Event (conversion) in GA4.

**Free via GTM / Enhanced Measurement — no code needed:** `page_view`,
`session_start`, native scroll (25/50/75/90), outbound clicks (incl. the
outbound `/register` links), site search, file downloads, video engagement.

### App-side events (implement in app.prepfio.com, NOT here) {#app-side}

`sign_up` `{method}` ★ · `login` `{method}` · `begin_checkout` ★ · `purchase`
`{transaction_id, value, currency, items}` ★ · `subscribe` ★ · `start_trial` ★
· `quiz_start` / `quiz_complete` `{quiz_name, score}`. Use Google's recommended
event names so GA4 auto-treats them as conversions. Fire `purchase`
server-side too (Measurement Protocol) for reliability.

## GTM console setup

1. **Create a GTM container** for PrepFio (`GTM-XXXXXXX`). Paste the ID into
   the CMS Tracking tab (`gtm_id`). This is the only switch that turns tracking
   on.
2. **GA4 Configuration tag** → `G-7BFKD2BGDY`, trigger **All Pages**. Under
   "Configure your domains", list `prepfio.com` + `app.prepfio.com`.
3. **One generic GA4 Event tag** → Event Name `{{Event}}`, on a **Custom Event**
   trigger matching `.*` (exclude `gtm.*` internals). Map the contract params as
   event parameters via Data Layer Variables. **New code events then need no GTM
   change.**
   - Create DLVs: `cta_location`, `cta_text`, `catalog_count`, `slug`,
     `category`, `faq_id`, `faq_question`, `path`.
4. **Reconcile native vs code triggers.** GTM's native outbound-click / scroll
   already fire. `cta_click` (code) is richer than a native outbound click —
   scope/disable the native trigger for `/register` links so a click isn't
   counted twice. Keep native scroll OR the code's `scroll_50/90`, not both
   double-reported (they use different names, so it's a reporting choice, not a
   dedupe bug).
5. Install the **same container** on `app.prepfio.com` for the full funnel.

## GA4 console setup — "updating GA4 for all tracking"

1. **Custom dimensions** (Admin → Custom definitions → Create): register each
   param you want to slice by — `cta_location`, `cta_text` (event scope),
   `slug`, `category`, `faq_question`, `catalog_count`, `path`. Unregistered
   params still collect but aren't queryable in reports/Explore.
2. **Key Events** (Admin → Events → toggle "Mark as key event"), once events
   flow (~24–48 h): `cta_click` here; `sign_up`, `begin_checkout`, `purchase`,
   `subscribe`, `start_trial` from the app.
3. **Reporting identity:** set to **Blended** so app `user_id` stitches
   sessions.
4. **Explore:** build awareness→signup funnel on `utm_source`/`utm_medium` ×
   `cta_click` × app `sign_up`/`purchase`.

## Verifying end-to-end

1. **GTM Preview / Tag Assistant** on www — confirm GA4 config + generic event
   tag fire for `cta_click`, `view_pricing`, `view_post`, `faq_open`, scroll.
2. **GA4 DebugView** — walk pricing → click a "Get started free" CTA → confirm
   `cta_click` with `cta_location`/`cta_text`.
3. **GA4 Realtime** — confirm one session spans prepfio.com → app.prepfio.com.
4. **Double-count check** — exactly one `page_view`/`session_start` per load
   (i.e. `ga4_id` in the CMS stays blank; GTM is the only GA path).

## Enablement checklist (do this to go live)

- [ ] Create GTM container `GTM-XXXXXXX`.
- [ ] Statamic CP → Settings → Tracking → paste `GTM-XXXXXXX` into **Google Tag
      Manager ID**; leave GA4 ID blank; Save. (No deploy.)
- [ ] GTM: GA4 config tag (`G-7BFKD2BGDY`) + generic event tag + DLVs (above).
- [ ] GA4: register custom dimensions; mark `cta_click` as Key Event.
- [ ] Install the container on app.prepfio.com; add app-side events.
- [ ] Consolidate to one web stream (or configure cross-domain) for the funnel.
- [ ] Verify in GTM Preview + GA4 DebugView + Realtime.

## Phase 2 (deferred)

Consent Mode v2 + cookie banner (EEA/UK / Google Ads to those regions);
server-side GTM (sGTM); server-side `purchase` via Measurement Protocol from the
app; enriching `cta_location` on high-value CTAs via the `ctaLocation` prop on
`SignupTrigger`.
