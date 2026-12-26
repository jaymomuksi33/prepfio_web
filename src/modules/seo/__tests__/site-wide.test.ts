import { beforeEach, describe, expect, it, vi } from 'vitest';
import manifest from '@/app/manifest';
import { alt } from '@/app/opengraph-image';
import { GET as feed } from '@/app/feed.json/route';
import { REAL_CATALOG } from '@/modules/catalog/__fixtures__';
import { rootMetadata } from '../lib/root-metadata';
import { SITE_DESCRIPTION, SITE_TITLE } from '../lib/site';

const graphql = vi.fn();

vi.mock('next/cache', () => ({ cacheLife: vi.fn(), cacheTag: vi.fn() }));
vi.mock('@/modules/core/lib/env', () => ({ SITE_URL: 'https://prepfio.com', ENV: {} }));
vi.mock('@/modules/core/lib/cache', () => ({ CACHE_DURATION_CONTENT: 60 }));
vi.mock('@/modules/cms/lib/graphql-client', () => ({ executeGraphQLQuery: () => graphql() }));
vi.mock('@/modules/catalog/lib/api-client', () => ({ fetchLiveCatalog: () => Promise.resolve(REAL_CATALOG) }));
vi.mock('@/modules/blog/lib/api-client', () => ({ fetchAllPosts: () => Promise.resolve([]), fetchAllAuthors: () => Promise.resolve([]) }));

/** Exams and claims the app does not stand behind today. */
const UNPROVEN = /NCLEX|nurses who passed|US-licensed|pass.?guarantee|pass prediction|practicing US nurses/i;

describe('what the site says about itself wherever no page says more', () => {
  beforeEach(() => {
    graphql.mockResolvedValue({ globalSet: null });
  });

  it('markets no unpublished exam and no unproven claim', async () => {
    const described = [SITE_TITLE, SITE_DESCRIPTION, alt, (await manifest()).description, JSON.stringify(await (await feed()).json()), JSON.stringify(await rootMetadata())];

    for (const text of described) expect(text).not.toMatch(UNPROVEN);
    expect((await rootMetadata()).description).toBe(SITE_DESCRIPTION);
  });

  it('publishes the verification codes marketing has entered', async () => {
    graphql.mockResolvedValue({ globalSet: { google_site_verification: 'g-code', bing_site_verification: 'b-code', facebook_domain_verification: 'f-code' } });

    expect((await rootMetadata()).verification).toEqual({ google: 'g-code', other: { 'msvalidate.01': 'b-code', 'facebook-domain-verification': 'f-code' } });
  });

  it('publishes no tag for an empty code, a pasted tag, or a CMS that cannot answer', async () => {
    graphql.mockResolvedValue({ globalSet: { google_site_verification: '', bing_site_verification: '<meta>', facebook_domain_verification: null } });
    expect((await rootMetadata()).verification).toEqual({ google: undefined, other: {} });

    graphql.mockImplementation(async () => {
      throw new Error('Unknown field');
    });
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    expect((await rootMetadata()).verification).toEqual({ google: undefined, other: {} });
  });
});
