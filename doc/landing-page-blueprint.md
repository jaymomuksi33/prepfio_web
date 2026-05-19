# NurseAce Landing Page Blueprint

> The single source of truth for how every conversion-oriented page on NurseAce is structured.
> If a page can convert a visitor — homepage, exam landing pages, course pages, comparison pages — it follows this blueprint.

**Owner:** Joe (Big Daddy)
**Status:** Living document. Update when CRO data contradicts a rule, not when taste prefers something else.
**Last updated:** 2026-05-19

---

## 0 · Why this doc exists

Three reasons:

1. **Consistency.** Every NurseAce landing surface (`/`, `/nclex-rn`, `/teas`, `/fnp`, `/for-schools`, future cohort/promo pages…) should feel like the same product made the same promises. The blueprint enforces that without micromanaging every page.
2. **CRO discipline.** Most landing pages quietly lose conversions because *one block is bleeding the others dry* — a generic hero, an unverifiable stat, a CTA forest. The blueprint encodes what research says actually moves the needle so we stop relitigating decisions per page.
3. **Speed.** When a new page (state-specific NCLEX hub, employer page, etc.) needs to ship, the block list is already decided. Writers and designers fill blocks, they don't invent structure.

When NOT to use this blueprint: blog articles, legal pages, the dashboard. This is for **sales/conversion surfaces only**.

---

## 1 · The NurseAce conversion model

Every page funnels to **one** primary conversion event:

> **Start free practice test** — opens the signup modal, captures email + chosen exam, drops the user into a real practice session.

That's it. No "diagnostic test." No "download the guide." No "schedule a demo." The free practice test is the asset because:

- **Value up front.** They get actual question practice, not a sales pitch.
- **Self-segmenting.** Choosing the exam in the modal tells us which marketing track they're on.
- **Same CTA across the entire site** — visual recognition compounds.

The secondary CTA (when one exists) is **"See sample questions" / "See full curriculum"** — a low-commitment scroll-or-navigate. Never a competing form.

### What pages must NOT do

- Introduce a *third* CTA fighting for attention (no "Book a demo," "Watch the webinar," "Download PDF" living alongside the free test)
- Send users to pricing without first establishing why
- Treat the signup modal as a footer afterthought — it's the page's job
- Use any "diagnostic" framing — we don't have one yet, and pretending we do breaks trust

---

## 2 · Audience & voice

NurseAce serves a wider funnel than a single-exam tool. Three personas, each gets primary positioning on different pages:

| Persona | Where they land | What they need to read in the first 5 seconds |
|---|---|---|
| **Pre-nursing applicant** (TEAS/HESI) | `/`, `/pre-nursing`, `/teas`, `/hesi-a2` | "We'll get you into nursing school." |
| **Nursing student / new grad** (NCLEX-RN, NCLEX-PN) | `/`, `/nclex-rn`, `/nclex-pn`, `/nursing-school` | "We'll get you past the NCLEX on the first try." |
| **Working nurse pursuing advanced practice** (FNP, AGNP, PMHNP, CCRN) | `/nurse-practitioner`, `/ccrn`, sub-pages | "We'll get you board-certified, written by NPs who passed." |

The homepage primary persona is the **NCLEX student** (biggest volume, highest urgency), with secondary surfaces for the other two.

### Voice rules

- **First person plural** ("we") for the brand. **Second person** ("you") for the reader.
- **Specific numbers > vague claims.** "1,847 questions" beats "thousands of questions." "94% pass rate" beats "high pass rate."
- **Outcome before feature.** "Pass NCLEX on the first try" before "adaptive question bank."
- **"Built by nurses who passed"** is the load-bearing positioning line. Use the literal phrase or a close variant on every page.
- **Never fabricate stats.** If a number isn't verified, don't write it. (See §11 Editorial guardrails.)
- **Plain English over clinical jargon** in headlines. Jargon is fine in product mockups and feature copy where it signals credibility.

---

## 3 · The 10-block structure

Every conversion page is built from these 10 blocks, in this order. Some blocks are optional on shorter pages (noted). Most pages run all 10.

### Block 1 — Hero (above the fold) — **CRITICAL**

**Goal:** In 5 seconds, the reader understands who it's for, what they get, and what to do next.

**Required:**

- **H1 headline** — under 8 words / 44 characters. Leads with the specific outcome.
  - ✅ "Pass the NCLEX. Built by nurses who passed."
  - ❌ "Welcome to the future of adaptive nursing education."
