# PrepFio — marketing website (`prepfio-cms-web`)

The public website at **https://prepfio.com**. It sells PrepFio's nursing and
health-career exam preparation and sends visitors to the PrepFio study app to
sign up. Next.js 16 (App Router, React 19, Tailwind 4), content from a Statamic
headless CMS, hosted on Firebase App Hosting (Cloud Run).

> **This is not the study app.** Accounts, practice questions and checkout live
> in a separate application (`study.prepfio.com`) that is **not** in this repo.
> This repo only presents, explains and links to it.

> **Next.js 16 differs from older versions** in APIs, conventions and file
> structure (`src/proxy.ts` replaces `middleware.ts`, `"use cache"` and
> `cacheTag`/`cacheLife` are used for caching). Read the guides in
> `node_modules/next/dist/docs/` before changing framework-level code
> (see `AGENTS.md`).

---

## 1. What the business is, and what this site does

**PrepFio** is an online exam-prep product for nursing and health students and
professionals. The site covers these services (slugs from
`src/modules/courses/types`):

| Family | Services |
|---|---|
| Pre-nursing | `pre-nursing` hub, `teas-7` (ATI TEAS 7), `hesi-a2` |
| Nursing school | `nursing-school` |
| NCLEX | `nclex` hub, `nclex-rn`, `nclex-pn` |
| Nurse practitioner | `nurse-practitioner` hub, `fnp`, `agnp`, `pmhnp` |
| Critical care | `ccrn` |

**How money and users flow**

1. A visitor arrives from search, the blog, or a referral
   (`/affiliates`, `/for-schools` exist for partners and institutions).
2. The site's single conversion goal is the signup CTA ("Get started free" /
   free practice test). It is an **external link** to
   `${NEXT_PUBLIC_APP_URL}/register` (log-in CTAs go to `/login`). Targets are
   centralised in `src/modules/core/lib/routes.ts`.
3. Plans are sold per course, in tiers and durations of **30, 60, 90 or 180
   days** (`CoursePricingDuration`). This site renders the plans on `/pricing`
   and on each course page; the purchase itself happens in the app.
4. Conversion events after signup (`sign_up`, `purchase`, …) fire from the app,
   not from here (see `docs/ANALYTICS_GTM_GA4.md`).

**This site is a display shell with two live data sources:**

- **Statamic CMS** — the single source of truth for copy, courses, pricing,
  FAQs, testimonials, blog, legal pages and navigation, read over GraphQL by
  Server Components. There is **no mock fallback**: without the CMS the site
  cannot build.
- **The PrepFio study app's public catalog** (`GET {PREPFIO_API_URL}/api/v1/catalog`)
  — says which programs the app *really runs*. The site advertises **only**
  those: a service whose program is not published in the app is hidden from
  listings, navigation, footer, sitemap, `llms.txt`, blog sidebar, and its
  direct route returns 404. Publishing the program in the app is what brings it
  back (slug mapping: `SERVICE_PROGRAM_SLUGS` in
  `src/modules/courses/lib/service-availability.ts`). The catalog answer is
  cached for 5 minutes (stale up to 1 hour), the last good answer is reused
  during a short app outage, and if the app has **never** been reachable from the
  process the site falls back to showing everything except the nurse-practitioner
  and CCRN services rather than going blank.

### Routes

| Area | Routes |
|---|---|
| Home | `/` |
| Courses | `/courses`, `/nclex`, `/nclex-rn`, `/nclex-pn`, `/pre-nursing`, `/pre-nursing/teas-7`, `/pre-nursing/hesi-a2`, `/nursing-school`, `/nurse-practitioner`, `/nurse-practitioner/[specialty]`, `/ccrn` |
| Commercial | `/pricing`, `/questions`, `/affiliates`, `/for-schools` |
| Company / legal | `/about`, `/privacy`, `/terms`, `/refund`, `/cookie-policy`, `/accessibility` |
| Blog | `/blog`, `/blog/[slug]`, `/blog/category/[slug]`, `/blog/author/[slug]`, `/blog/banner-kits` |
| Machine-readable | `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/feed.json`, `/manifest.webmanifest`, `/indexnow-key.txt`, OG images |
| API | `POST /api/signup`, `POST /api/revalidate`, `POST /api/webhook/statamic` |

`POST /api/signup` currently **validates the body and logs it only** — no email
provider is wired yet (there is a `TODO` in the route).

### Content freshness

