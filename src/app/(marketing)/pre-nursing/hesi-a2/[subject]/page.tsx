import type { Metadata } from 'next';
import { SubjectRoute, subjectMetadata, subjectParams } from '@/modules/design/components/curriculum/subject-route';

interface PageProps {
  readonly params: Promise<{ subject: string }>;
}

export function generateStaticParams() {
  return subjectParams('hesi');
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return subjectMetadata('hesi', (await params).subject);
}

export default async function HesiSubjectPage({ params }: PageProps) {
  return <SubjectRoute exam="hesi" subject={(await params).subject} />;
}
