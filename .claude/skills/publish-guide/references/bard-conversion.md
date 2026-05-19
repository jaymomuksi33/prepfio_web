# Markdown → Bard JSON conversion

Statamic's Bard fieldtype stores content as a JSON tree of nodes (TipTap / ProseMirror format). pandoc gives you flat markdown; you map it to Bard nodes by hand. The mapping below covers everything that actually appears in Twigera guides.

## Top-level node types

| Markdown | Bard node `type` | Notes |
|---|---|---|
| `## Heading` | `heading` with `attrs.level: 2` | The title field is the H1 — never emit an H1 in body. |
| `### Sub` | `heading` with `attrs.level: 3` | |
| Paragraph | `paragraph` | Wrap inline content in `content[]`. |
| `- item` | `bullet_list` containing `list_item` → `paragraph` | Three-level nesting required. |
| `1. item` | `ordered_list` | Same nesting. |
| `> quote` | `blockquote` | Rare in guides — prefer `pullquote` set. |
| `---` | `horizontal_rule` | |
| Table | `table` → `table_row` → `table_header` / `table_cell` | Used for comparison data. |
| Custom CTA / stat | `set` (Bard set, see below) | Replaces ad-hoc divs. |

## Inline marks (apply to text nodes)

| Markdown | Mark `type` | Notes |
|---|---|---|
| `**bold**` | `bold` | |
| `*italic*` | `italic` | |
| `` `code` `` | `code` | Rare in editorial. |
| `[link](url)` | `link` with `attrs.href` | Add `target: _blank` and `rel: 'noopener noreferrer'` for external links. |

## Bard sets (the special blocks)

Sets are how the article gets its CTAs, callouts, and proof points. Allowed types live in `resources/fieldsets/guide_content.yaml` — do not invent new ones. Each `set` node looks like:

```yaml
- type: set
  attrs:
    id: bnr1stat            # short stable id, used by the frontend
    values:
      type: banner_stat     # which set type
      value: 97%
      label: 'of US colleges accept the GED'
      caption: 'Source: GED Testing Service.'
      cta_label: 'See the full college path'
      cta_href: /categories/college-path
```

Each set type has its own required fields — read `resources/fieldsets/banners/<type>.yaml` to see them. **Use the full kit, not the same trio every time.** Across the catalog the temptation is to ship `banner_stat + banner_offer + banner_free_diagnostic + save_on_pinterest` on every article, which makes guides feel templated. Pick the type that fits the article's actual narrative shape:

| Set | Use when… | Example article fits |
|---|---|---|
| `banner_stat` | Article opens with a headline number you want anchored visually. | Pass-rate, salary, growth-projection pieces. |
| `banner_offer` | Flagship conversion block — eyebrow + headline + body + CTA. | Generic prep / "how to study" pieces, or any article that ends with "ready to start? get the prep package." |
| `banner_free_diagnostic` | "Where do I stand?" framing — badge + bullets + CTA + disclaimer. | Score / readiness / "should I take it?" pieces. |
| `banner_state` | Article touches state rules, fees, or availability. Requires a `states` entry reference. | Where-to-take, cost, age-rules, retake-fee pieces. |
| `banner_checklist` | Short list of items the reader should run through. | Scam-spotting (red flags), CDL/nursing/electrician requirements, exam-day prep. |
| `banner_comparison` | Us-vs-them or X-vs-Y framing fits naturally. | GED vs HiSET, GED vs HSD, Twigera vs other prep providers. |
| `banner_timeline` | Article describes a multi-week or multi-step path. | "How to get your GED in 6 steps", "GED → CNA → LPN → RN", retake schedules. |
| `banner_subject` | Article is single-subject. CTA points at the subject hub. | Calculator-on-GED (math), formula-sheet (math), extended-response (RLA). |
| `banner_quote` | Real student testimonial. **Requires a portrait asset** in `testimonials/` — skip if you don't have one. | Pass-rate / "people who did it" pieces. |
| `banner_urgency` | Genuine deadlines or filling test slots. Don't fake scarcity. | Test-date roundups, registration cutoffs. |
| `banner_video` | The article references a specific lesson or walkthrough video. | RLA extended-response, math word-problems. |
| `banner_all_subjects` | Cross-subject overview piece. | "What's on the GED" / curriculum overviews. |
| `pullquote` | A line from the body deserves visual emphasis (editorial, not promotional). | Anywhere the text earns it. |

