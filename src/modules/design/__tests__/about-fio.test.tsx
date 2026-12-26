import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { catalogWithPrograms, REAL_CATALOG } from '@/modules/catalog/__fixtures__';
import type { LiveCatalog } from '@/modules/catalog/types';
import empty from '../__fixtures__/proof-empty.json';
import filled from '../__fixtures__/proof.json';
import { AboutPageView } from '../components/about/about-page';
import { FioPageView } from '../components/fio/fio-page';
import { parseProof } from '../lib/proof';

vi.mock('@/modules/core/lib/env', () => ({ SITE_URL: 'https://prepfio.com', ENV: {} }));

const NONE = parseProof(empty.data);
const ALL = catalogWithPrograms('ati-teas-7', 'hesi-a2', 'nclex-rn');

const inOrder = (page: string, headings: readonly string[]) => {
  const at = headings.map((heading) => page.indexOf(heading));

  return at.every((position) => position > -1) && [...at].sort((a, b) => a - b).join() === at.join();
};

const about = (catalog: LiveCatalog = REAL_CATALOG, proof = NONE) =>
  renderToStaticMarkup(<AboutPageView catalog={catalog} proof={proof} />);
const fio = (catalog: LiveCatalog = REAL_CATALOG) => renderToStaticMarkup(<FioPageView catalog={catalog} />);

describe('the About page', () => {
  const page = about();

  it('has the sections of the design, in order', () => {
    expect(
      inOrder(page, ['Helping future nurses', 'Why we built', 'Our mission.', 'Our vision.', 'What we', 'Thoughtfully built.', 'With you on your', 'Ready to figure it out']),
    ).toBe(true);
    expect(page).toContain('class="pfd-exam pfd-about"');
    expect(page).not.toContain('\u2014');
  });

  it('offers only the exams the app has published, and no licensure claim without one', () => {
    expect(page).toContain('Explore TEAS 7');
    for (const unreleased of ['HESI A2', 'NCLEX', 'licensure exam', 'From admission to licensure']) expect(page).not.toContain(unreleased);

    const all = about(ALL);
    for (const released of ['Explore HESI A2', 'Explore NCLEX-RN', 'your licensure exam', 'From admission to licensure']) expect(all).toContain(released);
  });

  it('claims a number of students only once one is entered', () => {
    expect(page).not.toContain('Students served');
    expect(about(REAL_CATALOG, parseProof(filled.data))).toContain('Fixture students');
  });
});

describe('the FIO Method page', () => {
  const page = fio();

  it('has the sections of the design, in order', () => {
    expect(
      inOrder(page, ['Don’t just memorize.', 'Three steps. One clear approach.', 'in action.', 'Not every question', 'Built into the way you learn.', 'Put FIO into practice.', 'What does FIO stand for?', 'Ready to figure it out']),
    ).toBe(true);
    expect(page).toContain('class="pfd-exam pfd-fio"');
    expect(page).toContain('"@type":"FAQPage"');
    expect(page).not.toContain('\u2014');
  });

  it('shows examples and links only for published exams', () => {
    expect(page).toContain('Reading · Inference');
    expect(page).not.toContain('HESI');
    expect(page).not.toContain('NCLEX');
    expect(page).toContain('TEAS 7.');

    const all = fio(ALL);
    for (const shown of ['>HESI A2</button>', '>NCLEX-RN</button>', 'href="/nclex-rn"', 'TEAS 7, HESI A2 and NCLEX-RN']) expect(all).toContain(shown);
  });
});
