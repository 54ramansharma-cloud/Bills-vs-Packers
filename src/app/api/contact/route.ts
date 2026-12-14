import { NextResponse } from 'next/server';
import { checkRateLimit, getClientIp } from '@/lib/cache';

export async function POST(request: Request) {
  const ip = getClientIp(request.headers);
  const limit = checkRateLimit(`contact:${ip}`, 5, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many requests. Please wait a minute before submitting again.' },
      { status: 429, headers: { 'Retry-After': String(limit.resetInSeconds) } },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();
  const subject = String(body.subject || '').trim();
  const message = String(body.message || '').trim();

  if (!name || name.length < 2 || name.length > 100) {
    return NextResponse.json({ error: 'Please provide a valid name (2–100 characters).' }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) {
    return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 });
  }
  if (!subject || subject.length < 3 || subject.length > 150) {
    return NextResponse.json({ error: 'Subject must be between 3 and 150 characters.' }, { status: 400 });
  }
  if (!message || message.length < 10 || message.length > 3000) {
    return NextResponse.json({ error: 'Message must be between 10 and 3000 characters.' }, { status: 400 });
  }

  // Database-free architecture: validate and acknowledge without storing PII in a database.
  return NextResponse.json(
    {
      ok: true,
      message:
        'Message validated. Because this portal operates without persistent user databases, no personal data was stored on our servers.',
    },
    { status: 200 },
  );
}
