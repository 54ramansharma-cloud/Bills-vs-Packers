import { NextResponse } from 'next/server';
import { checkRateLimit, getClientIp } from '@/lib/cache';
import { getStadiumWeather } from '@/lib/weather';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const ip = getClientIp(request.headers);
  const limit = checkRateLimit(`weather:${ip}`, 45, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Rate limit exceeded. Please try again shortly.' },
      { status: 429, headers: { 'Retry-After': String(limit.resetInSeconds) } },
    );
  }

  const { searchParams } = new URL(request.url);
  const stadiumParam = searchParams.get('stadium') === 'highmark' ? 'highmark' : 'lambeau';
  const data = await getStadiumWeather(stadiumParam);
  return NextResponse.json(data, {
    headers: { 'Cache-Control': 'no-store' },
  });
}
