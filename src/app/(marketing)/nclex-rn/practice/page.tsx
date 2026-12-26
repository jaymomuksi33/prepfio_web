import type { Metadata } from 'next';
import { SampleRoute } from '@/modules/design/components/practice/practice-route';
import { buildMetadata } from '@/modules/seo/lib/metadata';

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: 'Free NCLEX-RN Practice Questions',
    description: 'Choose a NCLEX-RN subject and answer free sample questions with immediate feedback and an explanation.',
    path: '/nclex-rn/practice',
  });
}

export default function NclexPracticePage() {
  return <SampleRoute exam="nclex" />;
}
