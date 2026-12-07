import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { REAL_CATALOG } from '../../__fixtures__';

const mocks = vi.hoisted(() => ({ cacheLife: vi.fn(), cacheTag: vi.fn() }));

vi.mock('next/cache', () => ({
  cacheLife: (profile: unknown) => mocks.cacheLife(profile),
  cacheTag: (tag: string) => mocks.cacheTag(tag),
}));
vi.mock('@/modules/core/lib/env', () => ({ ENV: { PREPFIO_API_URL: 'https://study.example.test/' } }));

const fetchMock = vi.fn();

function answer(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

/** A fresh module each time, because the last answer it remembers is module state. */
async function load(): Promise<typeof import('../api-client')> {
  vi.resetModules();
  return import('../api-client');
}

beforeEach(() => {
  mocks.cacheLife.mockReset();
  mocks.cacheTag.mockReset();
  fetchMock.mockReset();
  vi.stubGlobal('fetch', fetchMock);
  vi.spyOn(console, 'warn').mockImplementation(() => undefined);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('loadCatalog', () => {
  it('returns what the app says, asking the catalog address without a doubled slash', async () => {
    fetchMock.mockResolvedValue(answer({ data: REAL_CATALOG }));
    const { loadCatalog } = await load();

    const catalog = await loadCatalog();

    expect(catalog).toEqual(REAL_CATALOG);
    expect(fetchMock).toHaveBeenCalledWith(
      'https://study.example.test/api/v1/catalog',
      expect.objectContaining({ headers: { Accept: 'application/json' } }),
    );
  });

  it('returns null, and does not throw, when the app answers an error', async () => {
    fetchMock.mockResolvedValue(answer({ message: 'not found' }, 404));
    const { loadCatalog } = await load();

    await expect(loadCatalog()).resolves.toBeNull();
    expect(console.warn).toHaveBeenCalledWith(expect.stringContaining('PrepFio app answered 404'));
  });

  it('returns null when the app cannot be reached', async () => {
    fetchMock.mockRejectedValue(new TypeError('fetch failed'));
    const { loadCatalog } = await load();

    await expect(loadCatalog()).resolves.toBeNull();
  });

  it('returns null when the answer does not match the agreed shape', async () => {
    fetchMock.mockResolvedValue(answer({ data: { programs: 'nope' } }));
    const { loadCatalog } = await load();

    await expect(loadCatalog()).resolves.toBeNull();
  });
});

describe('fetchLiveCatalog', () => {
  it('caches a good answer for the long profile, under the catalog tag', async () => {
    fetchMock.mockResolvedValue(answer({ data: REAL_CATALOG }));
    const { fetchLiveCatalog } = await load();

    const catalog = await fetchLiveCatalog();

    expect(catalog).toEqual(REAL_CATALOG);
    expect(mocks.cacheTag).toHaveBeenCalledWith('catalog');
    expect(mocks.cacheLife).toHaveBeenCalledTimes(1);
    expect(mocks.cacheLife).toHaveBeenCalledWith({ stale: 60, revalidate: 300, expire: 3_600 });
  });

  it('caches a failure briefly, yet long enough to stay prerenderable, so the site heals within about a minute', async () => {
    fetchMock.mockResolvedValue(answer({ message: 'not found' }, 404));
    const { fetchLiveCatalog } = await load();

    const catalog = await fetchLiveCatalog();

    expect(catalog).toBeNull();
    expect(mocks.cacheLife).toHaveBeenCalledTimes(1);
    expect(mocks.cacheLife).toHaveBeenCalledWith({ stale: 30, revalidate: 60, expire: 300 });
  });

  it('never throws, so a build that runs while the app is down still completes', async () => {
    fetchMock.mockRejectedValue(new TypeError('fetch failed'));
    const { fetchLiveCatalog } = await load();

    await expect(fetchLiveCatalog()).resolves.toBeNull();
  });

  it('keeps saying what the app last said while the app is down', async () => {
    fetchMock.mockResolvedValueOnce(answer({ data: REAL_CATALOG }));
    const { fetchLiveCatalog } = await load();
    await fetchLiveCatalog();
    fetchMock.mockResolvedValueOnce(answer({ message: 'down' }, 503));

    const catalog = await fetchLiveCatalog();

    expect(catalog).toEqual(REAL_CATALOG);
  });

  it('is null while the app has never answered', async () => {
    fetchMock.mockResolvedValue(answer({ message: 'down' }, 503));
    const { fetchLiveCatalog } = await load();

    await expect(fetchLiveCatalog()).resolves.toBeNull();
  });
});
