'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  Check,
  Crown,
  Dices,
  Play,
  RotateCcw,
  Settings2,
  Sparkles,
  Trash2,
  Trophy,
  Undo2,
  User,
} from 'lucide-react';

interface ColorTheme {
  id: string;
  label: string;
  hex: string;
  ring: string;
  softBg: string;
  border: string;
  text: string;
  button: string;
}

const COLOR_THEMES: ColorTheme[] = [
  {
    id: 'crimson',
    label: 'Red',
    hex: '#dc2626',
    ring: 'ring-red-500',
    softBg: 'bg-red-50',
    border: 'border-red-400',
    text: 'text-red-700',
    button: 'bg-red-600 hover:bg-red-700',
  },
  {
    id: 'blue',
    label: 'Blue',
    hex: '#2563eb',
    ring: 'ring-blue-500',
    softBg: 'bg-blue-50',
    border: 'border-blue-400',
    text: 'text-blue-700',
    button: 'bg-blue-600 hover:bg-blue-700',
  },
  {
    id: 'emerald',
    label: 'Green',
    hex: '#16a34a',
    ring: 'ring-green-500',
    softBg: 'bg-green-50',
    border: 'border-green-400',
    text: 'text-green-700',
    button: 'bg-green-600 hover:bg-green-700',
  },
  {
    id: 'amber',
    label: 'Yellow',
    hex: '#d97706',
    ring: 'ring-amber-500',
    softBg: 'bg-amber-50',
    border: 'border-amber-400',
    text: 'text-amber-700',
    button: 'bg-amber-600 hover:bg-amber-700',
  },
  {
    id: 'purple',
    label: 'Purple',
    hex: '#7c3aed',
    ring: 'ring-purple-500',
    softBg: 'bg-purple-50',
    border: 'border-purple-400',
    text: 'text-purple-700',
    button: 'bg-purple-600 hover:bg-purple-700',
  },
  {
    id: 'cyan',
    label: 'Sky',
    hex: '#0891b2',
    ring: 'ring-cyan-500',
    softBg: 'bg-cyan-50',
    border: 'border-cyan-400',
    text: 'text-cyan-700',
    button: 'bg-cyan-600 hover:bg-cyan-700',
  },
  {
    id: 'pink',
    label: 'Pink',
    hex: '#db2777',
    ring: 'ring-pink-500',
    softBg: 'bg-pink-50',
    border: 'border-pink-400',
    text: 'text-pink-700',
    button: 'bg-pink-600 hover:bg-pink-700',
  },
  {
    id: 'orange',
    label: 'Orange',
    hex: '#ea580c',
    ring: 'ring-orange-500',
    softBg: 'bg-orange-50',
    border: 'border-orange-400',
    text: 'text-orange-700',
    button: 'bg-orange-600 hover:bg-orange-700',
  },
];

const WINNING_SCORE = 100;

interface PlayerState {
  name: string;
  photo: string | null;
  colorId: string;
  score: number;
}

interface ScoreHistoryItem {
  side: 1 | 2;
  delta: number;
  dice: [number, number] | null;
}

const PIP_POSITIONS: Record<number, number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

function LudoDie({
  value,
  rolling,
  accentHex,
  label,
}: {
  value: number;
  rolling: boolean;
  accentHex: string;
  label: string;
}) {
  const pips = PIP_POSITIONS[value] || PIP_POSITIONS[1];
  return (
    <div
      aria-label={`${label}: ${value}`}
      className={`relative flex h-20 w-20 items-center justify-center rounded-2xl border-2 bg-white p-3 shadow-lg transition-transform duration-300 sm:h-24 sm:w-24 ${
        rolling ? 'scale-105 rotate-12' : 'scale-100 rotate-0'
      }`}
      style={{
        borderColor: accentHex,
        boxShadow: `0 12px 24px -10px ${accentHex}66, inset 0 -4px 0 #e2e8f0`,
      }}
    >
      <div className="grid h-full w-full grid-cols-3 grid-rows-3 place-items-center gap-1">
        {Array.from({ length: 9 }, (_, idx) => {
          const active = pips.includes(idx);
          return (
            <span
              key={idx}
              className={`h-3 w-3 rounded-full transition-all sm:h-3.5 sm:w-3.5 ${
                active ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
              }`}
              style={{ backgroundColor: active ? accentHex : 'transparent' }}
            />
          );
        })}
      </div>
    </div>
  );
}