Pages are cached with `"use cache"` and tagged. When an editor saves in the CMS,
it calls `POST /api/webhook/statamic` (HMAC signature in `x-statamic-signature`,
secret `STATAMIC_WEBHOOK_SECRET`) or `POST /api/revalidate`
(`REVALIDATE_SECRET`), which revalidate the affected tags/paths
(`src/modules/revalidation`). With several Cloud Run instances, tag invalidation
only reaches every instance if the optional Redis cache handler is enabled
(`REDIS_URL`, see §5).

---

## 2. Requirements

- **Node.js ≥ 20.9** (Next.js 16's engine requirement). CI uses Node 24; this
  setup has been exercised on Node 22.
- **pnpm.** The repo is a pnpm project (`pnpm-lock.yaml`, lockfile v9,
  `pnpm-workspace.yaml`). **Do not use `npm install` or `yarn`**: on a
  pnpm-built `node_modules` npm fails with
  `Cannot read properties of null (reading 'matches')`. CI uses pnpm 11; pnpm 12
  also installs this lockfile cleanly. If `pnpm` is missing: `corepack enable`
  (may need `sudo`).
- Network access to the Statamic CMS and to the PrepFio app (see §3). The site
  cannot render without the CMS.

## 3. Configure the environment

There is **no `.env.example` and no committed env file** (`.env*` is
git-ignored). Create `.env.local` in the repo root. Every variable below is
validated by `src/modules/core/lib/env.ts` (zod) and **a missing or invalid one
fails the dev server, the build and the tests**, by design.

| Variable | Required | Meaning |
|---|---|---|
| `STATAMIC_BASE` | yes | CMS origin (GraphQL at `${STATAMIC_BASE}/graphql`). Production value: `https://staging.prepfio.com`. Server-only — never prefix with `NEXT_PUBLIC_`. |
| `STATAMIC_API_TOKEN` | yes | Sent as the `X-API-Key` header. Secret. |
| `STATAMIC_GRAPHQL_AUTH_TOKEN` | yes | Sent as the `Bearer` token. A **different** credential from the one above. Secret. |
| `NEXT_PUBLIC_SITE_URL` | yes | Canonical origin (canonicals, sitemap, OG, JSON-LD, host redirects). Production: `https://prepfio.com`. |
| `NEXT_PUBLIC_APP_URL` | yes | Study-app origin that signup/login CTAs point to. Production: `https://study.prepfio.com`. |
| `PREPFIO_API_URL` | yes | Origin of the PrepFio study app that serves `/api/v1/catalog` (the example in `env.ts` is `https://study.prepfio.com`). Server-only. |
| `REVALIDATE_SECRET` | yes | Guards `POST /api/revalidate`; must equal the CMS's `FRONTEND_REVALIDATE_SECRET`. Secret. |
| `STATAMIC_WEBHOOK_SECRET` | yes | HMAC secret for `POST /api/webhook/statamic`. Secret. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | no | Not used to load analytics today — GTM/GA4/Pixel IDs are entered in the CMS (Settings → Tracking). |
| `REDIS_URL` | no | Enables the Redis `"use cache"` handler (`cache-handlers/redis-cache-handler.cjs`). |
| `NODE_TLS_REJECT_UNAUTHORIZED` | no | Local-only, to accept a self-signed CMS certificate (e.g. Laravel Herd). |

Template (replace the placeholders; get the secret values from the team — the
production ones live in Google Secret Manager, project `prepfio`):

```bash
# .env.local
STATAMIC_BASE=https://staging.prepfio.com
STATAMIC_API_TOKEN=<from the team>
STATAMIC_GRAPHQL_AUTH_TOKEN=<from the team>
NEXT_PUBLIC_SITE_URL=http://localhost:4062
NEXT_PUBLIC_APP_URL=https://study.prepfio.com
PREPFIO_API_URL=<origin of the PrepFio study app>
REVALIDATE_SECRET=<any non-empty string for local use>
STATAMIC_WEBHOOK_SECRET=<any non-empty string for local use>
```

Notes for local use:

- `src/proxy.ts` 308-redirects `www.`, `preview.`, the `*.hosted.app` origin and
  the legacy `testavia.com` hosts to the host of `NEXT_PUBLIC_SITE_URL`.
  `localhost` is not one of those hosts, so local requests are not redirected.
- The Content-Security-Policy is enforced **in production only**.
- `PREPFIO_API_URL` unreachable is not fatal at runtime (see the fallback in
  §1), but the value must be a valid URL or env validation fails.

## 4. Install, run, check

```bash
pnpm install          # first time, and after pnpm-lock.yaml changes
pnpm dev              # http://localhost:4062  (Turbopack; build dir .next-dev)
```

| Command | What it does |
|---|---|
| `pnpm dev` | Dev server on **port 4062**. Uses `NEXT_DIST_DIR=.next-dev` so it does not overwrite the `.next` build that `pnpm start` serves. |
| `pnpm build` | Production build. It **prerenders against the live CMS**, so the CMS must be reachable and every env var above must be present at build time. |
| `pnpm start` | Serves the production build on **port 3062** (run `pnpm build` first). |
| `pnpm type-check` | `tsc --noEmit` |
| `pnpm lint` / `pnpm lint:fix` | ESLint over the whole repo (`eslint .`), including the repo's engineering-rule bans. |
| `pnpm test` | Vitest, one run (`vitest run`, Node environment). `pnpm test:watch` for watch mode. |

CI (`.github/workflows/ci.yml`) runs install (frozen lockfile), type-check, lint
and test on pull requests and on pushes to `staging` and `production`.

Troubleshooting:

- **`Cannot read properties of null (reading 'matches')`** — you ran npm on a
  pnpm project. `rm -rf node_modules && pnpm install`.
- **Zod error at start-up naming an env variable** — it is missing or not a
  valid URL; see §3.
- **`[next.config] Required env STATAMIC_BASE is not set`** — same cause; the
  config refuses to build with an unknown CMS origin.
- **HTTP 401 from GraphQL** — one of the two CMS credentials is wrong; they are
  distinct values.

## 5. Deploy

Firebase App Hosting backend **`prepfio-cms-web`** (project `prepfio`, region
`us-east4`), configured by `apphosting.yaml` (Cloud Run: 1 CPU, 1 GiB,
concurrency 80, 1–10 instances) and `firebase.json`.

- Public values are plain `value:` entries in `apphosting.yaml`; secrets are
  Cloud Secret Manager `secret:` references. Each secret needs **both**
  `roles/secretmanager.secretAccessor` and `roles/secretmanager.viewer` for the
  backend's service account when granted by hand (details in `apphosting.yaml`).
- **Manual deploy:** `bash deploy/apphosting-deploy.sh [git-ref]`. Per the
  script's own header, this backend has no GitHub connection (billing
  suspended), so the script uploads a source archive to GCS and creates the
  build and rollout through the App Hosting REST API. It first checks that the
  CMS answers `401` unauthenticated (anything else stops the deploy), because a
  Cloud Build otherwise fails at the very end while prerendering `/blog`.
  The header comment of `apphosting.yaml` still describes an automatic GitHub
  deploy; the script header is the more recent statement.
