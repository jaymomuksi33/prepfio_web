---
name: publish-guide
description: Convert a Word document into a fully on-page-SEO-optimized Statamic guide entry. Two-phase SEO: pre-publish invokes seo-content, seo-schema, seo-geo, and seo-images against the DRAFT (so issues are fixed before the entry is written), then post-publish invokes seo-page + the same four against the rendered URL to catch render-time issues (canonical, OG, JSON-LD serialization, lazy loading, AI crawler access). Enforces placement rules: banner CTAs must target money pages on twigera-cms-web, exactly one mid-article save_on_pinterest set never adjacent to a banner, 3–6 inline links to other guides. If no docx is passed, scans /home/joenyambura/Twigera-drive/articles/unpublished/ for unpublished candidates (cross-checks against content/collections/guides/) and picks or asks. Always verifies the entry is not already published before doing anything destructive. Hero images live in featured_images/ and pin images in pinterest_pins/. Use when the user says "publish guide", "publish article", "publish this docx", "publish next article", or invokes /publish-guide.
argument-hint: '[docx-filename-or-absolute-path] (optional — omit to auto-discover)'
allowed-tools: Read, Write, Edit, Glob, Grep, Bash, Skill
---

# /publish-guide

Owns the full publish pipeline for a Twigera CMS guide. Source format is a `.docx`. The skill is **not** a thin "write a markdown file" wrapper — it enforces SEO gates and blocks publish on any failure.

## Hard rules (read first, do not skip)

1. **Never publish a duplicate.** Always cross-check the proposed slug against `content/collections/guides/*.md` before writing. If a match is found, ask the user before proceeding.
2. **Never commit or push.** Stop after the entry is written and audits are saved. The user reviews and commits.
3. **Never hardcode CloudFront URLs.** Always reference assets through Statamic helpers — `{{ asset:path }}`, `{{ glide:asset }}`, or the markdown frontmatter field — so `AWS_URL=https://cdn.twigera.com` resolves automatically.
4. **Pre-flight and post-publish SEO gates are mandatory.** A FAIL on any gate blocks the move from `unpublished/` to `published/`.
5. **Word docs only.** Skip `.gdoc` (Google Drive shortcuts) and `.md` files. Tell the user if they pass an unsupported format.

## Required reading before doing the work

- [references/frontmatter-template.md](references/frontmatter-template.md) — full frontmatter schema with field-by-field constraints. Load this when generating the entry.
- [references/seo-gates.md](references/seo-gates.md) — pre-flight and post-publish gate thresholds. Load this when you reach Step 4 or Step 9.
- [references/bard-conversion.md](references/bard-conversion.md) — markdown → Bard JSON mapping plus mandatory banner placement rules. Load this in Step 5.
- The project's `CLAUDE.md` for Herd commands, content layout conventions, and Windows gotchas.

## Workflow (strictly sequential)

### 1. Pre-flight

#### 1a. Resolve the source `.docx`

Three input modes — handle whichever the user gave you:

- **Absolute path** (e.g. `/home/joenyambura/Twigera-drive/articles/unpublished/Foo.docx`): use as-is. Verify it exists and lives under `unpublished/` (warn if not).
- **Bare filename** (e.g. `Foo.docx` or just `Foo`): glob `/home/joenyambura/Twigera-drive/articles/unpublished/*.docx` and match exactly first, then fuzzy. Surface the candidate to the user if fuzzy.
- **No argument** (the user said "publish next article" / "publish an unpublished one" / `/publish-guide` with nothing): run the auto-discovery flow below.

##### Auto-discovery (no argument)

1. Glob `/home/joenyambura/Twigera-drive/articles/unpublished/*.docx`. Skip `.gdoc` (Google Drive shortcuts) and `.md`.
2. For each candidate, derive its slug (rules in 1b) and glob `content/collections/guides/*.<slug>.md` to filter out anything already published.
3. Also glob `content/collections/guides/*.md` and read the `title` frontmatter to catch slug mismatches (e.g. the docx is `What Is a GED v2.docx` but a `what-is-a-ged.md` already exists with the same title). Skip exact title matches.
4. Build a numbered list of remaining publishable candidates and surface it to the user. If exactly one candidate remains, you may proceed with it after confirming. If zero, tell the user the unpublished folder has no new work and stop. If many, ask the user to pick.