function getTheme(colorId: string): ColorTheme {
  return COLOR_THEMES.find((c) => c.id === colorId) || COLOR_THEMES[0];
}

function PlayerSetupCard({
  side,
  player,
  otherColorId,
  onChangeName,
  onChangeColor,
  onUploadPhoto,
  onRemovePhoto,
}: {
  side: 1 | 2;
  player: PlayerState;
  otherColorId: string;
  onChangeName: (name: string) => void;
  onChangeColor: (colorId: string) => void;
  onUploadPhoto: (file: File) => void;
  onRemovePhoto: () => void;
}) {
  const theme = getTheme(player.colorId);
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div
      className={`rounded-2xl border-2 bg-white p-4 shadow-sm transition-colors sm:p-5 ${theme.border}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-white"
          style={{ backgroundColor: theme.hex }}
        >
          Side {side} Player
        </span>
        <span className="text-xs font-semibold text-slate-500">{theme.label}</span>
      </div>

      {/* Photo Upload */}
      <div className="mt-4 flex items-center gap-4">
        <div
          className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 bg-slate-100"
          style={{ borderColor: theme.hex }}
        >
          {player.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={player.photo}
              alt={`${player.name || `Player ${side}`} avatar`}
              className="h-full w-full object-cover"
            />
          ) : (
            <User className="h-7 w-7 text-slate-400" />
          )}
        </div>

        <div className="flex flex-1 flex-wrap items-center gap-2">
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            aria-label={`Upload photo for Player ${side}`}
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onUploadPhoto(file);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 transition-colors hover:bg-slate-100"
          >
            <Camera className="h-3.5 w-3.5" />
            {player.photo ? 'Change Photo' : 'Upload Photo'}
          </button>
          {player.photo && (
            <button
              type="button"
              onClick={onRemovePhoto}
              className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Remove
            </button>
          )}
        </div>
      </div>

      {/* Name Input */}
      <div className="mt-4">
        <label
          htmlFor={`player-${side}-name`}
          className="block text-xs font-bold uppercase tracking-wider text-slate-600"
        >
          Player {side} Name
        </label>
        <input
          id={`player-${side}-name`}
          type="text"
          maxLength={24}
          value={player.name}
          onChange={(e) => onChangeName(e.target.value)}
          placeholder={`Enter Player ${side} Name`}
          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-navy-950 focus:border-navy-700 focus:outline-none"
        />
      </div>

      {/* Multiple Color Choices */}
      <div className="mt-4">
        <span className="block text-xs font-bold uppercase tracking-wider text-slate-600">
          Choose Color
        </span>
        <div className="mt-2 flex flex-wrap gap-2">
          {COLOR_THEMES.map((c) => {
            const isSelected = player.colorId === c.id;
            const takenByOther = otherColorId === c.id;
            return (
              <button
                key={c.id}
                type="button"
                title={takenByOther ? `${c.label} (used by other side)` : c.label}
                aria-label={`Select ${c.label} color for Player ${side}`}
                onClick={() => onChangeColor(c.id)}
                className={`relative flex h-9 w-9 items-center justify-center rounded-full border-2 transition-transform hover:scale-105 ${
                  isSelected ? 'scale-110 border-navy-950 ring-2 ring-offset-2 ' + c.ring : 'border-white shadow'
                } ${takenByOther && !isSelected ? 'opacity-55' : 'opacity-100'}`}
                style={{ backgroundColor: c.hex }}
              >
                {isSelected && <Check className="h-4 w-4 text-white drop-shadow" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function PlayerArenaSide({
  side,
  player,
  displayName,
  theme,
  pendingPoints,
  lastBurst,
  disabled,
  onClick,
}: {
  side: 1 | 2;
  player: PlayerState;
  displayName: string;
  theme: ColorTheme;
  pendingPoints: number | null;
  lastBurst: { side: 1 | 2; amount: number; key: number } | null;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-label={`Increase points for ${displayName}`}
      className={`group relative flex flex-col items-center justify-between rounded-3xl border-4 bg-white p-6 text-center shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-75 ${
        pendingPoints ? 'animate-pulse ring-4 ring-offset-2' : ''
      }`}
      style={{
        borderColor: theme.hex,
        boxShadow: `0 18px 36px -18px ${theme.hex}88`,
      }}
    >
      <div className="flex w-full items-center justify-between text-xs font-extrabold uppercase tracking-wider">
        <span className="rounded-full px-3 py-1 text-white" style={{ backgroundColor: theme.hex }}>
          Side {side}
        </span>
        <span className="text-slate-500">Target: {WINNING_SCORE}</span>
      </div>

      <div className="my-5 flex flex-col items-center">
        <div
          className="relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 bg-slate-100 shadow-md sm:h-32 sm:w-32"
          style={{ borderColor: theme.hex }}
        >
          {player.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={player.photo} alt={displayName} className="h-full w-full object-cover" />
          ) : (
            <User className="h-12 w-12 text-slate-400" />
          )}
        </div>

        <h2 className="mt-4 max-w-full truncate font-display text-2xl font-extrabold uppercase text-navy-950 sm:text-3xl">
          {displayName}
        </h2>

        <div
          className="mt-2 font-display text-6xl font-extrabold tabular-nums leading-none sm:text-7xl"
          style={{ color: theme.hex }}
        >
          {player.score}
        </div>

        {lastBurst?.side === side && (
          <span
            key={lastBurst.key}
            className="mt-2 inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-xs font-extrabold text-white"
            style={{ backgroundColor: theme.hex }}
          >
            <Sparkles className="h-3 w-3" /> +{lastBurst.amount} Added!
          </span>
        )}
      </div>

      <div
        className="w-full rounded-2xl px-4 py-3 text-sm font-extrabold uppercase tracking-wider text-white shadow-sm transition-transform group-hover:scale-[1.02]"
        style={{ backgroundColor: theme.hex }}
      >
        {pendingPoints !== null
          ? `Click Side ${side} to Add +${pendingPoints} Pts`
          : `Click Side ${side} (+1 Pt)`}
      </div>
    </button>
  );
}

export function LudoDiceGameClient() {
  const [stage, setStage] = useState<'loading' | 'ready' | 'playing'>('loading');
  const [loadProgress, setLoadProgress] = useState(0);
  const [showSetup, setShowSetup] = useState(false);

  const [player1, setPlayer1] = useState<PlayerState>({
    name: 'Player 1',
    photo: null,
    colorId: 'crimson',
    score: 0,
  });

  const [player2, setPlayer2] = useState<PlayerState>({
    name: 'Player 2',
    photo: null,
    colorId: 'blue',
    score: 0,
  });

  const [dice, setDice] = useState<[number, number]>([6, 6]);
  const [rolling, setRolling] = useState(false);
  const [pendingPoints, setPendingPoints] = useState<number | null>(null);
  const [lastBurst, setLastBurst] = useState<{ side: 1 | 2; amount: number; key: number } | null>(
    null,
  );
  const [history, setHistory] = useState<ScoreHistoryItem[]>([]);

  const rollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Smooth homepage loading animation before showing the "Playing" button
  useEffect(() => {
    const start = Date.now();
    const duration = 1100;
    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setLoadProgress(pct);
      if (pct >= 100) {
        clearInterval(interval);
        setStage('ready');
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    return () => {
      if (rollTimerRef.current) clearTimeout(rollTimerRef.current);
    };
  }, []);

  const winner: 1 | 2 | null =
    player1.score >= WINNING_SCORE ? 1 : player2.score >= WINNING_SCORE ? 2 : null;

  const theme1 = getTheme(player1.colorId);
  const theme2 = getTheme(player2.colorId);

  const handlePhotoUpload = (side: 1 | 2, file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : null;
      if (!result) return;
      if (side === 1) {
        setPlayer1((prev) => ({ ...prev, photo: result }));
      } else {
        setPlayer2((prev) => ({ ...prev, photo: result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRollDice = () => {
    if (rolling || winner) return;
    setRolling(true);

    if (rollTimerRef.current) clearTimeout(rollTimerRef.current);

    rollTimerRef.current = setTimeout(() => {
      const d1 = Math.floor(Math.random() * 6) + 1;
      const d2 = Math.floor(Math.random() * 6) + 1;
      setDice([d1, d2]);
      setPendingPoints(d1 + d2);
      setRolling(false);
    }, 420);
  };

  const handleSideClick = (side: 1 | 2) => {
    if (rolling || winner) return;
    const pointsToAdd = pendingPoints ?? 1;
    const usedDice = pendingPoints !== null ? dice : null;

    if (side === 1) {
      setPlayer1((prev) => ({ ...prev, score: prev.score + pointsToAdd }));
    } else {
      setPlayer2((prev) => ({ ...prev, score: prev.score + pointsToAdd }));
    }

    setHistory((prev) => [{ side, delta: pointsToAdd, dice: usedDice }, ...prev].slice(0, 12));
    setLastBurst({ side, amount: pointsToAdd, key: Date.now() });
    setPendingPoints(null);
  };

  const handleUndo = () => {
    if (!history.length) return;
    const [latest, ...rest] = history;
    if (latest.side === 1) {
      setPlayer1((prev) => ({ ...prev, score: Math.max(0, prev.score - latest.delta) }));
    } else {
      setPlayer2((prev) => ({ ...prev, score: Math.max(0, prev.score - latest.delta) }));
    }
    setHistory(rest);
  };

  const handleResetScores = () => {
    setPlayer1((prev) => ({ ...prev, score: 0 }));
    setPlayer2((prev) => ({ ...prev, score: 0 }));
    setPendingPoints(null);
    setLastBurst(null);
    setHistory([]);
    setDice([6, 6]);
  };

  const p1Display = player1.name.trim() || 'Player 1';
  const p2Display = player2.name.trim() || 'Player 2';
  const p1Pct = Math.min(100, Math.round((player1.score / WINNING_SCORE) * 100));
  const p2Pct = Math.min(100, Math.round((player2.score / WINNING_SCORE) * 100));

  // Stage 1: Home Page Loading & "Playing" Entry Gate
  if (stage !== 'playing') {
    return (
      <section className="editorial-band py-10 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-skylight-400/30 bg-navy-950/90 p-6 text-center shadow-2xl sm:p-10">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-crimson-600 via-skylight-500 to-navy-700 text-white shadow-lg">
              <Dices className={`h-10 w-10 ${stage === 'loading' ? 'animate-spin' : 'animate-bounce'}`} />
            </div>

            <p className="mt-5 text-xs font-bold uppercase tracking-[0.22em] text-skylight-300">
              2-Player Dual-Side Ludo Dice Arena
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-wide text-white sm:text-5xl">
              Ludo 2-Dice <span className="text-skylight-400">100 Point</span> Battle
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-sky-100/80 sm:text-base">
              Upload both players&apos; photos, set custom names and multiple team colors, roll 2
              Ludo dice in the center, and click either side to score—first player to cross{' '}
              <strong className="text-white">100 points</strong> wins!
            </p>

            {stage === 'loading' ? (
              <div className="mx-auto mt-8 max-w-md">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-skylight-200">
                  <span>Loading Game Board...</span>
                  <span className="tabular-nums">{loadProgress}%</span>
                </div>
                <div className="mt-2 h-3.5 w-full overflow-hidden rounded-full bg-navy-800 p-0.5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-crimson-600 via-skylight-400 to-emerald-400 transition-all duration-100"
                    style={{ width: `${loadProgress}%` }}
                  />
                </div>
              </div>
            ) : (
              <div className="mt-8 space-y-6">
                {/* Quick Setup Preview right on Ready screen before clicking Playing */}
                <div className="grid gap-4 text-left md:grid-cols-2">
                  <PlayerSetupCard
                    side={1}
                    player={player1}
                    otherColorId={player2.colorId}
                    onChangeName={(name) => setPlayer1((p) => ({ ...p, name }))}
                    onChangeColor={(colorId) => setPlayer1((p) => ({ ...p, colorId }))}
                    onUploadPhoto={(file) => handlePhotoUpload(1, file)}
                    onRemovePhoto={() => setPlayer1((p) => ({ ...p, photo: null }))}
                  />
                  <PlayerSetupCard
                    side={2}
                    player={player2}
                    otherColorId={player1.colorId}
                    onChangeName={(name) => setPlayer2((p) => ({ ...p, name }))}
                    onChangeColor={(colorId) => setPlayer2((p) => ({ ...p, colorId }))}
                    onUploadPhoto={(file) => handlePhotoUpload(2, file)}
                    onRemovePhoto={() => setPlayer2((p) => ({ ...p, photo: null }))}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setShowSetup(false);
                    setStage('playing');
                  }}
                  className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-crimson-600 to-red-500 px-10 py-3.5 font-display text-xl font-extrabold uppercase tracking-wider text-white shadow-xl transition-transform hover:scale-[1.03] active:scale-[0.99]"
                >
                  <Play className="h-6 w-6 fill-current" />
                  Playing
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  const winnerPlayer = winner === 1 ? player1 : winner === 2 ? player2 : null;
  const winnerTheme = winner === 1 ? theme1 : winner === 2 ? theme2 : null;
  const winnerName = winner === 1 ? p1Display : winner === 2 ? p2Display : '';

  return (
    <section className="py-6 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Scoreboard Bar for Both Sides */}
        <div className="editorial-card rounded-3xl p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-100 pb-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-crimson-600">
                <Trophy className="h-4 w-4" /> Live Scoreboard &bull; Target: {WINNING_SCORE}+ Pts
              </span>
              <h1 className="font-display text-2xl font-extrabold uppercase text-navy-950 sm:text-3xl">
                2-Player Ludo Dice Battle
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowSetup((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-navy-900 hover:bg-sky-100"
              >
                <Settings2 className="h-4 w-4" />
                {showSetup ? 'Hide Setup' : 'Edit Players / Photos'}
              </button>
              <button
                type="button"
                onClick={handleUndo}
                disabled={!history.length}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Undo2 className="h-4 w-4" />
                Undo
              </button>
              <button
                type="button"
                onClick={handleResetScores}
                className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-crimson-600"
              >
                <RotateCcw className="h-4 w-4" />
                Reset
              </button>
            </div>
          </div>

          {/* Scoreboard Dual Progress Row */}
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {[
              { side: 1 as const, p: player1, display: p1Display, pct: p1Pct, theme: theme1 },
              { side: 2 as const, p: player2, display: p2Display, pct: p2Pct, theme: theme2 },
            ].map((item) => (
              <div
                key={item.side}
                className="rounded-2xl border p-3.5"
                style={{ borderColor: `${item.theme.hex}55`, backgroundColor: `${item.theme.hex}0D` }}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 bg-white"
                      style={{ borderColor: item.theme.hex }}
                    >
                      {item.p.photo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={item.p.photo}
                          alt={item.display}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <User className="h-5 w-5 text-slate-400" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="truncate font-display text-lg font-extrabold uppercase text-navy-950">
                        {item.display}
                      </div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Side {item.side} &bull; {item.theme.label}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div
                      className="font-display text-3xl font-extrabold tabular-nums leading-none"
                      style={{ color: item.theme.hex }}
                    >
                      {item.p.score}
                    </div>
                    <div className="text-[11px] font-semibold text-slate-500">
                      / {WINNING_SCORE} pts
                    </div>
                  </div>
                </div>
                <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-white">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${item.pct}%`, backgroundColor: item.theme.hex }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Optional In-Game Player Setup Drawer */}
        {showSetup && (
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <PlayerSetupCard
              side={1}
              player={player1}
              otherColorId={player2.colorId}
              onChangeName={(name) => setPlayer1((p) => ({ ...p, name }))}
              onChangeColor={(colorId) => setPlayer1((p) => ({ ...p, colorId }))}
              onUploadPhoto={(file) => handlePhotoUpload(1, file)}
              onRemovePhoto={() => setPlayer1((p) => ({ ...p, photo: null }))}
            />
            <PlayerSetupCard
              side={2}
              player={player2}
              otherColorId={player1.colorId}
              onChangeName={(name) => setPlayer2((p) => ({ ...p, name }))}
              onChangeColor={(colorId) => setPlayer2((p) => ({ ...p, colorId }))}
              onUploadPhoto={(file) => handlePhotoUpload(2, file)}
              onRemovePhoto={() => setPlayer2((p) => ({ ...p, photo: null }))}
            />
          </div>
        )}

        {/* Winner Banner when either side crosses 100 points */}
        {winner && winnerPlayer && winnerTheme && (
          <div
            className="mt-6 rounded-3xl border-4 bg-white p-6 text-center shadow-2xl sm:p-8"
            style={{ borderColor: winnerTheme.hex }}
          >
            <div className="mx-auto flex max-w-lg flex-col items-center">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-1 text-xs font-extrabold uppercase tracking-widest text-white"
                style={{ backgroundColor: winnerTheme.hex }}
              >
                <Crown className="h-4 w-4" /> Winner Crossed {WINNING_SCORE} Points!
              </span>

              <div
                className="mt-4 flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-4 bg-slate-100 shadow-lg"
                style={{ borderColor: winnerTheme.hex }}
              >
                {winnerPlayer.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={winnerPlayer.photo}
                    alt={winnerName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Trophy className="h-10 w-10" style={{ color: winnerTheme.hex }} />
                )}
              </div>

              <h2 className="mt-4 font-display text-3xl font-extrabold uppercase text-navy-950 sm:text-4xl">
                {winnerName} Wins!
              </h2>
              <p className="mt-1 text-sm font-semibold text-slate-600">
                Final Score: <span className="font-bold text-navy-950">{p1Display}</span>{' '}
                {player1.score} &mdash; {player2.score}{' '}
                <span className="font-bold text-navy-950">{p2Display}</span>
              </p>

              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={handleResetScores}
                  className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-md transition-transform hover:scale-[1.02]"
                  style={{ backgroundColor: winnerTheme.hex }}
                >
                  <RotateCcw className="h-4 w-4" />
                  Play Again
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleResetScores();
                    setShowSetup(true);
                  }}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold uppercase tracking-wider text-navy-950 hover:bg-slate-50"
                >
                  <Settings2 className="h-4 w-4" />
                  Edit Names / Photos
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Main 3-Part Game Board: Side 1 | Center 2 Ludo Dice | Side 2 */}
        <div className="mt-6 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[1fr_280px_1fr]">
          <PlayerArenaSide
            side={1}
            player={player1}
            displayName={p1Display}
            theme={theme1}
            pendingPoints={pendingPoints}
            lastBurst={lastBurst}
            disabled={Boolean(winner) || rolling}
            onClick={() => handleSideClick(1)}
          />

          {/* CENTER PANEL: 2 LUDO DICE */}
          <div className="editorial-band flex flex-col items-center justify-center rounded-3xl border-2 border-skylight-400/40 p-6 text-center shadow-xl">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-skylight-300">
              Center Ludo Dice
            </span>

            <div className="mt-4 flex items-center justify-center gap-4">
              <LudoDie value={dice[0]} rolling={rolling} accentHex={theme1.hex} label="Dice 1" />
              <LudoDie value={dice[1]} rolling={rolling} accentHex={theme2.hex} label="Dice 2" />
            </div>

            <div className="mt-4 rounded-xl border border-white/15 bg-navy-900/90 px-4 py-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-sky-200">
                2-Dice Total
              </div>
              <div className="font-display text-3xl font-extrabold tabular-nums text-white">
                {dice[0]} + {dice[1]} = <span className="text-skylight-400">{dice[0] + dice[1]}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRollDice}
              disabled={rolling || Boolean(winner)}
              className="mt-5 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-crimson-600 to-red-500 px-5 py-3 font-display text-lg font-extrabold uppercase tracking-wider text-white shadow-lg transition-transform hover:scale-[1.03] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Dices className={`h-5 w-5 ${rolling ? 'animate-spin' : ''}`} />
              {rolling ? 'Rolling...' : 'Roll 2 Dice'}
            </button>

            <p className="mt-3 text-xs leading-relaxed text-sky-100/85">
              {pendingPoints !== null ? (
                <strong className="text-amber-300">
                  Now click {p1Display} or {p2Display} side to add +{pendingPoints} points!
                </strong>
              ) : (
                'Roll the 2 dice, then click the side you want to give points to (or click any side directly for +1 pt).'
              )}
            </p>
          </div>

          <PlayerArenaSide
            side={2}
            player={player2}
            displayName={p2Display}
            theme={theme2}
            pendingPoints={pendingPoints}
            lastBurst={lastBurst}
            disabled={Boolean(winner) || rolling}
            onClick={() => handleSideClick(2)}
          />
        </div>

        {/* Recent Score Log */}
        {history.length > 0 && (
          <div className="editorial-card mt-6 rounded-2xl p-4 sm:p-5">
            <h3 className="font-display text-lg font-bold uppercase text-navy-950">
              Recent Score History
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {history.map((item, idx) => {
                const name = item.side === 1 ? p1Display : p2Display;
                const theme = item.side === 1 ? theme1 : theme2;
                return (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold"
                    style={{
                      borderColor: `${theme.hex}55`,
                      color: theme.hex,
                      backgroundColor: `${theme.hex}10`,
                    }}
                  >
                    {name}: +{item.delta}
                    {item.dice ? ` (${item.dice[0]}+${item.dice[1]})` : ''}
                  </span>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
