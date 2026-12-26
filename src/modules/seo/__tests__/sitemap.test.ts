import { describe, expect, it, vi } from 'vitest';
import sitemap from '@/app/sitemap';
import { REAL_CATALOG } from '@/modules/catalog/__fixtures__';

vi.mock('@/modules/core/lib/env', () => ({ SITE_URL: 'https://prepfio.com', ENV: {} }));
vi.mock('@/modules/blog/lib/api-client', () => ({
  fetchAllPosts: () => Promise.resolve([]),
  fetchAllCategorySlugs: () => Promise.resolve([]),
  fetchAllAuthorSlugs: () => Promise.resolve([]),
}));
vi.mock('@/modules/catalog/lib/service-availability', () => ({
  getServiceAvailability: () => Promise.resolve({ isHiddenServicePath: () => false }),
}));
vi.mock('@/modules/catalog/lib/api-client', () => ({ fetchLiveCatalog: () => Promise.resolve(REAL_CATALOG) }));

describe('the sitemap', () => {
  it('lists the curriculum page of every published subject that has one', async () => {
    const urls = (await sitemap()).map((entry) => entry.url);

    for (const slug of ['science', 'math', 'reading', 'english']) {
      expect(urls).toContain(`https://prepfio.com/pre-nursing/teas-7/${slug}-curriculum`);
    }
    expect(urls.filter((url) => url.includes('/nclex-rn/'))).toEqual([]);
  });
});
