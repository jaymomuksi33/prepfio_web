import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { catalogWithPrograms, REAL_CATALOG } from '@/modules/catalog/__fixtures__';
import { REAL_PRACTICE } from '@/modules/practice/__fixtures__';
import empty from '../__fixtures__/proof-empty.json';
import { ExamRoute } from '../components/exam/exam-route';
import { parseProof } from '../lib/proof';

const catalog = vi.fn();

vi.mock('@/modules/core/lib/env', () => ({ SITE_URL: 'https://prepfio.com', ENV: {} }));
vi.mock('@/modules/catalog/lib/api-client', () => ({ fetchLiveCatalog: () => catalog() }));
vi.mock('@/modules/practice/lib/api-client', () => ({ fetchPracticeList: () => Promise.resolve(REAL_PRACTICE) }));
vi.mock('@/modules/design/lib/proof-client', () => ({ fetchMarketingProof: () => Promise.resolve(parseProof(empty.data)) }));
vi.mock('@/modules/diagnostic/components/diagnostic-promo', () => ({
  DiagnosticPromo: ({ programSlug }: { programSlug: string }) => <aside data-diagnostic={programSlug} />,
}));
vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('NOT_FOUND');
  },
}));

const render = async (exam: 'teas' | 'hesi' | 'nclex') => renderToStaticMarkup(await ExamRoute({ exam }));

describe('an exam page address', () => {
  it('is not found while the app has not published the program', async () => {
    catalog.mockResolvedValue(REAL_CATALOG);

    await expect(render('nclex')).rejects.toThrow('NOT_FOUND');
    await expect(render('hesi')).rejects.toThrow('NOT_FOUND');
  });

  it('shows the program the app published, with its free practice and diagnostic', async () => {
    catalog.mockResolvedValue(REAL_CATALOG);
    const page = await render('teas');

    expect(page).toContain('ATI TEAS 7 prep.');
    expect(page).toContain('free-practice-test');
    expect(page).toContain('data-diagnostic="ati-teas-7"');
    // The promo keeps the site's own styles: it sits between the design's sections, not inside them.
    expect(page).toContain('</div><aside data-diagnostic="ati-teas-7"></aside><div class="pfd-teas">');
    expect(page).toContain('"@type":"Course"');
    expect(page).toContain('"@type":"BreadcrumbList"');
    expect(page).toContain('"@type":"FAQPage"');
  });

  it('appears as soon as the app publishes another program', async () => {
    catalog.mockResolvedValue(catalogWithPrograms('ati-teas-7', 'hesi-a2', 'nclex-rn'));

    expect(await render('nclex')).toContain('NCLEX-RN prep.');
    expect(await render('hesi')).not.toContain('data-diagnostic');
  });
});
