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
      "When your plan's access window ends (30, 90, or 180 days depending on what you bought), your dashboard locks but your account stays. If you need more time, you can extend in two clicks from your account page at the prorated rate for the additional days — no need to re-buy the whole plan. And if your guarantee qualifies you for a free extension, that's applied automatically.",
  },
  {
    id: 'switch',
    question: 'I bought TEAS and now I need HESI. Can I switch?',
    answer:
      "You don't switch — you add. If your school changed its required exam, or you're applying to programs that want both, you can add the second course at the combo rate, which is less than buying it standalone. Email support@testavia.com and we'll credit what you've already paid toward the combo. Nobody pays twice for overlapping content.",
  },
  {
    id: 'guarantee',
    question: 'How does the Pass Guarantee actually work?',
    answer:
      "Every exam family has a guarantee tied to its real outcome. Pre-nursing courses (TEAS, HESI) use the Score Lift Guarantee: take the day-1 diagnostic, complete your plan, sit your exam within 90 days, and if you don't lift 10+ points, you get a full refund plus 90 days free. NCLEX courses use Pass-or-Refund: same setup, but the bar is passing the exam. The exact criteria for each are listed on that course's page, so you always know what qualifies before you buy.",
  },
  {
    id: 'blueprint',
    question: 'Is your content updated for the current exam blueprint?',
    answer:
      "Yes, and we refresh quarterly. TEAS content tracks the ATI TEAS 7 blueprint including the 2024 science update. HESI follows Elsevier's current A2 outline. NCLEX-RN and NCLEX-PN are built to the 2026 NCSBN test plans with full NGN item coverage. When a testing body publishes a change, we update the affected questions and flag it in your dashboard — you don't study outdated material.",
  },
  {
    id: 'sharing',
    question: 'Can I use my plan on multiple devices? Share with a friend?',
    answer:
      "Multiple devices, yes — one login works across iOS, Android, and web, and your progress syncs in real time, so you can drill on your phone and review on a laptop. Sharing an account with another person, no. Each plan is for one test-taker, and shared logins get flagged. If you and a study partner both need access, reach out about our 2-for pricing.",
  },
  {
    id: 'schools',
    question: 'Do you offer institutional or group pricing for nursing schools?',
    answer:
      "Yes. Schools, programs, and cohorts get volume pricing and a faculty dashboard that tracks student progress and readiness. We work with programs from small ADN cohorts to large BSN classes. Email schools@testavia.com or visit our For Schools page, and we'll build a quote around your headcount and exams.",
  },
  {
    id: 'payment-plan',
    question: 'Is there a payment plan for the longer-duration tiers?',
    answer:
      "For most plans, no — they're flat one-time purchases, not subscriptions, and the prices are low enough that we keep checkout simple (pay once, no auto-renew). For the higher-priced NP and FNP courses, split-pay is available through our checkout partner at no added cost. You'll see the option at checkout if your plan qualifies.",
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
          defaultValue={['refund']}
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
