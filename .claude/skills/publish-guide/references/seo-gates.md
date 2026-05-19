# SEO gates

Two stages: **pre-publish** (run before writing the entry) and **post-publish** (run via the seo-* skills against the rendered URL). Any FAIL blocks the move from `unpublished/` to `published/`.

## Pre-publish gates (you run these locally on the draft)

| Gate | Rule | FAIL action |
|---|---|---|
| `title` length | 50–60 chars ideal, hard cap 70 | Trim or expand |
| `seo_title` length | 50–60 chars | Rewrite |
| `meta_description` length | 150–160 chars | Rewrite |
| `meta_description` keyword | Must contain primary keyword | Rewrite |
| `excerpt` length | ≤400 chars | Trim |
| `tldr_answer` word count | 40–80 words (target 50–60) | Rewrite |
| `deck` length | ≤240 chars | Trim |
| H1 in body | Bard body must NOT contain an H1 — title field is the H1 | Demote to H2 |
| H2 hierarchy | At least 3 H2s, no skipped levels (no H4 without an H3 above) | Restructure |
| `hero_image` | Asset present, file <300KB if hero, format PNG/WebP/JPG | Optimize or replace |
| `hero_image_alt` | 10–200 chars, descriptive (not "image") | Rewrite |
| `pin_image` | Asset present, 2:3 ratio (~1000×1500), file <500KB | Replace |
| `pin_title` | ≤100 chars, keyword-led | Rewrite |
| `pin_description` | ≤500 chars, keyword-rich | Rewrite |
| `og_image` | Asset present, 1200×630 ideal | Reuse hero or generate |
| `schema_type` | Set to `Article` / `BlogPosting` / `NewsArticle` | Pick one |
| `canonical_url` | Blank or absolute (https://...) | Fix |
| `read_minutes` | 1–60, matches body length (~250 wpm) | Recalculate |
| `primary_keyword` | Set, appears in title and first 100 words of body | Rewrite intro |
| `secondary_keywords` | At least 3 | Add |
| `category` | Single value from categories taxonomy | Pick one |
| `author` | Set | Add |
| `faq` items | At least 6 Q&A pairs | Add |
| FAQ keyword coverage | At least 3 FAQ questions reference primary or secondary keywords | Rewrite |
| Internal links (guides) | 3–6 inline links to other `/guides/<slug>` URLs, anchor = target's primary keyword | Add |
| Internal links (state) | 1–3 inline `/online-ged-classes/state/<state>` links if article touches geography | Add |
| Internal link target validity | Every internal `/guides/<slug>` href resolves to an existing entry under `content/collections/guides/` | Fix or remove |
| External links | At least 2 to authoritative sources (.gov, .edu, primary research) | Add |
| Banner sets | At least 1 CTA banner (`banner_offer` or `banner_free_diagnostic`), 1 `banner_stat` if article cites a stat | Insert |
| Banner CTA targets | Every `banner_offer` / `banner_free_diagnostic` / `banner_checklist` `cta_href` points at a money page (see [bard-conversion.md](bard-conversion.md) "Banner CTA targets") | Re-target |
| `save_on_pinterest` count | Exactly one per guide | Add or remove |
| `save_on_pinterest` position | Mid-article (after first 1–3 H2s), not in intro, not in conclusion | Move |
| `save_on_pinterest` adjacency | Has at least one paragraph/list/heading-with-paragraph between it and any `banner_*` set on either side | Move or insert separator content |
| `save_on_pinterest` `pin_image` path | MUST be `pins/<slug>.png`, NOT `guides/<slug>.png`. Fieldset enforces `folder: pins`; bypassing the CP via direct YAML can ship the wrong asset. | Re-point at `pins/<slug>.png` |
| Image alts in body | Every Bard `image` node has alt text | Fill |
| Body word count | ≥1500 words for guide-style content | Expand |

## Post-publish gates (run via /seo-* skills)

After the entry is written, the dev server is up, and `please cache:clear` + `stache:warm` have run, audit the URL `http://127.0.0.1:8000/guides/<slug>`.

| Skill | Pass threshold | What you check |
|---|---|---|
| `seo-page` | Overall ≥80, On-Page ≥85, Technical ≥80 | Title/meta tags, H1 uniqueness, robots tag, canonical correctness |
| `seo-content` | Overall ≥80, E-E-A-T ≥70, AI Citation ≥75 | Word count, readability, author bio surfaced, freshness signals |
| `seo-schema` | Zero validation errors, zero deprecated types | Article/BlogPosting JSON-LD valid; never recommend HowTo or FAQ-for-non-gov |
| `seo-images` | Zero missing alt text, zero >500KB images, all have width/height | Lazy loading on below-fold, hero has fetchpriority=high |
| `seo-geo` | ≥75 | Citability (134–167 word self-contained answers), structured headings, AI crawler access |

## Reporting

Every audit run writes findings to `storage/app/publish-reports/<slug>.md` with:

```markdown
# Publish report — <slug>
Generated: <ISO timestamp>
URL: http://127.0.0.1:8000/guides/<slug>

## Pre-publish gates
| Gate | Status | Notes |
|---|---|---|
| title length | PASS | 58 chars |
| ... | ... | ... |

## Post-publish audits
### seo-page
Overall: 87/100 — PASS
- ... findings ...

### seo-content
Overall: 82/100 — PASS
E-E-A-T: 74/100 — PASS
- ... findings ...

(etc)

## Final status
Move source from unpublished/ → published/: YES / NO
```

If `NO`, the source `.docx` stays put. The user fixes, re-runs `/publish-guide` against the same source, and the skill picks up where it left off.

## Pass / fail philosophy

A score of 79 is not a "close enough." If a gate fails, fix it. The whole point of running the audits is to keep cruft out of the catalog. The user explicitly asked for robust on-page SEO; do not rationalize away misses.
