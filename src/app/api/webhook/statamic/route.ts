import crypto from 'node:crypto';
import * as z from 'zod';
import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse, type NextRequest } from 'next/server';
import { ENV } from '@/modules/core/lib/env';
import {
  computeInvalidations,
  type Collection,
} from '@/modules/revalidation/lib/invalidations';
import { secretMatches } from '@/modules/revalidation/lib/secret';

const VALID_COLLECTIONS: readonly Collection[] = [
  'exams',
  'testimonials',
  'faqs',
  'pricing',
  'features',
  'stats',
  'posts',
  'globals',
  'courses',
  'pages',
  'legal',
  'sections',
];

function isCollection(value: string): value is Collection {
  return VALID_COLLECTIONS.some((candidate) => candidate === value);
}

const WebhookPayloadSchema = z.object({
  collection: z.string().optional(),
  slug: z.string().optional(),
});

export async function POST(request: NextRequest) {
  const rawBody = await request.text();
  const signature = request.headers.get('x-statamic-signature') ?? '';

  const expected = crypto
    .createHmac('sha256', ENV.STATAMIC_WEBHOOK_SECRET)
    .update(rawBody)
    .digest('hex');

  if (!secretMatches(signature, expected)) {
    return NextResponse.json({ ok: false, error: 'Invalid signature' }, { status: 401 });
  }

  // JSON.parse threw straight out of the handler on a malformed body, which
  // Next surfaces as a 500 — an error class that says "this server is broken"
  // when the truth is "that request was". Statamic retries 5xx and not 4xx, so
  // the wrong code also bought an unbounded retry loop on a body that will
  // never parse.
  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON' }, { status: 400 });
  }

  const parsed = WebhookPayloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: true, ignored: true });
  }
  const payload = parsed.data;

  if (!payload.collection || !isCollection(payload.collection)) {
    return NextResponse.json({ ok: true, ignored: true });
  }

  const { tags, paths } = computeInvalidations({
    collection: payload.collection,
    slug: payload.slug,
  });
  tags.forEach((t) => revalidateTag(t, 'default'));
  paths.forEach((p) => revalidatePath(p));

  return NextResponse.json({ ok: true, revalidated: { tags, paths } });
}
