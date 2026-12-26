import type { Metadata } from 'next';
import { SubjectRoute, subjectMetadata, subjectParams } from '@/modules/design/components/curriculum/subject-route';

interface PageProps {
  readonly params: Promise<{ subject: string }>;
}

export function generateStaticParams() {
  return subjectParams('nclex');
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return subjectMetadata('nclex', (await params).subject);
}

export default async function NclexSubjectPage({ params }: PageProps) {
  return <SubjectRoute exam="nclex" subject={(await params).subject} />;
}
