import type { LiveCatalog } from '@/modules/catalog/types';
import type { PracticeProgram } from '@/modules/practice/types';
import { isReleased } from './released';

export interface FooterColumn {
  readonly title: string;
  readonly links: ReadonlyArray<{ readonly label: string; readonly href: string }>;
}

interface FooterSources {
  readonly catalog: LiveCatalog | null;
  readonly practice: readonly PracticeProgram[];
  readonly contactEmail: string;
}

/** The footer of the design, linking only to what the app has released. */
export function footerColumns({ catalog, practice, contactEmail }: FooterSources): FooterColumn[] {
  const exams = (
    [
      { label: 'ATI TEAS 7', href: '/pre-nursing/teas-7', service: 'teas-7' },
      { label: 'HESI A2', href: '/pre-nursing/hesi-a2', service: 'hesi-a2' },
      { label: 'NCLEX-RN', href: '/nclex-rn', service: 'nclex-rn' },
    ] as const
  )
    .filter((exam) => isReleased(catalog, exam.service))
    .map(({ label, href }) => ({ label, href }));
  const hasPractice = practice.some((program) => program.slug === 'ati-teas-7' && program.subjects.length > 0);
  const hasPlans = catalog?.programs.some((program) => program.plans.length > 0) ?? false;
  const mail = (label: string) => (contactEmail === '' ? [] : [{ label, href: `mailto:${contactEmail}` }]);

  return [
    { title: 'Exam Preparation', links: [...exams, { label: 'All Programs', href: '/#courses' }] },
    {
      title: 'Learning',
      links: [
        { label: 'How It Works', href: '/#experience' },
        { label: 'FIO Method', href: '/fio-method' },
        ...(hasPractice ? [{ label: 'Free practice tests', href: '/pre-nursing/teas-7/free-practice-test' }] : []),
        ...(hasPlans ? [{ label: 'Pricing', href: '/#pricing' }] : []),
      ],
    },
    { title: 'Company', links: [{ label: 'About PrepFio', href: '/about' }, ...mail('Contact'), ...mail('Student Support')] },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Terms of Service', href: '/terms' },
        { label: 'Refund Policy', href: '/refund' },
        { label: 'Accessibility', href: '/accessibility' },
      ],
    },
  ];
}