Adapt the **content of every banner to the specific article** — same banner type, different copy. The eyebrow, headline, body, items, CTA label all should reflect what the reader is currently learning. Do not copy a banner whole from another guide.

## Mandatory placements

- **At least 1** conversion-class banner per guide (`banner_offer`, `banner_free_diagnostic`, `banner_checklist`, `banner_subject`, `banner_state`, or `banner_urgency` — anything with a CTA pointing at a money page). The article must give the reader a path forward.
- **0–1** `banner_stat` if the article cites a headline statistic in the first 200 words.
- **0–2** other banners from the kit as the source content warrants — pick the type that fits the narrative (timeline for step-by-step, comparison for X-vs-Y, etc.). Do not stuff banners — 3 total is a healthy ceiling.
- **Avoid the templated trio.** If your draft is reaching for `banner_stat + banner_offer + banner_free_diagnostic` again, ask whether one of those slots could become `banner_timeline` / `banner_comparison` / `banner_state` / `banner_checklist` instead. The catalog should rotate.
- **Exactly 1** `save_on_pinterest` set per guide (see "Pinterest set" below — different placement rules).

## Banner CTA targets — prioritize money pages

`cta_href` on **every** banner that carries a CTA — `banner_offer`, `banner_free_diagnostic`, `banner_checklist`, `banner_comparison`, `banner_timeline`, `banner_urgency`, `banner_video`, `banner_subject`, `banner_all_subjects`, and `banner_stat` when it has one — MUST point at a money page on the public site, not at another guide. `banner_state` is the exception only when its CTA is a state hub (which is a money page). The frontend lives at `/home/joenyambura/Twigera/twigera-cms-web` — money pages live under `src/app/`. Pick the most contextually relevant one for the article's topic:

| Page | When to use |
|---|---|
| `/online-ged-classes` | Generic prep / "how to study" / pass-rate articles. Default for `banner_offer`. |
| `/online-ged-classes/math` | Math-specific articles (scoring, formulas, calculator). |
| `/online-ged-classes/language-arts` | RLA / reading / writing / extended response articles. |
| `/online-ged-classes/science` | Science section articles. |
| `/online-ged-classes/social-studies` | Social studies section articles. |
| `/online-ged-classes/state/<state>` | State-specific articles (fees, age limits, where to take). |
| `/pricing` | Cost comparison / "how much does prep cost" articles. |
| `/diagnostic` | Default for `banner_free_diagnostic`. Top-of-funnel for any "where do I stand" framing. |
| `/guarantee` | Risk-reversal angle (pass guarantee, refund, retake fear). |

Hierarchy when in doubt: subject page > state page > `/online-ged-classes` > `/pricing` > `/diagnostic` > `/guarantee`. Never default a `banner_offer` to a category or guide URL — those are not money pages and do not convert.

Stat banners (`banner_stat`) MAY link to a relevant guide if the source-of-truth narrative is the better next click (example: an intro stat about scoring → `/guides/ged-passing-score`). Use that exception sparingly.

## Pinterest set — separate rules

The `save_on_pinterest` set is editorial Pinterest bait, not a conversion CTA. Treat it as its own placement constraint:

