'use client';

import React, { useState } from 'react';
import { CloudRain, Compass, Droplets, MapPin, RefreshCw, Thermometer, Wind } from 'lucide-react';
import type { WeatherResponse } from '@/types/nfl';

export function StadiumWeatherClient({
  initialLambeau,
  initialHighmark,
}: {
  initialLambeau: WeatherResponse;
  initialHighmark: WeatherResponse;
}) {
  const [selected, setSelected] = useState<'lambeau' | 'highmark'>('lambeau');
  const [lambeau, setLambeau] = useState<WeatherResponse>(initialLambeau);
  const [highmark, setHighmark] = useState<WeatherResponse>(initialHighmark);
  const [loading, setLoading] = useState(false);

  async function refreshWeather() {
    setLoading(true);
    try {
      const res = await fetch(`/api/weather?stadium=${selected}`, { cache: 'no-store' });
      if (!res.ok) return;
      const next = (await res.json()) as WeatherResponse;
      if (selected === 'lambeau') setLambeau(next);
      else setHighmark(next);
    } finally {
      setLoading(false);
    }
  }

  const active = selected === 'lambeau' ? lambeau : highmark;
  const stadium = active.stadium;
  const w = active.weather;

  return (
    <section className="border-t border-slate-800/80 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-turf-400">
              <MapPin className="h-4 w-4" />
              Stadium &amp; Live Weather
            </div>
            <h2 className="mt-1 font-display text-2xl font-extrabold uppercase text-white sm:text-3xl">
              Venue Conditions
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex rounded-xl border border-slate-700/80 bg-navy-900 p-1">
              <button
                type="button"
                onClick={() => setSelected('lambeau')}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                  selected === 'lambeau'
                    ? 'bg-turf-900 text-emerald-200 ring-1 ring-turf-500/40'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Lambeau Field
              </button>
              <button
                type="button"
                onClick={() => setSelected('highmark')}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                  selected === 'highmark'
                    ? 'bg-blue-700 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Highmark Stadium
              </button>
            </div>

            <button
              type="button"
              onClick={() => void refreshWeather()}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-navy-900 px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-turf-400 disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="editorial-card rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="rounded-md border border-slate-700 bg-navy-900 px-2.5 py-1 font-semibold uppercase text-slate-200">
                {stadium.team}
              </span>
              <span className="font-mono">{stadium.roofType}</span>
            </div>
            <h3 className="mt-4 font-display text-2xl font-extrabold uppercase text-white sm:text-3xl">
              {stadium.name}
            </h3>
            <p className="mt-1 text-sm text-emerald-300">{stadium.location}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{stadium.description}</p>

            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-800 pt-4 text-xs sm:grid-cols-3">
              <div>
                <dt className="text-slate-400">Capacity</dt>
                <dd className="mt-0.5 font-mono text-sm font-bold text-white">
                  {stadium.capacity.toLocaleString()}
                </dd>
              </div>
              <div>
                <dt className="text-slate-400">Opened</dt>
                <dd className="mt-0.5 font-semibold text-white">{stadium.opened}</dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="text-slate-400">Surface</dt>
                <dd className="mt-0.5 font-semibold text-white">{stadium.surface}</dd>
              </div>
            </dl>
          </div>

          <div className="editorial-card rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="font-display text-xl font-bold uppercase text-white sm:text-2xl">
                  Live Stadium Weather
                </h3>
                <p className="text-xs text-slate-400">
                  {stadium.city} • {w?.provider || 'Open-Meteo'}
                </p>
              </div>
              {active.lastUpdated && (
                <span className="font-mono text-[11px] text-slate-400">
                  {new Date(active.lastUpdated).toLocaleTimeString()}
                </span>
              )}
            </div>

            {!active.available || !w ? (
              <div className="mt-6 rounded-xl border border-slate-700 bg-navy-950/80 p-4 text-sm text-slate-300">
                {active.message || 'Live weather conditions are currently unavailable.'}
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                <div className="editorial-subcard rounded-xl p-4">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Thermometer className="h-4 w-4 text-turf-400" />
                    Temperature
                  </div>
                  <div className="mt-2 font-display text-3xl font-extrabold tabular-nums text-white">
                    {w.temperatureF != null ? `${w.temperatureF}°F` : '—'}
                  </div>
                  <div className="text-xs text-slate-400">
                    {w.temperatureC != null ? `${w.temperatureC}°C` : ''}{' '}
                    {w.feelsLikeF != null ? `• Feels ${w.feelsLikeF}°F` : ''}
                  </div>
                </div>

                <div className="editorial-subcard rounded-xl p-4">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Wind className="h-4 w-4 text-blue-400" />
                    Wind Speed
                  </div>
                  <div className="mt-2 font-display text-3xl font-extrabold tabular-nums text-white">
                    {w.windSpeedMph != null ? `${w.windSpeedMph} mph` : '—'}
                  </div>
                  <div className="text-xs text-slate-400">
                    {w.windDirection || ''}{' '}
                    {w.windGustsMph != null ? `• Gusts ${w.windGustsMph} mph` : ''}
                  </div>
                </div>

                <div className="editorial-subcard col-span-2 rounded-xl p-4 sm:col-span-1">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Compass className="h-4 w-4 text-emerald-300" />
                    Conditions
                  </div>
                  <div className="mt-2 text-lg font-bold capitalize text-white">{w.condition}</div>
                  <div className="mt-1 flex items-center gap-3 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <Droplets className="h-3.5 w-3.5" />
                      {w.humidityPct != null ? `${w.humidityPct}%` : '—'}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <CloudRain className="h-3.5 w-3.5" />
                      {w.precipitationIn != null ? `${w.precipitationIn} in` : '0 in'}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
