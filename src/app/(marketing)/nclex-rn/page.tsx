import type { Metadata } from 'next';
import { ExamRoute } from '@/modules/design/components/exam/exam-route';
import { EXAM_PAGES } from '@/modules/design/lib/exams';
import { buildMetadata } from '@/modules/seo/lib/metadata';

const PAGE = EXAM_PAGES.nclex;

export function generateMetadata(): Promise<Metadata> {
  return buildMetadata({ title: PAGE.metaTitle, description: PAGE.metaDescription, path: PAGE.path });
}

export default function NclexRnPage() {
  return <ExamRoute exam="nclex" />;
}