#### 1b. Derive the slug

Lowercase, strip parentheses, apostrophes, em/en dashes, and other punctuation. Replace spaces and `&` with `-`. Collapse repeated `-`. Strip leading/trailing `-`. Example: `What Is a GED.docx` → `what-is-a-ged`. `Is the GED Hard? An Honest Answer (From People Who've Passed It).docx` → `is-the-ged-hard-an-honest-answer-from-people-whove-passed-it`.

#### 1c. Verify the article is NOT already published (mandatory duplicate guard)

Run all three checks. Any hit means the article is already published — **stop and surface it**, don't overwrite without explicit user permission:

1. **Slug match**: glob `content/collections/guides/*.<slug>.md`. Match means the slug is taken.
2. **Title match**: grep `content/collections/guides/*.md` for `title:` frontmatter equal to the docx's H1 (case-insensitive, ignore trailing punctuation).
3. **Already-moved match**: check `/home/joenyambura/Twigera-drive/articles/published/` for the same `.docx` filename. Match means the source has already been moved — the entry definitely exists.

If any check hits, ask the user: abort, overwrite the existing entry (rare — surface what would be overwritten), or re-slug (if it's a genuinely different article that happens to collide).

#### 1d. Match hero + pin assets

1. Glob `/home/joenyambura/Twigera-drive/articles/featured_images/` for a filename whose normalized form matches the slug. Surface the candidate to the user if the match is fuzzy.
2. Same procedure against `/home/joenyambura/Twigera-drive/articles/pinterest_pins/`.
3. If hero or pin is missing, **stop**. Both are blueprint-required — there is no soft-publish path.

### 2. Convert content

Run pandoc to extract markdown from the `.docx`:

```bash
pandoc -f docx -t markdown --wrap=none -o /tmp/guide-draft.md "<source-path>"
```

If pandoc is unavailable, instruct the user to install it (`sudo apt install pandoc` on Linux). Read the output, normalize headings, and identify the H1 (it becomes the title).

### 3. Draft frontmatter

Load [references/frontmatter-template.md](references/frontmatter-template.md). Populate every field. Treat every required field as a blocker — if the source doc does not give you a value, ask the user. Do not invent values for `primary_keyword`, `seo_title`, `meta_description`, `pin_title`, `pin_description`, `tldr_answer`, `hero_image_alt`, `category`. These are editorial decisions.

### 4. Pre-publish SEO gates (MANDATORY)

Load [references/seo-gates.md](references/seo-gates.md). Pre-publish has two phases — run **both** before moving to step 5. The whole point is to fix issues in the draft, not grade them after the entry is live.

#### 4a. Threshold checks (cheap, run them yourself)

Walk the pre-publish gate table in [references/seo-gates.md](references/seo-gates.md) against the draft frontmatter and Bard body. Report PASS / FAIL per row. Fail-blocking rows include: title/meta length, FAQ count, internal/external link counts, banner placement, Pinterest placement, image alts, body word count.

#### 4b. SEO skill invocations against the DRAFT (mandatory)

Invoke the four relevant SEO skills against the draft content (frontmatter + Bard body + asset files on disk) — not the rendered URL. Pass them the draft material directly so they can score what we're about to publish, not what we already published. Apply every actionable finding to the draft before continuing.

| Skill | What to feed it | Why pre-publish |
|---|---|---|
| `seo-content` | Draft frontmatter + Bard body, focus on `tldr_answer`, headings, FAQ, body prose | Catches thin content, weak E-E-A-T, low AI citability BEFORE publish |
| `seo-schema` | Predicted JSON-LD payload (Article/BlogPosting from frontmatter + FAQ schema from `faq[]`) | Surfaces schema validation errors before they ship |
| `seo-geo` | Draft body — check passage-level citability (134–167 word self-contained answers under each H2) | AI Overviews / ChatGPT / Perplexity scoring — fixable while still drafting |
| `seo-images` | Local asset files in `featured_images/` and `pinterest_pins/` + their referenced alt text in frontmatter | Catches oversized files, missing alts, wrong dimensions BEFORE upload to S3 |

Report each skill's score and findings. **Apply fixes to the draft.** Re-run the affected skill until it passes the threshold in [references/seo-gates.md](references/seo-gates.md). Skipping `seo-page` here is intentional — it audits rendered HTML (title tags, meta tags, canonical), so it only makes sense in Step 9.

Do not write the entry markdown until every threshold check AND every pre-publish skill invocation passes.

### 5. Map markdown to Bard JSON

Load [references/bard-conversion.md](references/bard-conversion.md). Convert the pandoc markdown into Bard's JSON node format. Then apply the three placement rules in that reference, in order:

1. **Banners** — at minimum one `banner_offer` or `banner_free_diagnostic`, plus one `banner_stat` if the article cites a primary statistic. **Every conversion banner's `cta_href` MUST point at a money page on `twigera-cms-web`** (subject hub, state hub, `/online-ged-classes`, `/pricing`, `/diagnostic`, `/guarantee`) — NOT another guide. See "Banner CTA targets" in [bard-conversion.md](references/bard-conversion.md) for the priority hierarchy.
2. **Pinterest** — exactly one `save_on_pinterest` set, placed mid-article (after the first 1–3 H2s), with at least one substantive content node between it and any `banner_*` set on either side. Vary the slot per article — pick the natural break, not a fixed position.
3. **Internal interlinks** — weave 3–6 inline `/guides/<slug>` links plus 1–3 `/online-ged-classes/state/<state>` links where geography is relevant. Anchor text = target's primary keyword. Verify each target exists by globbing `content/collections/guides/*.{slug}.md` before writing the link.

Banner and Pinterest placement is editorial — surface your proposals to the user before finalizing if the article does not have an obvious slot.

### 6. Upload assets via Statamic

Use the project's artisan command (lives at `app/Console/Commands/UploadGuideAsset.php`):

```bash
php artisan guide:upload-asset \
  --source="<absolute-local-path>" \
  --folder="<guides|pins>" \
  --filename="<slug>.<ext>"
```

This routes through `Statamic\Facades\Asset` so the file lands in the `assets` S3 container, gets visibility set, and produces a CDN-resolvable path. It also generates Glide presets if configured. **Do not** copy files into `public/` or write to S3 directly with the AWS CLI.

### 7. Create the entry through Statamic's Entry facade (do NOT write the .md by hand)

Build a draft `.md` with the frontmatter you assembled in step 3 and the body from step 5 — then hand it to the artisan command, which calls `Entry::make()->save()`. That fires `EntrySaving` + `EntrySaved` so the `RevalidateOnPublish` listener triggers automatically.

**Generate a UUID v7 first:**
```bash
php artisan tinker --execute="echo \Illuminate\Support\Str::uuid7()->toString();"
```

Put it in the draft frontmatter. Then create the entry:

```bash
php artisan guide:create --source="<absolute-path-to-draft.md>"
```

The command writes the entry through Statamic, so the file lands at `content/collections/guides/{date-prefix}.{slug}.md` automatically (Statamic owns the filename pattern based on `date` + `slug`).

**Never write directly to `content/collections/guides/`.** Direct writes bypass `EntrySaving`/`EntrySaved`, which means no blueprint validation, no Pint normalization on YAML, and no frontend revalidation. The skill is broken if you take that shortcut.

### 8. Cache clear

```bash
php please cache:clear
```

Skip `statamic:stache:warm` — it currently exhausts the 512MB PHP memory limit on this codebase. The Stache rebuilds lazily on the next request, which is fine.

### 9. Post-publish SEO audits (MANDATORY)

This is the render-time pass. Step 4 already validated the draft — Step 9 catches what only the rendered HTML can reveal: title/meta tag emission, canonical resolution, OG image fetching, schema serialization, image lazy-loading + fetchpriority attributes, AI crawler accessibility. **Don't skip it just because Step 4 passed** — render-time bugs are real (e.g. year-token replacement misfires, OG image URL doesn't resolve, JSON-LD missing a field that draft prediction had).