- **Rotating the GraphQL token** has a required order (CMS first, with the old
  token kept as "previous", then this app, then clear "previous"). Read the
  comment above `STATAMIC_GRAPHQL_AUTH_TOKEN` in `apphosting.yaml` before doing
  it — a build fails if the CMS does not already accept the new token.
- **Redis cache handler** (`REDIS_URL`) is deliberately **not** set in
  production yet, so a CMS revalidation only reaches the Cloud Run instance that
  received it until its cache TTL lapses. It needs its own Upstash database
  (not shared with another site); then add the secret and restore the variable
  with `BUILD` + `RUNTIME` availability.

### Known configuration gap

`PREPFIO_API_URL` is **required** by `env.ts` (so a missing value fails the
build), but `apphosting.yaml` **does not declare it**. A production build will
fail until the variable is added there (value = the origin of the PrepFio study
app). This README documents the state of the repo; it does not change deploy
configuration.

## 6. Code layout

```
src/app/            routes: (marketing)/ pages, blog/, api/, sitemap, robots, llms.txt, feed.json
src/proxy.ts        host canonicalisation (308 to the apex)
src/modules/
  core/             env validation, routes/CTA targets, analytics helper, layout, UI primitives
  cms/              Statamic GraphQL client and mapping
  catalog/          live program catalog from the PrepFio app (+ real-response fixture)
  courses/, exams/, pricing/, faqs/, features/, stats/, testimonials/, pages/, legal/, globals/, sections/
  blog/             posts, categories, authors, Bard-to-blocks rendering, banner kits
  landing/          homepage sections and the signup modal
  seo/              metadata, JSON-LD, site constants
  revalidation/     CMS webhook / revalidate logic, IndexNow
cache-handlers/     optional Redis "use cache" handler
deploy/             manual App Hosting deploy script
docs/, doc/         analytics contract, landing-page blueprint, audits
```

Conventions that CI enforces: TypeScript `strict`, and the lint bans in
`eslint.config.mjs` (type assertions other than `as const`, `@ts-` comment
suppressions). Tests sit next to the code in `__tests__/`. Landing and
conversion pages follow `doc/landing-page-blueprint.md` (one primary conversion:
the free practice test). Analytics wiring and the dataLayer event contract are in
`docs/ANALYTICS_GTM_GA4.md`.
