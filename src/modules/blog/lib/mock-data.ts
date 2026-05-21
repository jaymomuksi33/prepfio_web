import type { BlogPost, BlogPostCard } from '../types';

export const MOCK_BLOG_POSTS: readonly BlogPost[] = [
  {
    id: 'post-1',
    slug: 'how-to-pass-nclex-in-85-questions',
    title: 'How to pass the NCLEX in 85 questions',
    excerpt:
      'The shortest path through the CAT algorithm — and how to study so the exam stops at the minimum.',
    publishedAt: '2026-04-22',
    readingMinutes: 7,
    category: 'NCLEX strategy',
    coverImage: '/images/students/student-1.jpg',
    content:
      "## The 85-question outcome\n\nThe NCLEX uses computer adaptive testing (CAT). The exam stops as soon as the engine is 95% confident you're above (or below) the passing standard. Here's what that means in practice…\n\n## Why most students don't get the short test\n\nThree mistakes…\n\n## What to actually do\n\nPractice CAT mocks, not random sets. Track your *trajectory* on the dial, not your raw percentage.",
    authorName: 'Dr. Mara Chen, RN, MSN',
    authorBio: 'Practicing nurse-educator and lead item writer at Testavia.',
  },
  {
    id: 'post-2',
    slug: 'teas-7-math-cheatsheet',
    title: 'The TEAS 7 math cheatsheet',
    excerpt:
      'Every formula and shortcut you actually need on test day — distilled to one page.',
    publishedAt: '2026-04-10',
    readingMinutes: 4,
    category: 'TEAS prep',
    coverImage: '/images/students/student-2.jpg',
    content:
      '## Number sense\n\nFractions, percents, ratios — converting between them in your head buys you minutes back…\n\n## Algebra\n\nThe one-equation rule. The two-equation system. That is the entire test.\n\n## Measurement\n\nUnit conversions are the cheapest points on the exam.',
    authorName: 'Javier Ortiz, RN',
    authorBio: 'Former TEAS prep instructor. Curriculum lead for ATI prep at Testavia.',
  },
  {
    id: 'post-3',
    slug: 'hesi-a2-three-week-plan',
    title: "A three-week HESI A2 plan that actually works",
    excerpt:
      'A pragmatic schedule for nursing students who picked up the test date last week.',
    publishedAt: '2026-03-28',
    readingMinutes: 9,
    category: 'HESI prep',
    coverImage: '/images/students/student-3.jpg',
    content:
      '## Week 1 — Diagnose\n\nYou cannot study what you do not know you do not know…\n\n## Week 2 — Push\n\n…\n\n## Week 3 — Polish\n\n…',
    authorName: 'Dana Kim, BSN',
    authorBio: 'Testavia content lead. Passed HESI A2 with a 96% composite.',
  },
];

export const MOCK_BLOG_CARDS: readonly BlogPostCard[] = MOCK_BLOG_POSTS.map(
  ({ id, slug, title, excerpt, publishedAt, readingMinutes, category, coverImage }) => ({
    id,
    slug,
    title,
    excerpt,
    publishedAt,
    readingMinutes,
    category,
    coverImage,
  }),
);
