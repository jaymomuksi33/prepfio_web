import { FaqBlock } from '@/modules/core/components/faq-block';
import type { CourseFaqItem } from '@/modules/courses/types';

interface CourseFaqProps {
  items: readonly CourseFaqItem[];
  headline?: string;
  subline?: string;
}

export function CourseFaq({
  items,
  headline = "Everything you'd ask before paying.",
  subline = "Don't see your question? Email support@testavia.com — we respond within 4 hours.",
}: CourseFaqProps) {
  return <FaqBlock items={items} eyebrow="Frequently asked" headline={headline} subline={subline} />;
}
