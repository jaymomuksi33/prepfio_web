import type { Metadata } from 'next';
import { SampleRoute } from '@/modules/design/components/practice/practice-route';
import { buildMetadata } from '@/modules/seo/lib/metadata';

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: 'Free HESI A2 Practice Questions',
    description: 'Choose a HESI A2 subject and answer free sample questions with immediate feedback and an explanation.',
    path: '/pre-nursing/hesi-a2/practice',
  });
}

export default function HesiPracticePage() {
  return <SampleRoute exam="hesi" />;
}
