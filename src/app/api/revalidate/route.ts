import * as z from 'zod';
import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse, type NextRequest } from 'next/server';
import { ENV } from '@/modules/core/lib/env';
import {
  computeInvalidations,
  type Collection,
} from '@/modules/revalidation/lib/invalidations';
import { pingIndexNow } from '@/modules/revalidation/lib/indexnow';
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

const RevalidateBodySchema = z.object({
  collection: z.string().optional(),
  slug: z.string().optional(),
  tag: z.string().optional(),
  path: z.string().optional(),
});

export async function POST(request: NextRequest) {
  // Header only. The secret used to be accepted from `?secret=` as well, which
  // put it in the request line of every access log this passes through — Cloud
  // Run's, any CDN's — plus browser history and the `Referer` of any link
  // followed from the response. Nothing was relying on it: the sole caller is
  // testavia-cms-app's app/Services/FrontendRevalidator.php:33, which sends the
  // header.
  //
  // Compared in constant time, matching the webhook route next door. `!==`
  // returns as soon as two bytes differ, which leaks how much of the secret the
  // caller guessed right.
  if (!secretMatches(request.headers.get('x-revalidate-secret'), ENV.REVALIDATE_SECRET)) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const parsed = RevalidateBodySchema.safeParse(
    await request.json().catch(() => null),
  );
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Invalid body' }, { status: 400 });
  }
  const body = parsed.data;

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
    usage: 'POST with { collection, slug? } and the x-revalidate-secret header',
  });
}
