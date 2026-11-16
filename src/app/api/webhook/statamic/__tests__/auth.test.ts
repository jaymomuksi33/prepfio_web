/**
 * Signature checking and body handling on the Statamic webhook.
 *
 * This endpoint flushes caches on the CMS's say-so, so the HMAC is what stops a
 * stranger driving origin load at will.
 */
import crypto from 'node:crypto';
import { NextRequest } from 'next/server';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';

const WEBHOOK_SECRET = 'a-webhook-signing-secret-for-tests';

beforeAll(() => {
  process.env.STATAMIC_BASE = 'https://cms.example.test';
  process.env.STATAMIC_API_TOKEN = 'token';
  process.env.STATAMIC_GRAPHQL_AUTH_TOKEN = 'a-different-bearer-token';
  process.env.NEXT_PUBLIC_SITE_URL = 'https://example.test';
  process.env.NEXT_PUBLIC_APP_URL = 'https://app.example.test';
  process.env.PREPFIO_API_URL = 'https://study.example.test';
  process.env.REVALIDATE_SECRET = 'revalidate-secret';
  process.env.STATAMIC_WEBHOOK_SECRET = WEBHOOK_SECRET;
});

const revalidateTag = vi.fn();
const revalidatePath = vi.fn();
vi.mock('next/cache', () => ({
  revalidateTag: (...args: unknown[]) => revalidateTag(...args),
  revalidatePath: (...args: unknown[]) => revalidatePath(...args),
}));

afterEach(() => {
  revalidateTag.mockClear();
  revalidatePath.mockClear();
});

function sign(rawBody: string): string {
  return crypto.createHmac('sha256', WEBHOOK_SECRET).update(rawBody).digest('hex');
}

async function post(rawBody: string, signature: string | null) {
  const { POST } = await import('../route');
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (signature !== null) headers['x-statamic-signature'] = signature;

  return POST(
    new NextRequest('https://example.test/api/webhook/statamic', {
      method: 'POST',
      headers,
      body: rawBody,
    }),
  );
}

describe('statamic webhook', () => {
  it('accepts a correctly signed payload and invalidates', async () => {
    const raw = JSON.stringify({ collection: 'posts', slug: 'a-post' });
    const response = await post(raw, sign(raw));

    expect(response.status).toBe(200);
    // The anti-default: without this, every rejection assertion below would
    // also hold for a handler that never invalidates anything.
    expect(revalidateTag).toHaveBeenCalled();
  });

  it('rejects a payload signed with the wrong secret', async () => {
    const raw = JSON.stringify({ collection: 'posts', slug: 'a-post' });
    const wrong = crypto.createHmac('sha256', 'not-the-secret').update(raw).digest('hex');

    const response = await post(raw, wrong);

    expect(response.status).toBe(401);
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  it('rejects an unsigned payload', async () => {
    const raw = JSON.stringify({ collection: 'posts', slug: 'a-post' });

    expect((await post(raw, null)).status).toBe(401);
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  /**
   * The signature covers the raw body, so altering the body after signing must
   * invalidate it. A handler that signed the re-serialised parsed object rather
   * than the bytes received would pass every test above and fail this one.
   */
  it('rejects a body altered after signing', async () => {
    const raw = JSON.stringify({ collection: 'posts', slug: 'a-post' });
    const signature = sign(raw);
    const tampered = JSON.stringify({ collection: 'posts', slug: 'a-different-post' });

    expect((await post(tampered, signature)).status).toBe(401);
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  /**
   * A validly-signed but unparseable body used to throw out of the handler.
   * Next turns that into a 500, and Statamic retries 5xx — so a body that can
   * never parse would be retried indefinitely while reading, to an operator,
   * as the frontend being down.
   */
  it('answers 400 rather than throwing on a signed but malformed body', async () => {
    const raw = '{"collection": "posts", oops';

    const response = await post(raw, sign(raw));

    expect(response.status).toBe(400);
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  /** An unknown collection is a no-op, not an error — Statamic must not retry it. */
  it('ignores a collection it does not serve', async () => {
    const raw = JSON.stringify({ collection: 'not-a-collection', slug: 'x' });

    const response = await post(raw, sign(raw));

    expect(response.status).toBe(200);
    expect(revalidateTag).not.toHaveBeenCalled();
  });
});