1. **Exactly one per guide** — adding a second clutters the article and cannibalizes the first save.
2. **Mid-article placement** — drop it after the article has earned the reader's attention (typically after the first 1–3 H2 sections), not in the intro and not in the conclusion. Pick a moment where the reader is most likely to want to bookmark and come back.
3. **Never adjacent to a banner.** The Pinterest set must have at least one substantive content node (paragraph, list, or heading-with-paragraph) between it and any `banner_*` set on either side. The reader should not see two boxed/decorated blocks back-to-back.
4. **Vary the random slot per article** — do not place every guide's pin set after exactly the same H2. Read the article and pick the natural break.
5. **`pin_image` MUST be `pins/<slug>.png` — same path as the top-level frontmatter `pin_image` field.** Never use `guides/<slug>.png` or `guides/<slug>-hero.png` here. The hero is 16:9 horizontal; Pinterest needs a 2:3 vertical asset (~1000×1500), which lives in `pins/`. The `resources/fieldsets/guide_content.yaml` fieldset enforces `folder: pins` when editing through the CP — bypass that constraint by writing YAML directly and you ship a broken pin. `pin_description` mirrors the frontmatter `pin_description`.

Example shape (note this is NOT next to a banner — it sits between two paragraphs/sections, and `pin_image` is `pins/`, NOT `guides/`):

```yaml
- type: paragraph
  content: [...]
- type: set
  attrs:
    id: pin1<topic>           # e.g. pin1colg, pin1math
    values:
      type: save_on_pinterest
      pin_image: pins/<slug>.png       # NEVER guides/<slug>.png — pin assets live in pins/
      pin_description: '<same string as frontmatter pin_description>'
- type: heading
  attrs: { level: 2 }
  content: [...]
```

## Internal interlinking — naturally weave guide links

Guides should reference other Twigera guides inline, not in a "related articles" footer dump. Aim for **3–6 inline links to other `/guides/<slug>` URLs** spread through the body, plus 1–3 links to state pages (`/online-ged-classes/state/<state>`) when the article touches geography. Rules:

1. **Anchor text matches the target's primary keyword or a close paraphrase** — not "click here" or "this guide".
2. **Link from the first natural mention** of a concept that has its own guide. Don't repeat the same internal link 3 times.
3. **Use relative paths** — `/guides/ged-passing-score`, never the full domain.
4. **Verify the target exists** before linking. Glob `content/collections/guides/*.{slug}.md` to confirm. Linking to a guide that doesn't exist yet is a 404 risk.
5. External links (.gov, .edu, primary research) keep their `target: _blank` + `rel: noopener noreferrer`. Internal links do NOT — they should open in the same tab.

Inline link mark for internal:

```yaml
- type: text
  text: 'GED passing score'
  marks:
    - type: link
      attrs:
        href: '/guides/ged-passing-score'
        rel: ''
        target: ''
```

The `related_guides` frontmatter field is for the rendered "related articles" rail and is in addition to inline links, not a substitute.

## Example: a paragraph with an inline link

```yaml
- type: paragraph
  content:
    - type: text
      text: 'Over '
    - type: text
      text: '97%'
      marks:
        - type: link
          attrs:
            href: 'https://www.adulteducationworks.com/ged-facts/'
            target: _blank
            rel: 'noopener noreferrer'
    - type: text
      text: ' of U.S. colleges accept GED graduates.'
```

## Image nodes inside body

```yaml
- type: image
  attrs:
    src: <statamic-asset-id-or-path>
    alt: 'Required, descriptive'
    title: ''
```

If you need an image, upload it through the artisan command first and reference its asset path. Never inline a remote URL.

## Anchors

Headings can carry an optional anchor:

```yaml
- type: heading
  attrs:
    level: 2
    id: scoring-tiers          # becomes #scoring-tiers in the rendered URL
```

Use anchors on H2s that are likely to be linked from other guides or from the FAQ.

## When in doubt

Open one of the published guides under `content/collections/guides/` and copy its structure. The Bard format is finicky and easier to mirror than to reason about from spec.
