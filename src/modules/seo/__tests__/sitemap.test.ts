import { describe, expect, it, vi } from 'vitest';
import sitemap from '@/app/sitemap';
import { HIDDEN_PAGES } from '@/modules/core/lib/hidden-pages';
import { REAL_CATALOG } from '@/modules/catalog/__fixtures__';
import { REAL_PRACTICE } from '@/modules/practice/__fixtures__';

vi.mock('@/modules/core/lib/env', () => ({ SITE_URL: 'https://prepfio.com', ENV: {} }));
vi.mock('@/modules/blog/lib/api-client', () => ({
  fetchAllPosts: () => Promise.resolve([]),
  fetchAllCategorySlugs: () => Promise.resolve([]),
  fetchAllAuthorSlugs: () => Promise.resolve([]),
}));
vi.mock('@/modules/catalog/lib/service-availability', () => ({
  getServiceAvailability: () => Promise.resolve({ isHiddenServicePath: () => false }),
}));
vi.mock('@/modules/practice/lib/api-client', () => ({ fetchPracticeList: () => Promise.resolve(REAL_PRACTICE) }));
vi.mock('@/modules/catalog/lib/api-client', () => ({ fetchLiveCatalog: () => Promise.resolve(REAL_CATALOG) }));

describe('the sitemap', () => {
  it('lists the curriculum page of every published subject that has one', async () => {
    const urls = (await sitemap()).map((entry) => entry.url);

    for (const slug of ['science', 'math', 'reading', 'english']) {
      expect(urls).toContain(`https://prepfio.com/pre-nursing/teas-7/${slug}-curriculum`);
    }
    expect(urls.filter((url) => url.includes('/nclex-rn/'))).toEqual([]);
  });

  it('lists the practice pages the app has questions for', async () => {
    const urls = (await sitemap()).map((entry) => entry.url);

    expect(urls).toContain('https://prepfio.com/pre-nursing/teas-7/free-practice-test');
    expect(urls).not.toContain('https://prepfio.com/nclex-rn/practice');
  });

  it('lists no hidden page', async () => {
    const paths = (await sitemap()).map((entry) => new URL(entry.url).pathname);

    for (const page of HIDDEN_PAGES) expect(paths).not.toContain(page.path);
    expect(paths.filter((path) => path.startsWith('/nurse-practitioner'))).toEqual([]);
    for (const shown of ['/', '/about', '/fio-method', '/pre-nursing/teas-7', '/blog', '/free-diagnostic', '/privacy']) expect(paths).toContain(shown);
  });
});
