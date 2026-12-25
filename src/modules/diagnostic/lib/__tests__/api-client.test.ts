import { afterEach, describe, expect, it, vi } from 'vitest';
import { REAL_DIAGNOSTICS, REAL_PREVIEW } from '../../__fixtures__';
import list from '../../__fixtures__/diagnostics.json';
import preview from '../../__fixtures__/preview.json';
import { loadDiagnosticPreviews } from '../api-client';

vi.mock('next/cache', () => ({ cacheLife: vi.fn(), cacheTag: vi.fn() }));
vi.mock('@/modules/core/lib/env', () => ({ ENV: { PREPFIO_API_URL: 'http://app.test/' } }));

function answering(bodies: Record<string, unknown>) {
  const fetchMock = vi.fn(async (url: string) => {
    const body = bodies[url];

    return new Response(JSON.stringify(body ?? {}), { status: body ? 200 : 404 });
  });
  vi.stubGlobal('fetch', fetchMock);

  return fetchMock;
}

describe('loading the diagnostic previews', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('reads the list and then each program preview', async () => {
    const fetchMock = answering({
      'http://app.test/api/v1/diagnostics': list,
      [`http://app.test/api/v1/diagnostics/${REAL_DIAGNOSTICS[0]?.slug}`]: preview,
    });

    await expect(loadDiagnosticPreviews()).resolves.toEqual([REAL_PREVIEW]);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('is unknown, not an error, when the app does not answer', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    answering({});

    await expect(loadDiagnosticPreviews()).resolves.toBeNull();
  });

  it('refuses an answer that carries the correct option', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const leaked = structuredClone(preview);
    for (const question of leaked.data.questions) {
      question.options.forEach((option) => Object.assign(option, { is_correct: true }));
    }
    answering({ 'http://app.test/api/v1/diagnostics': list, [`http://app.test/api/v1/diagnostics/${REAL_DIAGNOSTICS[0]?.slug}`]: leaked });

    await expect(loadDiagnosticPreviews()).resolves.toBeNull();
  });
});
