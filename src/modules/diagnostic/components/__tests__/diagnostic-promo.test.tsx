import { describe, expect, it, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { REAL_PREVIEW } from '../../__fixtures__';
import { fetchDiagnosticPreviews } from '../../lib/api-client';
import { DiagnosticPromo } from '../diagnostic-promo';

vi.mock('@/modules/core/lib/env', () => ({ APP_URL: 'https://study.example.test' }));
vi.mock('../../lib/api-client', () => ({ fetchDiagnosticPreviews: vi.fn() }));

const loading = vi.mocked(fetchDiagnosticPreviews);

describe('the diagnostic introduction', () => {
  it('invites the visitor to try the preview, naming how many questions it has', async () => {
    loading.mockResolvedValue([REAL_PREVIEW]);
    const markup = renderToStaticMarkup(await DiagnosticPromo({}));

    expect(markup).toContain('href="/free-diagnostic"');
    expect(markup).toContain(`Try ${REAL_PREVIEW.questions.length} questions`);
  });

  it('says nothing while no program offers a preview', async () => {
    loading.mockResolvedValue([]);

    await expect(DiagnosticPromo({})).resolves.toBeNull();
  });

  it('speaks only for the program of the page it is on', async () => {
    loading.mockResolvedValue([REAL_PREVIEW]);

    await expect(DiagnosticPromo({ programSlug: 'hesi-a2' })).resolves.toBeNull();
    await expect(DiagnosticPromo({ programSlug: REAL_PREVIEW.program.slug })).resolves.not.toBeNull();
  });
});