- **Subhead** (1 sentence, ≤ 25 words) — clarifies who it's for + what the offer is.
- **Primary CTA button** — always "Start free practice test" (action-verb-led). High-contrast (accent on dark, foreground on light).
- **Trust micro-strip** below the CTA — 3 items max (e.g., "Written by US RNs · 96% pass rate · Free to start"). Icons optional.
- **Visual** — see hero-visual rules below.

**Hero visual rules** (from 2026 CRO research — see §13):

- Single-stat hero (real product callout): **+18% conversion**
- Stock-image hero: **worse than no hero at all**
- Video hero: **−7%**
- Implication: the right side of the hero is for **proof or product**, not a model in scrubs. Acceptable variants:
  - A real product callout ("94% pass probability after 6 weeks")
  - A course/exam navigator (current homepage approach — the stair-step deck)
  - A real outcome card with a real student name + result
  - **Not acceptable**: a generic nurse photo with no proof element

**Common mistakes:**

- Hero that describes the *company* ("NurseAce is an AI-powered…") instead of the *outcome for the reader*
- More than one CTA in the hero
- Trust strip with unverifiable claims ("trusted by thousands")

---

### Block 2 — Credential strip / named trust (immediately below hero)

**Goal:** Within the first scroll, prove this isn't a fly-by-night app. Named, specific, falsifiable.

**Required (use any 2–3):**

- **Real numbers**: "925K nurses prepped · 96% NCLEX pass rate · 4.9★ across 3,200 reviews"
- **Named institutions/employers** (when permitted): "Used at [School A], [School B], [Hospital C]"
- **Press / accreditation marks**: NCSBN-aligned, ATI-aligned, AANP-aligned (only if literally true)
- **Real photo testimonial micro-strip** with full names

**Critical rule:** Generic "trusted by thousands" copy now performs **statistically identically to no social proof at all** (per 2,000-page test). If we can't name something specific, we don't write a social-proof block. We write a different block.

**Visual options:**

- A horizontal logo bar (schools, hospitals)
- A live-ticker style readout ("Sarah from Houston passed NCLEX-RN · 12 min ago")
- A row of 3 micro-testimonial cards with photo + name + result

**Optional on short pages** (e.g., a single-exam landing page where Block 7 already carries social proof).

---

### Block 3 — Problem statement (the reader's pain in their words)

**Goal:** Mirror the reader's situation back to them so they think *"this is for me."* Sets up the rest of the page as the answer.

**Required:**

- **Eyebrow** naming the pain ("The 73% pass rate doesn't reassure you. It scares you.")
- **Short heading** that names the problem
- **Lede paragraph** (2–4 sentences) — second-person, specific, no fluff
- **Optional: 3 short pain bullets** for scanners

**Voice notes:**

- Write to one persona, not all of them
- Use **the words the reader uses**, not internal company language. "I keep failing practice tests" beats "you struggle with retention metrics."

**Frameworks that work here:**

- **PAS** (Problem · Agitate · Solution) — for emotionally-loaded surfaces
- **Before / After** — for conversion-focused pages where outcome is the lead

**Optional on the homepage** (often replaced by the credential strip carrying the weight) but **required on single-exam landing pages** where intent is high.

---

### Block 4 — Outcome-led benefits (3–4 cards)

**Goal:** Show *what life looks like after using NurseAce.* Not what the product does — what the reader gets.

**Required:**

- **3 or 4 cards** (not 5+, not 2 — 3–4 is the cognitive sweet spot)
- Each card: icon + outcome headline (≤ 6 words) + 1-sentence explainer

**Rule: outcome first, feature second.**

| Outcome-led (✅) | Feature-led (❌) |
|---|---|
| Pass NCLEX on the first try | NGN-aligned question bank |
| Walk in test day knowing what's coming | Real-exam fidelity questions |
| Cut prep time from 10 weeks to 6 | Adaptive learning engine |
| Stop guessing, see your pass probability | Predictive scoring model |

The "Why Choose" section is this block.

---

### Block 5 — How it works (3 steps, named)

**Goal:** Remove the "I don't know what I'd actually do" objection. Make the journey concrete.

**Required:**

- **3 numbered steps** (occasionally 4; never 5+)
- Each step: number + step name + 1-sentence description + a small visual
- Each step is **active voice, second person**: "Take," "Choose," "Practice"
- A primary CTA below the steps ("Start step 1 — it's free")

