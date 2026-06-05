import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse, type NextRequest } from 'next/server';
import { ENV } from '@/modules/core/lib/env';
import {
  computeInvalidations,
  type Collection,
} from '@/modules/revalidation/lib/invalidations';
import { pingIndexNow } from '@/modules/revalidation/lib/indexnow';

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

export async function POST(request: NextRequest) {
  const url = new URL(request.url);
  const secret = url.searchParams.get('secret') ?? request.headers.get('x-revalidate-secret');

  if (secret !== ENV.REVALIDATE_SECRET) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as
    | { collection?: string; slug?: string; tag?: string; path?: string }
    | null;

  if (!body) {
    return NextResponse.json({ ok: false, error: 'Invalid body' }, { status: 400 });
  }

  // Accumulate the public paths we flush so we can also notify IndexNow once.
  const changedPaths: string[] = [];

  // Direct tag/path passthrough for ad-hoc invalidations
  if (body.tag) revalidateTag(body.tag, 'default');
  if (body.path) {
    revalidatePath(body.path);
    changedPaths.push(body.path);
  }

  if (body.collection && isCollection(body.collection)) {
    const { tags, paths } = computeInvalidations({
      collection: body.collection,
      slug: body.slug,
    });
    tags.forEach((t) => revalidateTag(t, 'default'));
    paths.forEach((p) => revalidatePath(p));
    changedPaths.push(...paths);
    await pingIndexNow(changedPaths);
    return NextResponse.json({ ok: true, revalidated: { tags, paths } });
  }

  await pingIndexNow(changedPaths);
  return NextResponse.json({ ok: true });
}

export function GET() {
  return NextResponse.json({
    ok: true,
    usage: 'POST with { collection, slug? } and ?secret=<REVALIDATE_SECRET>',
  });
}
