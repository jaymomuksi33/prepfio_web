import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { catalogWithPrograms, REAL_CATALOG, REAL_TEAS } from '@/modules/catalog/__fixtures__';
import type { LiveCatalog } from '@/modules/catalog/types';
import empty from '../__fixtures__/proof-empty.json';
import filled from '../__fixtures__/proof.json';
import { HomePageView } from '../components/home/home-page';
import { parseProof } from '../lib/proof';

vi.mock('@/modules/core/lib/env', () => ({ SITE_URL: 'https://prepfio.com', ENV: {} }));

const NONE = parseProof(empty.data);
const PROOF = parseProof(filled.data);

const render = (catalog: LiveCatalog | null = REAL_CATALOG, proof = NONE) =>
  renderToStaticMarkup(<HomePageView catalog={catalog} proof={proof} />);

describe('the proof editors enter', () => {
  it('is empty until something is entered', () => {
    expect(NONE).toEqual({ studentsServed: '', studentRating: '', passRate: '', passGuarantee: '', reviews: [] });
  });

  it('reads what was entered', () => {
    expect(PROOF.studentsServed).toBe('Fixture students');
    expect(PROOF.reviews.map((review) => [review.name, review.exam, review.stars])).toEqual([
      ['Fixture Reviewer', 'teas-7', 4],
      ['Second Reviewer', 'hesi-a2', null],
    ]);
  });

  it('is nothing when the content system does not have it yet', () => {
    expect(parseProof({ globalSet: null })).toEqual(NONE);
    expect(parseProof('unexpected')).toEqual(NONE);
  });
});

describe('the home page', () => {
  const page = render();

  it('has the sections of the design, in order', () => {
    const headings = [
      'A smarter way to prepare for',
      'Your complete nursing journey.',
      'Everything you need to succeed.',
      'Choose a plan that fits your goals.',
      'Frequently asked questions.',
      'Ready to figure it out?',
    ];
    const at = headings.map((heading) => page.indexOf(heading));

    expect(at.every((position) => position > -1)).toBe(true);
    expect([...at].sort((a, b) => a - b)).toEqual(at);
    for (const id of ['courses', 'experience', 'pricing', 'faq']) expect(page).toContain(`id="${id}"`);
    expect(page).not.toContain('\u2014');
  });

  it('markets only the exams the app has published', () => {
    expect(page).toContain('Explore TEAS 7');
    expect(page).not.toContain('Explore HESI A2');
    expect(page).not.toContain('HESI');

    const both = render(catalogWithPrograms('ati-teas-7', 'hesi-a2'));
    expect(both).toContain('Explore TEAS 7');
    expect(both).toContain('Explore HESI A2');
  });

  it('lists the subjects the app teaches', () => {
    for (const subject of REAL_TEAS.subjects) expect(page).toContain(`<li>${subject.name}</li>`);
  });

  it('shows the plans on sale at their real prices, each leading to checkout', () => {
    expect(page).toContain('$39');
    expect(page).toContain('$119');
    expect(page).not.toContain('$39.00');
    expect(page).toContain('Full access for 3 months');
    expect(page.match(/Recommended/g)).toHaveLength(1);
    expect(page).toContain(`href="${REAL_TEAS.plans[0]?.checkout_url}"`);
    expect(page).not.toContain('Illustrative');
    expect(page).not.toContain('Best Value');
  });

  it('has no pricing while nothing is on sale', () => {
    const unsold = render({ ...REAL_CATALOG, programs: [{ ...REAL_TEAS, plans: [] }] });

    expect(unsold).not.toContain('id="pricing"');
  });

  it('claims nothing that has not been entered', () => {
    for (const claim of ['2,000', '4.8', 'Sample', 'Student stories', 'Students Served']) expect(page).not.toContain(claim);
    expect(page).toContain('Join students preparing for their nursing exams with PrepFio.');
  });

  it('shows the figures and reviews once they are entered', () => {
    const proven = render(REAL_CATALOG, PROOF);

    for (const shown of ['Fixture students', 'Students Served', 'Fixture rating', 'Student stories', 'Fixture Reviewer', '★★★★☆']) {
      expect(proven).toContain(shown);
    }
    expect(proven).toContain('Join Fixture students students preparing');
    // A review of an exam the app does not run is not shown.
    expect(proven).not.toContain('Second Reviewer');
    expect(proven.match(/class="stars"/g)).toHaveLength(1);
  });
});
