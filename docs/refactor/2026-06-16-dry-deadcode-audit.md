# DRY / Dead-Code Audit — 2026-06-16

Site-wide audit for solidity, DRY-ness, and dead-code removal. Driven by static
analysis (`knip`) + grep verification + three parallel review agents
(data-layer duplication, presentation-layer duplication, semantic dead code).

**Branch:** `master` · **Commits:** `88afa62..c61fd20` (pushed) ·
**Net:** 75 files, +430 / −13,567 lines.

Every removal was grep-confirmed at zero references before deletion — `knip`
output alone was **not** trusted (it had several false positives, see
[Kept on purpose](#kept-on-purpose)). Type-check + lint were green before the
work and after every commit.

---

## The plan (4 tranches)

Executed in order, each its own commit, type-check + lint after each.

| Tranche | Theme | Commit |
|---|---|---|
| **A** | Dead code + GraphQL codegen rip-out | `88afa62` |
| **B** | Data-layer DRY (D1–D5) | `00c66cd` |
| **C** | Page collapses (P1, P4) | `fd594d6` |
| **D** | Shared components (P2, P3, P5, P6) | `3626532`, `c61fd20` |

Finding IDs (`D1…`, `P1…`) come from the two duplication-review agents and are
used throughout as stable references.

---

## Tranche A — dead code + codegen rip-out (`88afa62`)

**Removed (all verified 0 importers):**
- 16 orphaned section components — 10 `exams/components/sections/*`, 4 generic
  `course-*` superseded by bespoke `course-<exam>-*` variants, 2 `landing/*`.
- 3 orphaned blog helpers (`reading-time`, `slugify`, `validate-blocks`),
  dead `cms/types/statamic.ts`.
- 5 unused UI primitives (`label/popover/slider/tabs/tooltip`) + 2 dead barrels.
- `a.out` (committed compiled binary).
- 4 unreferenced data-layer fns: `fetchPostsByAuthor` (superseded by the
  paginated variant), `fetchReviewerBySlug`, `fetchCourseChildren`,
  `fetchPricingCatalog` + their orphaned imports.
- Dead leaf exports: `bannerHeadlineClass`, `bannerBodyClass`, `BadgeCheckIcon`,
  `GA_MEASUREMENT_ID`.

**Codegen rip-out** (output imported nowhere — all queries are hand-written
strings): `codegen.ts`, `schema.graphql`, `src/generated/`, the
`codegen`/`prebuild` scripts, 6 `@graphql-codegen/*` devDeps, `cross-env` +
`dotenv` (codegen-only), and `graphql` + `@graphql-typed-document-node/core`
after simplifying the GraphQL client to string-only. Removed the stale
`src/generated` eslint ignore. Removed unused runtime deps `graphql-request`,
`react-hook-form`, `@hookform/resolvers`. **Lockfile synced** via
`pnpm install --lockfile-only`.

---

## Tranche B — data-layer DRY (`00c66cd`)

- **D1 `filterStrings`** → `cms/lib/map.ts`. The `(string|null)[] → string[]`
  filter was byte-identical in 5 places (`strs`×4 + `list`×1) across pages,
  courses, sections, bard-to-blocks. One definition now.
- **D2 `mapPageMeta`** → `cms/lib/map.ts`. Applied at 6 page mappers that each
  rebuilt `{ title: e.seo_title, description: e.meta_description }` with three
  different null-coercion styles. **Did NOT** force a shared response interface —
  nullability legitimately differs per blueprint (`RefundResponse.seo_title` is
  non-null). Legal's mapper outputs a different shape and was left alone.
- **D4 `SEO_CORE_FIELDS`** → `seo/lib/seo-fields.ts`. The 7-field SEO core
  (seo_title, meta_description, og_title, og_description, og_type,
  robots_indexing, robots_follow_links) interpolated into the post, category,
  and course queries. Per-collection extras stay inline so the shared constant
  never selects a field a blueprint lacks. Field sets unchanged.

---

## Tranche C — page collapses (`fd594d6`)

- **P1** — FNP/AGNP/PMHNP pages (byte-identical bar slug/path/breadcrumb,
  already drifting) collapsed to one dynamic route
  `nurse-practitioner/[specialty]/page.tsx`, `generateStaticParams` over the
  three slugs, `dynamicParams = false` (unknown segments hard-404 instead of a
  soft-404 under Cache Components). Slug narrowing via a `.some` type guard — no
  `as`. URLs unchanged.
- **P4** — privacy/terms/cookie-policy/accessibility (four identical 24-line
  files) → `createLegalPage(slug, path)` factory in `legal/lib/legal-page.tsx`;
  each route file is now 6 lines. Distinct top-level URLs preserved. Verified
  Next 16 accepts the re-exported route handlers via `next typegen` + `tsc`.

---

## Tranche D — shared components (`3626532`, `c61fd20`)

- **P2 `CourseGuaranteeBadgeSection`** — 9 course pages wrapped
  `CourseGuaranteeBadge` in an identical `section > container.max-w-5xl`
  scaffold (5 guarded, 4 unguarded). New component renders nothing without a
  guarantee → all 9 collapse to one line, **and** the 4 unguarded pages no
  longer emit an empty padded `<section>` (latent bug fixed).
- **P5 `MarketingCtaCard`** → `core/components/`. The closing "final CTA" card
  was copy-pasted across affiliates/for-schools/refund; extracted with the
  action row as `children` and optional eyebrow/footnote/sectionId. Minor
  per-page deltas (orb size, spacing) standardised.
- **P6 `FaqBlock`** → `core/components/`. Merged the landing `FaqSection` and
  course `CourseFaq` (identical `#faq` accordion scaffold; structurally
  identical item types). Both are now thin wrappers; dropped `FaqSection`'s
  vestigial `'use client'`.

---

## Kept on purpose

Flagged by tools but deliberately **not** changed — re-flagging these is wasted
effort:

- **`redis` + `cache-handlers/redis-cache-handler.cjs`** — live via
  `next.config.ts` `requireFrom.resolve()` (a string `knip` can't follow).
- **`sharp`** — runtime peer of Next's image/OG pipeline; never statically
  imported.
- **64 "unused exported types"** — all used internally as nested field types;
  only the `export` keyword is redundant. Not dead. Blanket de-export = churn.
- **`type LV = LabeledValue | null` (D5)** — a 1-line alias in 51 field
  positions; sharing it = renaming 51 sites for no gain.
- **`mapBaseSeo` (D3)** — the post/category/course SEO mappers diverge
  materially (post wraps every field in `replaceCurrentYear`; different field
  sets; three return types). A merged helper needs a transform param + union
  return — more complex than the duplication.
- **`console.info` in `api/signup/route.ts`, `console.warn` in
  `revalidation/lib/indexnow.ts`** — load-bearing fail-loud logging; removing
  them = silent data loss / silent failures.
- **P6 StarRating** — candidate sites genuinely differ (dynamic rating vs static
  chip vs an unrelated `<circle>` dot-grid false match).
- **P6 HowItWorksCta** — the four footers don't share copy (nclex's trial line
  differs), so a shared component needs a prop. Marginal.

---

## Resume here — outstanding work

### 1. P3 — `SectionHeader` extraction (DEFERRED by decision)

The duplicated section-header JSX —
`<header className="space-y-3 text-center">` → eyebrow +
`<h2 className="display-h2 mx-auto max-w-3xl">` with optional
`headlineAccent`/`headlineSuffix` + optional `lead` subline — appears in
**~45–53 section components** across
`src/modules/{courses,landing,pricing}/components/sections/` plus a few
marketing pages. (The review agent first estimated ~12; the real footprint is
much larger.)

**It is cleanly extractable.** The headline/accent/suffix/subline block is
identical everywhere; only the eyebrow varies (lucide icon + variable text vs.
a dot `<span>` + literal string). So:

```tsx
interface SectionHeaderProps {
  readonly eyebrow: ReactNode;          // icon+text OR dot+text — pass as a node
  readonly headline: string;
  readonly headlineAccent?: string;
  readonly headlineSuffix?: string;
  readonly subline?: string;
}
```

**Why it was deferred, not done:** a ~50-file mechanical sweep through a
deliberately-bespoke design system (code comments mark per-exam visual
variation as intentional) carries real visual-regression risk for ~6 lines
saved per site. Decision was to ship the rest of the audit and give this its
own separately-reviewed pass.

**Recommended approach when resuming:**
1. Build `SectionHeader` in `src/modules/core/components/ui/section-header.tsx`
   (it's used by courses, landing, and pricing — belongs in core).
2. Confirm the `<header className="space-y-3 text-center">` wrapper and the
   `eyebrow inline-flex items-center gap-2` class are uniform across sites
   (53 occurrences of the header class found; spot-check the outliers).
3. Convert **one cohesive cluster first** — the four `course-*-why-prepare.tsx`
   are the most uniform — then **run the app and eyeball it** before rolling out.
4. Roll out cluster by cluster (why-prepare → how-it-works → who-for →
   pricing/landing), type-checking + visually diffing each.
5. Watch for: sites that inline the eyebrow icon differently, sites with a
   `container space-y-12` vs `max-w-4xl space-y-10` wrapper (the wrapper stays
   on the page; only the inner `<header>` moves into `SectionHeader`).

Find all candidates:
```bash
grep -rln 'display-h2 mx-auto max-w-3xl' src/modules src/app --include='*.tsx'
grep -rln 'section.headlineSuffix' src/modules src/app --include='*.tsx'
```

### 2. `api/signup/route.ts` — latent data loss (NOT dead code)

The signup endpoint validates input then only `console.info`s it; the
`// TODO: forward to email provider` is real — **signups are not persisted
anywhere durable.** Left untouched on purpose (removing the log would make the
loss silent). Either wire it to an email/CRM provider or track it as a known
gap. This is a feature gap, out of scope for the cleanup audit.

---

## Verification status

- `npm run type-check` — green after every commit.
- `npm run lint` — green after every commit.
- `next typegen` — regenerated route types (validates the new dynamic route +
  legal factory exports).
- **Full `next build` was NOT run** — it fetches from the live Statamic CMS.
  GraphQL field *sets* are unchanged (D4 only reordered/deduplicated source, and
  GraphQL field order is insignificant), so behaviour is preserved, but a build
  against the CMS is the final confirmation if you want belt-and-braces before
  deploy.
