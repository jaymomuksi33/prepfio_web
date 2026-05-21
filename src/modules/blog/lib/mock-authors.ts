import type { Author } from '../types';

/**
 * Mock author roster. Four nurse-educator personas, each with realistic
 * credentials, stats, and a tight bio. Bios support markdown-lite
 * (`**bold**`, `*italic*`, `[link](url)`) and will render through
 * `MarkdownText`.
 *
 * Replaced by a Statamic users / authors collection later; the slug
 * field is the join key.
 */
export const MOCK_AUTHORS: readonly Author[] = [
  {
    slug: 'mara-chen',
    name: 'Dr. Mara Chen',
    credentials: 'RN, MSN, EdD',
    role: 'Lead item writer',
    bio:
      'Mara writes the NCLEX-RN content track at Testavia. Fifteen years on a busy med-surg floor before she moved into curriculum work. *Studied how the CAT algorithm actually feels from the test-taker side, then rebuilt our practice engine around it.*',
    stats: [
      { label: 'Years clinical', value: '15' },
      { label: 'Items written', value: '1,200+' },
      { label: 'Specialty', value: 'NCLEX-RN' },
    ],
    linkedinUrl: 'https://linkedin.com/in/mara-chen-testavia',
  },
  {
    slug: 'javier-ortiz',
    name: 'Javier Ortiz',
    credentials: 'RN, BSN',
    role: 'Pre-nursing curriculum lead',
    bio:
      'Former TEAS and HESI A2 instructor at a community college pipeline program. Javier owns Testavia\'s **pre-nursing** content — the people who *will* take the NCLEX in two years and have to get in first.',
    stats: [
      { label: 'Years teaching', value: '9' },
      { label: 'Students prepped', value: '3,400+' },
      { label: 'Specialty', value: 'TEAS · HESI A2' },
    ],
    linkedinUrl: 'https://linkedin.com/in/javier-ortiz-testavia',
  },
  {
    slug: 'dana-kim',
    name: 'Dana Kim',
    credentials: 'BSN, RN-BC',
    role: 'Editorial lead',
    bio:
      'Dana shapes the voice of everything we publish. Passed HESI A2 with a 96% composite and the NCLEX in 75 questions — *and remembers exactly how miserable the studying was*.',
    stats: [
      { label: 'Years editing', value: '7' },
      { label: 'Posts published', value: '320+' },
      { label: 'Specialty', value: 'Study method' },
    ],
    linkedinUrl: 'https://linkedin.com/in/dana-kim-testavia',
  },
  {
    slug: 'amara-okafor',
    name: 'Dr. Amara Okafor',
    credentials: 'DNP, FNP-BC',
    role: 'Nurse practitioner program director',
    bio:
      'Practicing family nurse practitioner. Amara built the FNP, AGNP, and PMHNP tracks at Testavia and still sees patients three days a week. **The exam writers are practitioners; the questions reflect that.**',
    stats: [
      { label: 'Years practising', value: '11' },
      { label: 'Patients/wk', value: '~60' },
      { label: 'Specialty', value: 'FNP · PMHNP' },
    ],
    linkedinUrl: 'https://linkedin.com/in/amara-okafor-testavia',
  },
];
