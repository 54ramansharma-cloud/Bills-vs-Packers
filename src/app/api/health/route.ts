import { NextResponse } from 'next/server';
import { isSportradarConfigured } from '@/lib/nfl-api';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json(
    {
      status: 'ok',
      architecture: 'database-free',
      timestamp: new Date().toISOString(),
      sportradarConfigured: isSportradarConfigured(),
      weatherProvider: (process.env.WEATHER_PROVIDER || 'open-meteo').toLowerCase(),
    },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
