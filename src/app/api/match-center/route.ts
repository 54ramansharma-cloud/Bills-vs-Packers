import { NextResponse } from 'next/server';
import { checkRateLimit, getClientIp } from '@/lib/cache';
import { getMatchupCenterData } from '@/lib/nfl-api';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const ip = getClientIp(request.headers);
  const limit = checkRateLimit(`match-center:${ip}`, 60, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Rate limit exceeded. Please wait before refreshing again.' },
      { status: 429, headers: { 'Retry-After': String(limit.resetInSeconds) } },
    );
  }

  const data = await getMatchupCenterData();
  return NextResponse.json(data, {
    headers: { 'Cache-Control': 'no-store' },
  });
}
