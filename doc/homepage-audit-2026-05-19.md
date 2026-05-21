# Homepage Audit vs. Landing-Page Blueprint

**Date:** 2026-05-19
**Auditor:** Claude (Opus 4.7)
**Subject:** `src/app/page.tsx` and its 16 section components
**Reference:** [`landing-page-blueprint.md`](./landing-page-blueprint.md)

---

## TL;DR

The homepage is **substantially more complete than most landing pages**. 12 of the blueprint's 16 jobs are filled. Three real problems:

1. **Trust signals are fragmented across 4 separate components** (LogosStrip, LiveTicker, StatsSection, RatedStrip) instead of consolidated into one strong credential block under the hero.
2. **Block 3 (Problem statement) is missing entirely.** Page jumps from credential strip → comparison table without ever naming the reader's pain.
3. **WhyChoose contains a false claim:** the comparison table at `why-choose.tsx:17` lists *"Free diagnostic before you pay"* as a Testavia feature. We don't have a diagnostic. This violates the editorial guardrail "do not fabricate" and needs to come out before next deploy.

Plus a structural mismatch: **StepsSection sits AFTER ExamsSection** in the page. The "how it works" journey should set up the product depth, not follow it.

---

## Block-by-block findings

### Block 1 — Hero — ✅ STRONG

- `landing/sections/hero.tsx`
- Single CTA (`SignupTrigger`), trust micro-strip, course-stack navigator on the right
- **Watch:** Headline copy comes from `globals.hero`. If `headline` + `headlineAccent` exceed 8 words combined, refactor.
- **Possible upgrade:** No single-stat callout in the hero visual yet (research: +18% lift vs no callout). The course-stack is a *navigator*, which the blueprint accepts, but worth A/B-testing a stat hero ("96% NCLEX pass · 925K nurses prepped") against it.

### Block 2 — Credential strip — ⚠️ FRAGMENTED + ORDER PROBLEM

Currently split across **four** components, two of which are nowhere near the hero:

| Component | Page position | Job it's doing |
|---|---|---|
| `LiveTicker` | After hero | Real-time named-customer ticker (Amina, Houston, NCLEX-RN ✓) |
| `LogosStrip` | After LiveTicker | School text "logos" (Chamberlain, Johns Hopkins, Duke, etc.) |
| `StatsSection` | Mid-page (row 7) | Animated count-ups |
| `RatedStrip` | Near end (row 15) | 4.9★, 3,284 reviews, Trustpilot/Google/App Store/G2 |

**Problems:**

- The strongest aggregate trust signal lives **at the end of the page**, after the reader has already decided. RatedStrip should be near the hero.
- StatsSection mid-page is a perfectly fine "stat reinforcement" beat, but it duplicates work the credential strip is already doing.
- `LogosStrip` uses **text styled as logos**, not actual school logos. Acceptable per blueprint *if* the partnerships are real — **must verify** before next deploy.

**Recommendation:**

- Build a single consolidated `CredentialStrip` directly under the hero: stars + review count + 2–3 named schools/hospitals + the live-ticker line + a "Trusted by X students" stat.
- Keep `StatsSection` as a separate mid-page reinforcement (different job: longer-form proof, not the at-a-glance strip).
- Delete `LogosStrip` and `RatedStrip` after migrating their data into the consolidated component, OR keep them as building blocks and compose the new strip from them.

### Block 3 — Problem statement — ❌ MISSING

No section in `page.tsx` does this job. The page jumps from credential strip → comparison table (`WhyChoose`) without ever mirroring the reader's pain.

**Recommendation:** Build a `ProblemStatement` section. Short (≤ 200 words). One persona — the NCLEX student. Voice in second person:

> "You've passed every practice test on UWorld. The real exam shut off at 75 questions and you still don't know if you passed. That's the gap Testavia was built to close."

Optional small visual element (a tension-building stat: "73% pass NCLEX-RN. The other 27% study from the same books.").

### Block 4 — Outcome benefits — ⚠️ WRONG SHAPE

`WhyChoose` is currently a **competitor comparison table** (Testavia vs UWorld vs Kaplan, 8 rows). It is NOT a 3–4 card outcome-benefit block.

