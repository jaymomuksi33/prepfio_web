import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';

const signupSchema = z.object({
  exam: z.string().min(1),
  date: z.string().min(1),
  email: z.email(),
});

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = signupSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'Invalid input', issues: parsed.error.issues },
      { status: 400 },
    );
  }

  // TODO: forward to email provider (Resend, Postmark, etc.) once chosen.
  // For now, log on the server so the local dev flow is debuggable.
  console.info('[signup]', parsed.data);

  return NextResponse.json({ ok: true });
}
