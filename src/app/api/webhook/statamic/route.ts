import crypto from 'node:crypto';
import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse, type NextRequest } from 'next/server';
import { ENV } from '@/modules/core/lib/env';
import {
  computeInvalidations,
  type Collection,
} from '@/modules/revalidation/lib/invalidations';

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
  return (VALID_COLLECTIONS as readonly string[]).includes(value);
}

function timingSafeEqual(a: string, b: string): boolean {
  const aBuf = Buffer.from(a);
  const bBuf = Buffer.from(b);
  if (aBuf.length !== bBuf.length) return false;
  return crypto.timingSafeEqual(aBuf, bBuf);
}

export async function POST(request: NextRequest) {
  const rawBody = await request.text();
  const signature = request.headers.get('x-statamic-signature') ?? '';

  const expected = crypto
    .createHmac('sha256', ENV.STATAMIC_WEBHOOK_SECRET)
    .update(rawBody)
    .digest('hex');

  if (!timingSafeEqual(signature, expected)) {
    return NextResponse.json({ ok: false, error: 'Invalid signature' }, { status: 401 });
  }

  const payload = JSON.parse(rawBody) as {
    collection?: string;
    slug?: string;
  };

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
