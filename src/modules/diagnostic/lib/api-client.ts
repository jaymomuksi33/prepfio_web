import { cacheLife, cacheTag } from 'next/cache';
import { ENV } from '@/modules/core/lib/env';
import { DiagnosticListResponseSchema, DiagnosticPreviewResponseSchema, type DiagnosticPreview } from '../types';

/** The same lifetimes as the live catalog: a change in the app shows within five minutes, a failure within one. */
const PREVIEW_CACHE = { stale: 60, revalidate: 300, expire: 3_600 } as const;
const FAILURE_CACHE = { stale: 30, revalidate: 60, expire: 300 } as const;
const REQUEST_TIMEOUT_MS = 5_000;

async function read(path: string): Promise<unknown> {
  const response = await fetch(`${ENV.PREPFIO_API_URL.replace(/\/$/, '')}/api/v1/${path}`, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!response.ok) {
    throw new Error(`PrepFio app answered ${response.status}`);
  }

  return response.json();
}

/**
 * The preview of every program offering one. Never throws (see the catalog client for why): null means the app could
 * not be reached or answered with something unexpected.
 */
export async function loadDiagnosticPreviews(): Promise<DiagnosticPreview[] | null> {
  try {
    const list = DiagnosticListResponseSchema.parse(await read('diagnostics')).data;

    return await Promise.all(
      list.map(async (program) =>
        DiagnosticPreviewResponseSchema.parse(await read(`diagnostics/${encodeURIComponent(program.slug)}`)).data,
      ),
    );
  } catch (error) {
    console.warn(`[diagnostic] PrepFio app unavailable: ${error instanceof Error ? error.message : String(error)}`);

    return null;
  }
}

/** The previews, cached; empty when no program offers one or the app cannot be reached. */
export async function fetchDiagnosticPreviews(): Promise<DiagnosticPreview[]> {
  'use cache';
  cacheTag('catalog');

  const previews = await loadDiagnosticPreviews();
  cacheLife(previews ? PREVIEW_CACHE : FAILURE_CACHE);

  return previews ?? [];
}
