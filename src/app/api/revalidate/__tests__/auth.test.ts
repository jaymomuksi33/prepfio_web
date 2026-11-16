/**
 * Authentication on the on-demand revalidation endpoint.
 *
 * This route can flush any cache tag and any path on the site, so its shared
 * secret is the only thing between a stranger and unlimited origin load. The
 * sibling webhook route in this same repo already compares its secret with
 * `crypto.timingSafeEqual`; this one used `!==` and additionally accepted the
 * secret from a URL query string, where it lands in Cloud Run access logs, any
 * CDN log, `Referer` headers on outbound links and browser history (CWE-598).
 *
 * The only real caller is prepfio-cms-app's
 * app/Services/FrontendRevalidator.php:33, which sends the `x-revalidate-secret`
 * header, so the query form was never load-bearing.
 */
import { NextRequest } from 'next/server';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';

const SECRET = 'correct-horse-battery-staple-correct-horse';

beforeAll(() => {
  process.env.STATAMIC_BASE = 'https://cms.example.test';
  process.env.STATAMIC_API_TOKEN = 'token';
  process.env.STATAMIC_GRAPHQL_AUTH_TOKEN = 'a-different-bearer-token';
  process.env.NEXT_PUBLIC_SITE_URL = 'https://example.test';
  process.env.NEXT_PUBLIC_APP_URL = 'https://app.example.test';
  process.env.PREPFIO_API_URL = 'https://study.example.test';
  process.env.REVALIDATE_SECRET = SECRET;
  process.env.STATAMIC_WEBHOOK_SECRET = 'webhook-secret';
});

// The route calls into Next's cache primitives, which require a request store
// that does not exist outside a running server. Recording them also lets the
// tests below assert that an unauthorised call flushed *nothing* — the actual
// damage — rather than merely returning 401.
const revalidateTag = vi.fn();
const revalidatePath = vi.fn();
vi.mock('next/cache', () => ({
  revalidateTag: (...args: unknown[]) => revalidateTag(...args),
  revalidatePath: (...args: unknown[]) => revalidatePath(...args),
}));
vi.mock('@/modules/revalidation/lib/indexnow', () => ({
  pingIndexNow: vi.fn(async () => undefined),
}));

afterEach(() => {
  revalidateTag.mockClear();
  revalidatePath.mockClear();
});

async function post(init: { secretHeader?: string; query?: string }) {
  const { POST } = await import('../route');
  const url = `https://example.test/api/revalidate${init.query ?? ''}`;
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (init.secretHeader !== undefined) headers['x-revalidate-secret'] = init.secretHeader;

  return POST(
    new NextRequest(url, {
      method: 'POST',
      headers,
      body: JSON.stringify({ collection: 'posts', slug: 'a-post' }),
    }),
  );
}

describe('/api/revalidate authentication', () => {
  it('accepts the correct secret in the header', async () => {
    const response = await post({ secretHeader: SECRET });

    expect(response.status).toBe(200);
    // Assert the anti-default: the happy path must actually invalidate
    // something, or every "rejected" assertion below would also pass against a
    // route that silently does nothing at all.
    expect(revalidateTag).toHaveBeenCalled();
  });

  it('rejects a wrong secret without flushing anything', async () => {
    const response = await post({ secretHeader: 'not-the-secret' });

    expect(response.status).toBe(401);
    expect(revalidateTag).not.toHaveBeenCalled();
    expect(revalidatePath).not.toHaveBeenCalled();
  });

  it('rejects a missing secret', async () => {
    const response = await post({});

    expect(response.status).toBe(401);
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  /**
   * A prefix of the real secret must not be treated as a near-miss. This is the
   * assertion a length-only or short-circuiting comparison fails.
   */
  it('rejects a prefix of the real secret', async () => {
    const response = await post({ secretHeader: SECRET.slice(0, -1) });

    expect(response.status).toBe(401);
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  /**
   * The secret must not be accepted from the URL. A caller who can put it in a
   * query string will, and then it is in every log that records request lines.
   */
  it('refuses the secret when it is supplied in the query string', async () => {
    const response = await post({ query: `?secret=${encodeURIComponent(SECRET)}` });

    expect(response.status).toBe(401);
    expect(revalidateTag).not.toHaveBeenCalled();
    expect(revalidatePath).not.toHaveBeenCalled();
  });

  /**
   * The GET handler documents how to call this endpoint. While it advertised
   * `?secret=`, removing query support would have left operators following
   * instructions that no longer work — and copying a secret into a URL is the
   * habit this change exists to break.
   */
  it('does not advertise the query-string form', async () => {
    const { GET } = await import('../route');
    const body: unknown = await GET().json();

    expect(JSON.stringify(body)).not.toContain('?secret=');
  });
});
