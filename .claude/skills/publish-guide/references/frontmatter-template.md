# Guide frontmatter template

Every required field in the `guide` blueprint, with its constraints. Match this exactly when generating a new entry — the CP will refuse to save anything that violates these rules and Pint will normalize the YAML on next save.

```yaml
---
id: <uuid-v7>                          # required, fresh UUID v7 (time-ordered) per entry
blueprint: guide
title: '<H1 from source — 50–60 chars ideal>'
deck: '<subtitle, ≤240 chars, required>'
excerpt: '<listing/meta fallback summary, ≤400 chars, required>'
tldr_answer: |
  <50–60 word featured-snippet answer. Markdown allowed. Required.>
hero_image: guides/<slug>.<ext>        # required (now)
hero_image_alt: '<10–200 chars, descriptive — required>'
read_minutes: <integer 1–60>           # required
category:
  - <one of the categories taxonomy slugs>
tags:
  - <free-form, one per line>

# Sidebar
slug: <kebab-case>                     # required, ≤200
date: '<YYYY-MM-DD HH:MM:SS>'          # required, time included
author:
  - <user-id>                          # required, single user
reviewed_by:                           # optional but recommended for E-E-A-T
  - <user-id>

# SEO
seo_title: '<50–60 chars, includes primary keyword, required>'
meta_description: '<150–160 chars, includes primary keyword, required>'
canonical_url: ''                      # blank to self-canonicalize; absolute URL only when republishing

# Open Graph
og_title: '<≤70 chars, falls back to seo_title>'
og_description: '<≤200 chars, falls back to meta_description>'
og_url: ''                             # blank → current page URL
og_image: guides/<slug>.<ext>          # 1200×630 ideal
og_image_alt: '<descriptive, ≤200 chars>'
og_type: article                       # default for guides
last_modified: '<YYYY-MM-DD>'          # update on factcheck

# Twitter Card
twitter_card: summary_large_image
twitter_title: '<≤70 chars>'
twitter_description: '<≤200 chars>'
twitter_image: ''                      # falls back to og_image
twitter_image_alt: ''

# Robots / Schema
robots_indexing: index                 # noindex only on staging
robots_follow_links: follow
enable_structured_data: true
schema_type: Article                   # Article | BlogPosting | NewsArticle

# Strategy (internal — not surfaced on frontend)
primary_keyword: '<exact target query, ≤120 chars>'
search_volume: <integer or omit>
keyword_difficulty: <0–100 or omit>
secondary_keywords:
  - <supporting term>
cta_block: diagnostic                  # diagnostic | prep_course | newsletter | none
last_reviewed_date: '<YYYY-MM-DD>'

# Pinterest (single default pin, required)
pin_title: '<≤100 chars, required>'
pin_description: '<≤500 chars, required>'
pin_image: pins/<slug>.png             # required

# Related (hand-picked, max 4 each — empty arrays are valid)
related_guides: []
related_states: []

# FAQ (drives FAQ schema — 6+ items recommended)
faq:
  -
    id: faq01
    type: item
    question: '<≤240 chars, required>'
    answer: '<markdown, required>'
  - id: faq02 …

# Body — Bard JSON, see references/bard-conversion.md
body:
  - { type: paragraph, content: [...] }
---
```

## Year tokens

Editors can use `[year]`, `{year}`, `[current_year]`, or `{current_year}` in any string field. The `YearReplacementProvider` replaces them at render time (Antlers via Cascade hydration) and exposes processed values via the `processed_data` GraphQL computed field. Do not bake the literal year unless the article is genuinely time-locked.

## UUID v7

Generate via:
```bash
php artisan tinker --execute="echo \Illuminate\Support\Str::uuid7()->toString();"
```

UUID v7 is time-ordered, so entries created in sequence sort naturally by id. Always use v7, not v4.

## Slug rules

Lowercase, kebab-case, no parentheses, no apostrophes, no `&`. Strip articles only when they hurt the slug — `what-is-a-ged` is fine, `what-is-ged` is wrong (loses the `a` that matters in the keyword).

## Date prefix

The collection routes off `date`, but the filename prefix (`YYYY-MM-DD-HHMM.<slug>.md`) is the editorial sort key. Use `now()` unless the user specifies a different publish date.