**This CMS is HEADLESS.** Audits run against the Next.js frontend at `https://twigera-cms-web.test/guides/<slug>`, NOT against the CMS host. The CMS's Antlers views are incomplete (some `sets` partials are missing) and `https://twigera-cms-app.test/guides/<slug>` will return 500 or 404 — that is expected. Do NOT `php artisan serve` and audit `127.0.0.1:8000` — that serves the broken CMS-rendered view and tells you nothing about what the user sees.

Before auditing, confirm the frontend has revalidated. The `RevalidateOnPublish` listener fired when the entry saved (Step 7), so the new URL should be live. If `twigera-cms-web.test` is offline, start it however the user normally runs it (typically `pnpm dev` in `/home/joenyambura/Twigera-drive/twigera-cms-web/` or wherever the frontend repo lives) — ask the user rather than guessing.

Then invoke each SEO skill in sequence against the rendered URL `https://twigera-cms-web.test/guides/<slug>`:

| Skill | What this pass uniquely validates (vs. Step 4) |
|---|---|
| `seo-page` | Rendered title/meta/H1, canonical correctness, robots tag, OG/Twitter tag emission. Was NOT run in Step 4 — this is its only pass. |
| `seo-content` | Year-token replacement ran correctly, all sections rendered, no missing nodes. Re-validates against final HTML. |
| `seo-schema` | Final emitted JSON-LD matches what Step 4 predicted. Catches blueprint-render mismatches. |
| `seo-images` | Render-time attributes (`loading="lazy"`, `fetchpriority="high"` on hero, `width`/`height` from Glide). Step 4 only saw raw files. |
| `seo-geo` | AI crawler access (robots.txt + llms.txt), rendered citability of self-contained answers. |

