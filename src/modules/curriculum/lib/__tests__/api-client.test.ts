import { afterEach, describe, expect, it, vi } from 'vitest';
import response from '../../__fixtures__/science.json';
import { fetchCurriculum } from '../api-client';

vi.mock('next/cache', () => ({ cacheLife: vi.fn(), cacheTag: vi.fn() }));
vi.mock('@/modules/core/lib/env', () => ({ ENV: { PREPFIO_API_URL: 'https://app.example/' } }));

const answer = (body: unknown, status = 200) => vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status }));

describe('reading a subject curriculum from the app', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('asks for the subject and returns what the app says', async () => {
    const fetcher = answer(response);
    vi.stubGlobal('fetch', fetcher);

    expect((await fetchCurriculum('ati-teas-7', 'science'))?.units).toHaveLength(response.data.units.length);
    expect(fetcher.mock.calls[0]?.[0]).toBe('https://app.example/api/v1/programs/ati-teas-7/subjects/science');
  });

  it('is nothing when the subject is not published or the answer is not one', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    for (const fetcher of [answer({}, 404), answer({ data: { units: 'no' } }), vi.fn().mockRejectedValue(new Error('down'))]) {
      vi.stubGlobal('fetch', fetcher);
      expect(await fetchCurriculum('ati-teas-7', 'gone')).toBeNull();
    }
  });
});
