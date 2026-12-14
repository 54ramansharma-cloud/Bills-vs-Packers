import { getTempCache, setTempCache } from './cache';
import type { StadiumProfile, WeatherResponse } from '@/types/nfl';

export const STADIUMS: Record<'lambeau' | 'highmark', StadiumProfile> = {
  lambeau: {
    id: 'lambeau',
    name: 'Lambeau Field',
    team: 'Green Bay Packers',
    location: '1265 Lombardi Avenue, Green Bay, WI 54304',
    city: 'Green Bay, WI',
    latitude: 44.5013,
    longitude: -88.0622,
    timezone: 'America/Chicago',
    capacity: 81441,
    opened: 'September 29, 1957',
    surface: 'SISGrass hybrid natural turf (heated field)',
    roofType: 'Open-air',
    elevationFt: 640,
    description:
      'Known worldwide as the Frozen Tundra, Lambeau Field is the historic open-air home of the Green Bay Packers and the longest-tenured stadium in NFL history.',
  },
  highmark: {
    id: 'highmark',
    name: 'Highmark Stadium',
    team: 'Buffalo Bills',
    location: '1 Bills Drive, Orchard Park, NY 14127',
    city: 'Orchard Park, NY',
    latitude: 42.7738,
    longitude: -78.787,
    timezone: 'America/New_York',
    capacity: 71608,
    opened: 'August 17, 1973',
    surface: 'A-Turf Titan 50',
    roofType: 'Open-air',
    elevationFt: 745,
    description:
      'Located in Orchard Park south of Buffalo, Highmark Stadium is famous for swirling Lake Erie winds, winter weather matchups, and passionate Bills Mafia support.',
  },
};

const WMO_DESCRIPTIONS: Record<number, string> = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Rime fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  71: 'Slight snow fall',
  73: 'Moderate snow fall',
  75: 'Heavy snow fall',
  77: 'Snow grains',
  80: 'Slight rain showers',
  81: 'Moderate rain showers',
  82: 'Violent rain showers',
  85: 'Slight snow showers',
  86: 'Heavy snow showers',
  95: 'Thunderstorm',
};

function degreesToCompass(deg: number | null | undefined): string | null {
  if (deg == null || Number.isNaN(deg)) return null;
  const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  return dirs[Math.round((deg % 360) / 22.5) % 16];
}

async function fetchOpenMeteo(stadium: StadiumProfile) {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${stadium.latitude}&longitude=${stadium.longitude}` +
    `&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m,wind_direction_10m,wind_gusts_10m` +
    `&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch&timezone=${encodeURIComponent(stadium.timezone)}`;

  const res = await fetch(url, {
    cache: 'no-store',
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Open-Meteo HTTP ${res.status}`);

  const json = await res.json();
  const c = json.current || {};
  const tempF = c.temperature_2m ?? null;

  return {
    provider: 'Open-Meteo',
    temperatureF: tempF != null ? Math.round(tempF) : null,
    temperatureC: tempF != null ? Math.round(((tempF - 32) * 5) / 9) : null,
    feelsLikeF: c.apparent_temperature != null ? Math.round(c.apparent_temperature) : null,
    humidityPct: c.relative_humidity_2m ?? null,
    precipitationIn: c.precipitation ?? null,
    windSpeedMph: c.wind_speed_10m != null ? Math.round(c.wind_speed_10m) : null,
    windGustsMph: c.wind_gusts_10m != null ? Math.round(c.wind_gusts_10m) : null,
    windDirection: degreesToCompass(c.wind_direction_10m),
    condition: WMO_DESCRIPTIONS[c.weather_code as number] || 'Observed conditions',
    observedAt: c.time || new Date().toISOString(),
  };
}

async function fetchOpenWeatherMap(stadium: StadiumProfile, apiKey: string) {
  const url =
    `https://api.openweathermap.org/data/2.5/weather?lat=${stadium.latitude}&lon=${stadium.longitude}` +
    `&units=imperial&appid=${encodeURIComponent(apiKey)}`;

  const res = await fetch(url, {
    cache: 'no-store',
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`OpenWeatherMap HTTP ${res.status}`);

  const json = await res.json();
  const tempF = json.main?.temp ?? null;
  return {
    provider: 'OpenWeatherMap',
    temperatureF: tempF != null ? Math.round(tempF) : null,
    temperatureC: tempF != null ? Math.round(((tempF - 32) * 5) / 9) : null,
    feelsLikeF: json.main?.feels_like != null ? Math.round(json.main.feels_like) : null,
    humidityPct: json.main?.humidity ?? null,
    precipitationIn: json.rain?.['1h'] ?? json.snow?.['1h'] ?? 0,
    windSpeedMph: json.wind?.speed != null ? Math.round(json.wind.speed) : null,
    windGustsMph: json.wind?.gust != null ? Math.round(json.wind.gust) : null,
    windDirection: degreesToCompass(json.wind?.deg),
    condition: json.weather?.[0]?.description || 'Observed conditions',
    observedAt: new Date().toISOString(),
  };
}

export async function getStadiumWeather(
  stadiumId: 'lambeau' | 'highmark' = 'lambeau',
): Promise<WeatherResponse> {
  const stadium = STADIUMS[stadiumId] || STADIUMS.lambeau;
  const provider = (process.env.WEATHER_PROVIDER || 'open-meteo').toLowerCase();
  const openWeatherKey = (process.env.OPENWEATHER_API_KEY || '').trim();
  const ttlSeconds = Number.parseInt(process.env.WEATHER_CACHE_TTL_SECONDS || '600', 10);

  const cacheKey = `weather:${stadium.id}:${provider}`;
  const cached = getTempCache<NonNullable<WeatherResponse['weather']>>(cacheKey);

  if (cached && !cached.isExpired) {
    return {
      stadium,
      weather: cached.value,
      available: true,
      lastUpdated: new Date(cached.fetchedAt).toISOString(),
    };
  }

  try {
    const weather =
      provider === 'openweathermap' && openWeatherKey
        ? await fetchOpenWeatherMap(stadium, openWeatherKey)
        : await fetchOpenMeteo(stadium);

    const fetchedAt = setTempCache(cacheKey, weather, ttlSeconds);
    return {
      stadium,
      weather,
      available: true,
      lastUpdated: new Date(fetchedAt).toISOString(),
    };
  } catch (err) {
    return {
      stadium,
      weather: cached ? cached.value : null,
      available: Boolean(cached),
      stale: Boolean(cached),
      lastUpdated: cached ? new Date(cached.fetchedAt).toISOString() : null,
      message: `Weather feed temporarily unavailable (${err instanceof Error ? err.message : 'network error'}).`,
    };
  }
}