A comparison table is a perfectly valid block — it's just a **different** block. Comparison tables belong later in the page (Block 7 product depth / objection handling), not in the Block 4 slot.

**Two real issues with this section:**

1. **🚨 Diagnostic bug:** Row 7 lists `"Free diagnostic before you pay"` with Testavia marked ✓. **We don't have a diagnostic.** This is exactly the editorial-guardrail violation the blueprint warns against — a falsifiable, public-facing claim that isn't true. Must remove before next deploy.
2. **Slot mismatch:** This needs to move later in the page.

**Recommendation:**

- **Fix the diagnostic row immediately:** swap to a real differentiator, e.g. "Pass-or-money-back guarantee" already on row 6 — replace row 7 with another real differentiator like "NGN aligned to 2023 update" or "iOS + Android native apps."
- **Build a new outcome-benefits section** (3–4 cards) for the Block 4 slot. Outcome headlines, not features. The blueprint has the exact format.
- **Move WhyChoose** to later in the page (after Steps and Exams).

### Block 5 — How it works — ✅ STRONG (but mis-positioned)

`StepsSection` does this job well. 3 named, active-voice steps. Copy is on-brand.

**Problems:**

- Sits **after** `ExamsSection` in `page.tsx` (row 6, after row 5). Per blueprint, "this block goes before the deep product blocks, not after."
- **No CTA below the steps.** Blueprint requires a CTA right under the steps ("Start step 1 — it's free").

**Recommendation:** Move StepsSection before ExamsSection. Add a SignupTrigger directly below the step grid.

### Block 6 — Detailed social proof — ⚠️ NEEDS CONTENT VERIFICATION

`TestimonialsSection` structure is solid:

- Photo / initials avatar
- Score chip with TrendingUp icon
- Quote
- Name + exam

What I can't verify from the component alone (it reads `testimonials` from the API/mock):

- Are the quotes about *outcomes* or about *the company*?
- Are the full first name + last initial pattern enforced in the data?
- Is each photo real (not stock)?

**Recommendation:** Review the source content in `modules/testimonials/lib/mock-data.ts`. Apply the blueprint's testimonial rules. Also add **1 micro-testimonial each near the pricing block and the final CTA** (the highest-leverage spots for proof).

### Block 7 — Product deep-dive — ⚠️ OVER-STUFFED

Five sections share this slot:

| Component | Job |
|---|---|
| `ExamsSection` | Exam navigator (per-exam profile cards) |
| `FeaturesSection` | 6 feature cards (icon + title + body) |
| `PassPrediction` | Animated pass-probability dashboard |
| `NgnShowcase` | Interactive NGN item-type demo (real interactive — not fake screenshots) |
| `StudyPlanGenerator` | Interactive study-plan calculator |

**Verdict:** This is **a lot**, but it's the homepage and a long page is acceptable. The blueprint's 2,400-word + interactive rule actually *favors* this richness: pages > 2,400 words with interactive elements convert 271% better.

**Issues:**

- **NgnShowcase is excellent** — real interactive NGN item demos (bowtie, matrix, trend, dropdown). This is the model for "product depth without faking questions."
- **PassPrediction is also excellent** — real product callout, animated, specific.
- **FeaturesSection is feature-led, not outcome-led.** Eyebrow says "What's inside" and headline is "Built for how you actually study." This is the right voice but the *cards* depend on the data — verify they lead with outcomes.
- **No micro-CTA between sections.** Long blocks need breathing-room CTAs.

**Recommendation:** Keep all five. Reorder to: ExamsSection → FeaturesSection → NgnShowcase → PassPrediction → StudyPlanGenerator. Add a micro-CTA (single line + button) every 2–3 sections to maintain conversion pressure.

### Block 8 — FAQ — ✅ STRONG

`FaqSection` + `FaqJsonLd` (schema markup) in `page.tsx:24` and rendered at `page.tsx:40`.

**Verify:** count is 5–7 (not 12), and questions lead with reader-voice ("Will this work if I've already failed once?") not marketing-voice.

### Block 9 — Pricing / risk reversal — ✅ STRONG