**NurseAce 3-step canonical:**

1. **Tell us your exam.** NCLEX-RN, TEAS, FNP boards — pick your track.
2. **Practice the real thing.** Adaptive questions written by US RNs and NPs.
3. **Know when you're ready.** Live pass-probability updates as you practice.

This block goes **before** the deep product/feature blocks, not after.

---

### Block 6 — Detailed social proof (testimonials with faces + results)

**Goal:** Specific, named, outcome-anchored testimonials. The highest-leverage block on the page after the hero.

**Required for each testimonial:**

- **Real photo** (or initials avatar if photo unavailable — never a stock smiling-nurse)
- **Full first name + last initial** ("Sarah K.")
- **Role** ("RN, Houston Methodist")
- **Specific outcome** with a number ("Passed NCLEX-RN in 75 questions")
- **Quote** (2–4 sentences max, in the testimonial-giver's voice, not ours)

**Volume:** 3–6 testimonials on most pages. Mix:

- One pre-nursing → nursing school win
- One NCLEX-RN first-try pass
- One advanced-practice (FNP/CCRN) win
- One time-to-ready story (passed in X weeks)

**Placement:** Mid-page, but **also** place 1 micro-testimonial near the pricing block and 1 near the final CTA (per CRO research: highest-leverage spots for proof are *next to the conversion ask*).

**Mistakes:**

- Stock photos with fake names → instantly kills trust if spotted
- Quotes about *the company* ("NurseAce is amazing") instead of *the outcome* ("I passed in 75")
- More than 6 — readers tune out

---

### Block 7 — Product deep-dive / what you'll actually practice

**Goal:** Show the product. Concrete, specific, falsifiable.

**Required (pick the right variant for the page):**

- **Exam navigator** (homepage): a card per exam track with code, format, library size, link to detail
- **Question type showcase** (exam-specific pages): real example of an NGN item type, a SATA question, a dosage-calc walkthrough
- **Feature grid** (alternate): 4–6 feature cards (CAT simulator, NGN coverage, video rationales, pass prediction, etc.) — each with a specific number

**The trap to avoid:** fake question screenshots that look like the product but aren't real. Either show the actual product UI or show structural information (curriculum, format, scope) — never invented mockups that mimic real exam questions.

**Interactive content rule:** When the page is long (> 2,400 words), at least one block here should be **interactive** — a study-plan generator, a pass-probability estimator, a curriculum explorer. Interactive long-form pages convert **271% better** than static long-form (per CXL Long-Form Content Study).

---

### Block 8 — FAQ (5–7 questions, schema-marked)

**Goal:** Two jobs at once.

1. Kill residual objections that stop conversion (pricing fairness, refund, "will this work for me?")
2. Earn AI Overview / ChatGPT / Perplexity citations

**Required:**

- **5–7 questions, no more.** Past 7, readers stop reading and AI engines stop citing.
- **`FAQPage` JSON-LD schema** — non-negotiable for AEO
- Questions in the reader's voice ("Will this work if I've already failed once?") not in marketing voice ("What are NurseAce's pass guarantees?")
- Answers ≤ 60 words. Citable, declarative, lead with the answer.

**Required questions on every NurseAce conversion page** (adapt per exam):

1. Is it really free to start? (Lead with: yes, and exactly what's included)
2. Who writes the questions? (Lead with: practicing US RNs and NPs, names + credentials)
3. How is this different from UWorld / Archer / Kaplan? (Lead with: the *one* honest differentiator for that page's persona)
4. What if I fail anyway? (Lead with: refund policy, retake support)
5. How long does prep take? (Lead with: a specific range with the assumption)

---

### Block 9 — Pricing or risk-reversal

**Goal:** Remove the money objection. If pricing is on a separate page, this block previews it + leads with the guarantee.

**Required:**

- **Transparent pricing** (or "from $X/mo" with link to full pricing) — opaque pricing kills trust
- **At least one guarantee** — refund, pass guarantee, free trial, money-back-if-you-fail
- **Comparison framing** — what this costs vs. the cost of failing the exam (one retake = ~$200; tuition delay = $$$$)

**Layout pattern:** 3 plan cards (Starter / Standard / Pro), with **one** clearly featured (cyan border, "Most popular"). Don't ladder more than 3.

**Risk reversal copy variants:**

- "7-day no-questions refund"
- "Pass NCLEX or your next 6 months free"
- "Cancel anytime. Your account stays free forever."

Even when full pricing lives at `/pricing`, every conversion page reinforces the **guarantee** somewhere on the page.

---

### Block 10 — Final CTA (+ sticky CTA)

**Goal:** Last chance for the reader who scrolled this far. Repeat the same primary CTA. No new offer.

**Required:**

- **Single big CTA block** — eyebrow + headline + 1-line subhead + the same "Start free practice test" button
- **One supporting micro-testimonial or stat** right next to the CTA (per CRO research: social proof adjacent to CTAs reduces last-minute hesitation)
- **Sticky bottom CTA on mobile** (and desktop on long pages) — the sticky alone lifts conversion **+11%**, which is most of the total CTA-placement gain available

**Sticky CTA rules:**

- Appears after the reader scrolls past the hero (not on first paint — too noisy)
- Disappears on the final CTA block (visual conflict)
- Compact: button + 1 line of microcopy ("Free · 60 seconds")
- The mobile sticky already exists at `layout.tsx` (`MobileStickyCTA`) — desktop equivalent should match

---

## 4 · Cross-cutting rules (apply to every block)

### One CTA, repeated

Across the entire page, one primary CTA, one secondary CTA. Each repeated 3–5 times. Never introduce a fourth competing CTA.

### Form fields

Every field past 4 **roughly halves conversion**. The signup modal must capture:

1. Email (required)
2. Chosen exam (required, but pre-selected when arriving from an exam landing page)
3. (Optional but valuable) Target test date — pre-fills the study plan

Anything beyond that is gated *after* signup, never before.

### Mobile-first

80% of landing-page traffic is mobile in 2026.

- Minimum body text: 16px
- Tap targets: 44×44px minimum
- Hero loads in < 2.5s on 4G (LCP target)
- Sticky mobile CTA always present
- Stair-step / tilted card decorations are `md:` only — mobile gets clean vertical stacks

### No nav header on dedicated landing pages

The marketing homepage gets a header (we have one). But pages that need to convert (paid-traffic landers, promo pages, post-signup nurture surfaces) should have **no top nav**, only a logo and a sticky exit-to-home link. Every header link is an exit.

### Visual rhythm

- **Tints alternate.** Sections alternate `bg-bg-tint` / `bg-bg-deep` / no-bg to create visual cadence
- **One editorial moment per page** — one oversized typographic display, one signature decorative element
- **Cyan glow is reserved** — for the primary CTA, the featured pricing tier, and one product-proof callout. Not decoration.

---

## 5 · AEO / AI Overview readiness

Pages don't just rank in Google now. They get cited in ChatGPT, Perplexity, AI Overviews. Two cheap moves:

1. **FAQPage schema** on every conversion page with 5–7 Qs (covered in Block 8). Most reliable single move to earn AI citations.
2. **Citable passages** — write at least 3 paragraphs on every page that are self-contained, declarative, and answerable in isolation. E.g., "The NCLEX-RN is a computer-adaptive test of 75–145 questions, scored on a binary pass/fail basis." Boring? Yes. Cited? Yes.

For deeper AEO work, the `seo-geo` skill in this project covers it.

---

## 6 · Editorial guardrails

### Do not fabricate

- Pass rates, student counts, school partnerships, NCSBN/ATI/AANP relationships — verify before writing
- Question count numbers — must match actual product
- Testimonials — every quote, photo, name, and outcome must be real and consented

### Do not name specific competitors

Anywhere on the site — comparison tables, FAQ answers, metadata, hero copy — **do not name specific competitor products** (UWorld, Kaplan, Archer, Mometrix, Saunders, Naxlex, etc.). Refer to them generically: "Others," "other NCLEX prep apps," "most prep providers," "leading prep providers."

Reasons: legal exposure on comparison claims, dignity (we don't punch down by name), and the comparison tells a stronger story as "us vs everyone else" than "us vs two named brands."

If a comparison feels weaker without naming, the **comparison itself** is weak — fix it with stronger differentiators, not by naming the rival.

### Must verify before going live

- Every external claim (governing body affiliation, accreditation, pass rate)
- Every testimonial (signed consent on file)
- Every stat in the hero or credential strip

### Required disclosures

- "NurseAce is not affiliated with NCSBN / ATI / AANP" footnote on any page that mentions those bodies
- Refund policy linked from every page that mentions a guarantee
- Pricing page reachable in ≤ 1 click from any conversion surface

---

## 7 · Block-to-component map (existing NurseAce code)

For implementation reference, here's where each block currently lives:

| Block | Current component | Status |
|---|---|---|
| 1 Hero | `landing/sections/hero.tsx` | ✅ Built |
| 2 Credential strip | `landing/sections/logos-strip.tsx`, `live-ticker.tsx`, `rated-strip.tsx` | ⚠️ Split across 3 — review |
| 3 Problem statement | — | ❌ Missing |
| 4 Outcome benefits | `landing/sections/why-choose.tsx` | ✅ Built |
| 5 How it works | `landing/sections/steps-section.tsx` | ✅ Built |
| 6 Detailed social proof | `landing/sections/testimonials-section.tsx` | ⚠️ Verify photo + outcome rule |
| 7 Product deep-dive | `landing/sections/exams-section.tsx`, `features-section.tsx`, `ngn-showcase.tsx`, `pass-prediction.tsx`, `study-plan-generator.tsx` | ✅ Multiple, possibly over-stuffed |
| 8 FAQ | `landing/sections/faq-section.tsx` + `FaqJsonLd` | ✅ Built |
| 9 Pricing / risk reversal | `landing/sections/pricing-section.tsx` | ✅ Built |
| 10 Final CTA | `landing/sections/final-cta.tsx` + `layout/mobile-sticky-cta.tsx` | ✅ Built |

When building a new page, start from this map. Reuse a component if it already exists; only create a new section component if no existing one carries the block's job for this page's persona.

---

## 8 · Pre-launch checklist (per page)

Before any page goes live:

- [ ] Hero H1 ≤ 8 words, outcome-led
- [ ] Primary CTA = "Start free practice test" (or page-specific variant with the same job)
- [ ] At least one named, specific trust signal in the first viewport
- [ ] No fake mockups, no stock smiling nurses, no fabricated stats
- [ ] 3–4 outcome benefit cards (not feature-led)
- [ ] 3-step "how it works" with named active-voice steps
- [ ] ≥ 3 testimonials, each with: photo (or initials), full first name + last initial, role, specific numeric outcome, real quote
- [ ] Product/curriculum section that doesn't simulate sample questions in a fake exam UI
- [ ] 5–7 FAQ entries with `FAQPage` JSON-LD
- [ ] Pricing transparent OR linked + risk-reversal mentioned on this page
- [ ] Final CTA matches the primary CTA verbatim
- [ ] Mobile sticky CTA enabled
- [ ] No third competing CTA anywhere on the page
- [ ] Form fields ≤ 4 in the signup modal
- [ ] LCP < 2.5s on 4G (measure)
- [ ] All external claims (pass rates, partnerships, accreditation) verified
- [ ] Refund policy linked from any guarantee mention

---

## 9 · Versioning + dissent

When the data contradicts a rule in this doc, **update the rule with the data attached.** Don't fork. Don't add competing patterns silently. The whole point of one blueprint is one playbook.

When taste contradicts a rule, **the rule wins** unless someone produces test data. Taste-vs-data fights end the same way every time.

---

## 10 · Sources

The CRO claims in this doc come from:

- [Digital Applied — 2,000 Landing Pages Tested in 2026](https://www.digitalapplied.com/blog/landing-page-conversion-study-2000-pages-tested-2026)
- [CXL — How to Build a High-Converting Landing Page](https://cxl.com/blog/how-to-build-a-high-converting-landing-page/)
- [CXL — B2B Landing Page Infrastructure (CRO-first playbook)](https://cxl.com/blog/landing-page-infrastructure/)
- [Branded Agency — Anatomy of a High-Converting Landing Page (2026)](https://www.brandedagency.com/blog/the-anatomy-of-a-high-converting-landing-page-14-powerful-elements-you-must-use-in-2026)
- [Demand Curve — Anatomy of a High-Converting Landing Page](https://www.demandcurve.com/lessons/anatomy-of-a-high-converting-landing-page)
- [Sender.net — 50+ Landing Page Statistics 2026 (citing Unbounce Q1)](https://www.sender.net/blog/landing-page-statistics/)
- [Unbounce — CRO Best Practices](https://unbounce.com/conversion-rate-optimization/cro-best-practices/)
- [SaaS Hero — Landing Page CTA Placement Guide](https://www.saashero.net/design/landing-page-design-cta-placement/)
- [Apexure — Landing Page CRO Strategy 2026](https://www.apexure.com/blog/landing-page-cro-strategy)
