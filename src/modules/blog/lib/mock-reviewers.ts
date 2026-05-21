import type { Reviewer } from '../types/reviewers';

/**
 * Mock medical reviewers — board-certified clinicians who fact-check
 * Testavia blog content for accuracy and clinical safety. Distinct from
 * Authors (who write) — these are the second-pair-of-eyes layer that
 * makes a YMHL piece publishable.
 *
 * Replaced by a Statamic reviewers collection later; the slug field is
 * the join key on `BlogPost.reviewers[].reviewerSlug`.
 */
export const MOCK_REVIEWERS: readonly Reviewer[] = [
  {
    slug: 'samuel-okeke-md',
    name: 'Dr. Samuel Okeke',
    credentials: 'MD, FACEP',
    specialty: 'Emergency medicine',
    role: 'Medical reviewer',
    bio:
      'Board-certified emergency physician, 12 years at a Level-1 trauma center. Reviews acute care, priority, and emergency-content posts at Testavia.',
  },
  {
    slug: 'lillian-pham-md',
    name: 'Dr. Lillian Pham',
    credentials: 'MD, MPH',
    specialty: 'Internal medicine · Primary care',
    role: 'Medical reviewer',
    bio:
      'Primary care internist and clinical educator. Reviews pharmacology, chronic disease management, and NP-board-prep content.',
  },
  {
    slug: 'rosa-delgado-dnp',
    name: 'Dr. Rosa Delgado',
    credentials: 'DNP, FNP-BC, FAANP',
    specialty: 'Family medicine · Nurse-practitioner education',
    role: 'NP curriculum reviewer',
    bio:
      'Doctorally-prepared family NP and fellow of the AANP. Reviews FNP, AGNP, and primary-care prep content.',
  },
  {
    slug: 'arjun-mehta-md',
    name: 'Dr. Arjun Mehta',
    credentials: 'MD, FACC',
    specialty: 'Cardiology · Critical care',
    role: 'Medical reviewer',
    bio:
      'Interventional cardiologist and CCU attending. Reviews critical-care, cardiac, and CCRN-prep posts for clinical accuracy.',
  },
];