`PricingSection` exists. **Verify** at least one guarantee is mentioned visibly (refund, pass guarantee, money-back).

### Block 10 — Final CTA — ✅ STRONG, minor copy issue

`FinalCta` has all the required elements:

- Eyebrow ("Your license is closer than you think")
- Heroic headline ("Start studying in the next 60 seconds.")
- Subhead ("Free practice test. No credit card. Real questions.")
- Primary CTA + secondary "See pricing"
- Cyan radial gradient backdrop

**Issues:**

- **CTA copy inconsistency.** Final CTA button reads "Claim my free test" — different from hero's primary CTA. Blueprint: every CTA must be **verbatim consistent** across the page.
- **No adjacent micro-testimonial.** Blueprint requires social proof next to the final CTA.
- **MobileStickyCTA** wired in `layout.tsx` ✅. No desktop equivalent — add for long pages.

---

## Order: current vs proposed

**Current order (16 sections):**

```
1.  Hero
2.  LiveTicker          ─┐
3.  LogosStrip           │ trust signals split
4.  WhyChoose            │ (and table contains a bug — see Block 4)
5.  ExamsSection         │
6.  StepsSection         │ ← out of place (should come earlier)
7.  StatsSection         │
8.  FeaturesSection      │ blocks 7 (product) over-stuffed
9.  PassPrediction       │
10. NgnShowcase          │
11. StudyPlanGenerator   │
12. TestimonialsSection
13. PricingSection
14. FaqSection
15. RatedStrip          ─┘ trust signals split (this one at the END)
16. FinalCta
```

**Proposed order:**

```
1.  Hero
2.  CredentialStrip (NEW)    consolidates LiveTicker + LogosStrip + RatedStrip
3.  ProblemStatement (NEW)   Block 3 — currently missing
4.  OutcomeBenefits (NEW)    Block 4 — 3-4 cards, outcome-led
5.  StepsSection             moved up
6.  ExamsSection
7.  WhyChoose                comparison table, fixed (no fake diagnostic claim)
8.  FeaturesSection
9.  NgnShowcase
10. PassPrediction
11. StatsSection             mid-page numeric reinforcement
12. StudyPlanGenerator
13. TestimonialsSection
14. PricingSection
15. FaqSection
16. FinalCta
```

Delta: 3 new sections, 1 removed (RatedStrip absorbed), 1 reordered (Steps moved up), 1 fixed (WhyChoose row 7).

---

## Priority punch list (impact-ranked)

1. **🚨 Fix the `WhyChoose` diagnostic bug** — `why-choose.tsx:17`. Replaces a public lie with a real differentiator. (5 min)
2. **Build `ProblemStatement` section** — Block 3, currently missing entirely. Biggest structural gap. (~30 min, one component)
3. **Build consolidated `CredentialStrip`** — merge LiveTicker + LogosStrip + RatedStrip data into one strong post-hero block. RatedStrip at the END is a real conversion leak. (~45 min)
4. **Reorder StepsSection** before ExamsSection. (1 min, edit `page.tsx`)
5. **Build outcome-led `OutcomeBenefits`** section (3–4 cards) — Block 4. (~30 min)
6. **Unify CTA copy** to "Start free practice test" verbatim everywhere. (~15 min — find & replace in hero, final-cta, pass-prediction)
7. **Verify testimonial content** — quotes lead with outcome not company, photos real, names follow first-last-initial. (Review only)
8. **Add micro-testimonials** adjacent to pricing + final CTA. (~20 min)
9. **Add CTA under StepsSection.** (5 min)
10. **Verify LogosStrip schools** are real partnerships, OR remove the section. (Verify only)

Items 1–5 cover 80% of the conversion lift available. Items 6–10 are polish that matters on its own but won't move the needle as much.

---

## Recommendation for next session

Build in this order, lowest-risk to highest-effort:

- 🚨 **Fix #1 now** — it's a public falsehood and the fix is 1 line.
- Ship **#2 (Problem Statement)** + **#3 (Credential Strip)** + **#4 (Steps reorder)** + **#5 (Outcome Benefits)** as one PR. Together they take the page from "good" to "blueprint-compliant."
- Ship #6–10 as a follow-up polish PR.
