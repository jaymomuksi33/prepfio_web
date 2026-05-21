'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/modules/core/components/ui/accordion';
import type { Faq } from '@/modules/faqs/types';

/**
 * Pricing-specific FAQ. These eight questions sit only on /pricing — the
 * generic FAQ section on the landing page covers product-fit, not refund
 * mechanics or institutional pricing.
 */
const PRICING_FAQS: readonly Faq[] = [
  {
    id: 'refund',
    question: "What's the refund policy — and how exactly does it work?",
    answer:
      "Email support@testavia.com within 30 days of purchase from any plan and we issue a full refund to your original card. No phone trees, no \"are you sure?\" screens, no requirement that you finish a percentage of the course. We'd rather refund a non-fit than keep someone unhappy.",
  },
  {
    id: 'expiry',
    question: 'What happens when my access expires? Can I extend?',
    answer:
      "Your account doesn't disappear — your dashboard stays so you can see your stats and bookmarked questions. To regain question access, you can extend any active plan at a pro-rated discount (typically 30–50% off the renewal price) inside your dashboard.",
  },
  {
    id: 'switch',
    question: 'I bought TEAS and now I need HESI. Can I switch?',
    answer:
      "Yes — we'll move the unused portion of your plan to the new course as credit, no penalty. Common path with Pre-Nursing students who find out their target school changed exam requirements after they enrolled. Email support and we'll handle it the same day.",
  },
  {
    id: 'guarantee',
    question: 'How does the Pass Guarantee actually work?',
    answer:
      "On qualifying plans (NCLEX Sure PASS, NP Sure PASS, CCRN Sure PASS), if you complete the full study path — finish the Q-Bank, pass at least one readiness assessment at 70%+, and still fail the exam on your first sit — we refund your plan in full. No \"buy another course\" credit games. Conditions are listed on each course page.",
  },
  {
    id: 'blueprint',
    question: 'Is your content updated for the current exam blueprint?',
    answer:
      'Every course is built against the current NCSBN, ATI, ANCC, AANP, or AACN test plan — we re-audit when a plan changes (NCLEX NGN, April 2026 NP plans, etc.) and ship updates inside your existing plan at no extra cost. The "blueprint year" is shown at the top of every Q-Bank.',
  },
  {
    id: 'sharing',
    question: 'Can I use my plan on multiple devices? Share with a friend?',
    answer:
      "Use it on as many devices as you want — phone, tablet, laptop, library desktop — one login, instant sync. Sharing the login with someone else, though, will get the account flagged. Schools have a separate group-purchase program (below).",
  },
  {
    id: 'schools',
    question: 'Do you offer institutional or group pricing for nursing schools?',
    answer:
      'Yes — bulk seats start at 10 students with a 25%+ discount, includes a faculty dashboard for cohort performance, custom assignments, and curriculum alignment. Email schools@testavia.com or visit /for-schools.',
  },
  {
    id: 'payment-plan',
    question: 'Is there a payment plan for the longer-duration tiers?',
    answer:
      "For plans over $300 (NP Sure PASS, Intense PREP, CCRN bundles) we offer a 4-payment split through Affirm at checkout — no interest, no credit check. For plans under $300 it's a single charge; we don't carry a payment plan on items where the fee structure would exceed the convenience.",
  },
];

export function PricingFaq() {
  return (
    <section id="faq" className="section">
      <div className="container max-w-4xl space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">Pricing FAQ · 8 questions</span>
          <h2 className="display-h2">
            Things buyers ask{' '}
            <span className="display-accent">before they swipe.</span>
          </h2>
        </header>

        <Accordion
          defaultValue={[PRICING_FAQS[0]!.id]}
          className="rounded-3xl border border-border bg-card px-6 shadow-sm md:px-10"
        >
          {PRICING_FAQS.map((f) => (
            <AccordionItem key={f.id} value={f.id}>
              <AccordionTrigger>{f.question}</AccordionTrigger>
              <AccordionContent>{f.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