Roll findings into `storage/app/publish-reports/<slug>.md`. Apply the pass thresholds in [references/seo-gates.md](references/seo-gates.md). On any FAIL, fix the entry, re-run only the affected skill, and update the report.

### 10. Verify frontend revalidation fired

The `RevalidateOnPublish` listener fired automatically when the entry saved (assuming step 7 went through `guide:create`). Confirm by `curl`-ing the frontend URL `https://twigera-cms-web.test/guides/<slug>` — the new entry should return HTTP 200 with rendered HTML. If you see 404 there, the revalidation did not propagate; force it manually:

```bash
php artisan tinker --execute='echo json_encode(app(App\\Services\\FrontendRevalidator::class)->publish(["collection" => "guides", "slug" => "<slug>"]));'
```

Expected response includes `"revalidated":true` plus the invalidated tags and paths.

`FRONTEND_URL` in `.env` must point at the local Herd-served Next.js app (`https://twigera-cms-web.test`), not at `http://localhost:3000` — the latter only works when the user is running `npm run dev` directly.

**Reminder:** never `curl` the CMS host (`twigera-cms-app.test`) to "verify" the entry rendered — the CMS is headless, its Antlers views are partial, and a 500 there is not a publish failure. Only the frontend URL counts.

### Common pitfall: `status === "scheduled"` instead of `"published"`

The server is on `EAT` (UTC+3) but Statamic parses the YAML `date:` field as UTC. A draft date of `2026-05-16 14:00:00` set at local 3:46 PM EAT (UTC 12:46) is in the **future** by UTC reckoning, so Statamic marks the entry `scheduled` and the collection's `date_behavior.future: private` hides it from the frontend (404).

Fix: backdate the draft `date:` by at least 4 hours from local wall-clock time, or set it to a definitely-past time like `09:00:00`. Verify with:

```bash
php artisan tinker --execute='$e = \Statamic\Facades\Entry::find("<uuid>"); echo $e->status() . PHP_EOL;'
```

Expect `published`, not `scheduled`.

### 11. Move source

Only after all gate sets pass:

```bash
mv "<unpublished-path>" "/home/joenyambura/Twigera-drive/articles/published/"
```

### 12. Hand off

Print a summary: entry path, SEO scores, asset URLs, frontend revalidate response, what was moved. **Stop. Do not commit or push.**

## What NOT to do

- Do not generate placeholder content — surface gaps to the user.
- Do not skip the SEO skill invocations to "save time" — they are the entire reason this skill exists.
- Do not add unsupported Bard set types. Allowed sets are listed in `resources/fieldsets/guide_content.yaml`.
- Do not write to `content/comments/` or `storage/statamic-comments/` — both are gitignored.
- Do not run `npm run build` or `composer install` from the skill — those are the user's call.

## When in doubt, ask

This is YMYL content (education / credentialing). Hallucinated stats, dates, or law citations are worse than asking. If the source doc is ambiguous, surface the ambiguity rather than guessing.
