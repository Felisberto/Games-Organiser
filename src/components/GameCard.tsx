import { Calendar, Clock, Flag, Gamepad2, User, FlaskConical, Store } from 'lucide-react';
import type { Game } from '../data/games';
import { formatDate, formatPlayTime, isSupreme } from '../lib/gameUtils';
import { GameCover } from './GameCover';
import { StudioCredit } from './StudioCredit';
import { findStudio } from '../data/studios';
import { StatusBadge } from './StatusBadge';
import { Rating } from './Rating';
import { PlatformLinks } from './PlatformLinks';
import { DifficultyBadge } from './DifficultyBadge';
import { HowLongToBeatBox } from './HowLongToBeatBox';
import { PlatformIcon } from '../lib/platformIcons';
import type { PlatformKey } from '../lib/platformIcons';

interface GameCardProps {
  game: Game;
  index: number;
}

// Cor própria para cada console nas etiquetas "Jogado:".
// Consoles fora da lista caem no estilo cinza padrão.
const CONSOLE_STYLES: Record<string, string> = {
  PC: 'border-sky-400/30 bg-sky-400/10 text-sky-200 hover:border-sky-400/60 hover:text-white',
  PS1: 'border-slate-400/30 bg-slate-400/10 text-slate-200 hover:border-slate-400/60 hover:text-white',
  PS2: 'border-blue-400/30 bg-blue-400/10 text-blue-200 hover:border-blue-400/60 hover:text-white',
  PS3: 'border-slate-400/30 bg-slate-400/10 text-slate-200 hover:border-slate-400/60 hover:text-white',
  PS4: 'border-blue-400/30 bg-blue-400/10 text-blue-200 hover:border-blue-400/60 hover:text-white',
  PS5: 'border-blue-400/30 bg-blue-400/10 text-blue-200 hover:border-blue-400/60 hover:text-white',
  Xbox: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200 hover:border-emerald-400/60 hover:text-white',
  'Xbox 360': 'border-lime-400/30 bg-lime-400/10 text-lime-200 hover:border-lime-400/60 hover:text-white',
  'Xbox One': 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200 hover:border-emerald-400/60 hover:text-white',
  'Xbox Series': 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200 hover:border-emerald-400/60 hover:text-white',
  Switch: 'border-red-400/30 bg-red-400/10 text-red-200 hover:border-red-400/60 hover:text-white',
  Wii: 'border-cyan-400/30 bg-cyan-400/10 text-cyan-200 hover:border-cyan-400/60 hover:text-white',
  'Wii U': 'border-cyan-400/30 bg-cyan-400/10 text-cyan-200 hover:border-cyan-400/60 hover:text-white',
  GameCube: 'border-indigo-400/30 bg-indigo-400/10 text-indigo-200 hover:border-indigo-400/60 hover:text-white',
  'Dreamcast': 'border-orange-400/30 bg-orange-400/10 text-orange-200 hover:border-orange-400/60 hover:text-white',
  SNES: 'border-violet-400/30 bg-violet-400/10 text-violet-200 hover:border-violet-400/60 hover:text-white',
  Celular: 'border-teal-400/30 bg-teal-400/10 text-teal-200 hover:border-teal-400/60 hover:text-white',
};

const CONSOLE_FALLBACK = 'border-line bg-ink-700/60 text-gray-300 hover:border-gray-500 hover:text-white';

// Lojas que ganham o logo próprio nas etiquetas "Loja:".
// Outras lojas (Epic Games, GOG…) aparecem com um ícone genérico de loja.
const STORE_ICON_KEYS: Record<string, PlatformKey> = {
  Steam: 'steam',
  Xbox: 'xbox',
  PlayStation: 'playstation',
  Nintendo: 'nintendo',
};

export function GameCard({ game, index }: GameCardProps) {
  // Only "jogando" shows Em Andamento. "adiado"/"estocado"/"visitado" show
  // their natural end state (Pausado / Não começou / Sem data final).
  const isActive = game.status === 'jogando';
  const notStarted = !game.startDate;
  const perpetual = isSupreme(game.rating);

  function renderEndState() {
    if (isActive && !game.endDate) {
      return (
        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/10 px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-emerald-300">
          Em Andamento
        </span>
      );
    }
    if (game.status === 'adiado') {
      return (
        <span className="inline-flex items-center gap-1 rounded-md bg-rose-500/10 px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-rose-300">
          Pausado
        </span>
      );
    }
    if (game.status === 'estocado' && notStarted) {
      return (
        <span className="inline-flex items-center gap-1 rounded-md bg-amber-500/10 px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-amber-300">
          Não começou
        </span>
      );
    }
    if (game.endDate) {
      return <span className="font-semibold text-gray-300">{formatDate(game.endDate)}</span>;
    }
    return <span className="text-gray-600">—</span>;
  }

  return (
    <article
      className={`group animate-floatIn relative flex flex-row overflow-hidden rounded-2xl border backdrop-blur-sm transition-all duration-300 hover:shadow-[0_18px_50px_-12px_rgba(0,0,0,0.8)] ${
        perpetual
          ? 'border-amber-300/50 bg-gradient-to-br from-amber-400/[0.07] via-ink-800/80 to-ink-800/90 shadow-[0_0_45px_-14px_rgba(251,191,36,0.45)] hover:border-amber-300/70'
          : 'border-line bg-ink-800/80 hover:border-gray-600'
      }`}
      style={{ animationDelay: `${Math.min(index, 12) * 45}ms` }}
    >
      {perpetual && (
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-amber-300/70 to-transparent" />
      )}
      {/* hover sheen sweep */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute inset-y-0 -left-1/3 w-1/3 animate-sheen bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      </div>

      {/* ---------- LEFT: box art (SteamGridDB 600x900 = 2:3 portrait) ---------- */}
      <div className="relative w-[112px] shrink-0 overflow-hidden border-r border-line sm:w-[176px]">
        <GameCover src={game.cover} alt={game.title} />
        {game.isBrazilian && (
          <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/85 to-transparent px-2 pb-1.5 pt-4">
            <span className="inline-flex items-center gap-1 rounded-md border border-emerald-400/50 bg-emerald-500/20 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-widest text-emerald-300 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-green-400 to-yellow-400" />
              Brasileiro
            </span>
          </div>
        )}
        {game.isDemo && (
          <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-amber-950/90 to-transparent px-2 py-1.5">
            <span className="text-[9px] font-extrabold uppercase tracking-widest text-amber-300">Demo</span>
          </div>
        )}
      </div>

      {/* ---------- RIGHT: content ---------- */}
      <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
        {/* TOP: title (left) + time played (top-right) */}
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="truncate text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl">
                {game.title}
              </h2>
              {game.isDemo && (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-amber-400/40 bg-amber-400/15 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                  <FlaskConical className="h-3 w-3" strokeWidth={2.5} />
                  Demo
                </span>
              )}
            </div>
            <p className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-gray-400">
              <Calendar className="h-3.5 w-3.5" strokeWidth={2} />
              <span className="text-[10px] font-semibold uppercase tracking-widest text-gray-600">Lançamento</span>
              {formatDate(game.releaseDate)}
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1.5 text-right">
            <div className="flex items-center justify-end gap-1.5 text-gray-300">
              <Clock className="h-4 w-4 text-gray-500" strokeWidth={2} />
              <span className="text-sm font-semibold tabular-nums">
                {formatPlayTime(game.hoursPlayed, game.playMinutes ?? 0, game.playSeconds ?? 0)}
              </span>
            </div>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-600">
              Tempo Jogado
            </p>
            <StatusBadge status={game.status} />
            {game.howLongToBeat && game.howLongToBeat > 0 && (
              <HowLongToBeatBox hours={game.howLongToBeat} />
            )}
          </div>
        </div>

        {/* DIVIDER */}
        <div className="my-4 h-px w-full bg-gradient-to-r from-line via-line/60 to-transparent" />

        {/* MIDDLE: studios */}
        <div className="flex items-center gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-600">
              Desenvolvedora
            </p>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-5 gap-y-2">
              {game.studio.split(', ').map((name) => (
                <StudioCredit key={name} name={name} studio={findStudio(name)} />
              ))}
            </div>
          </div>
          <div className="ml-auto">
            <div className="grid w-56 grid-cols-2 gap-1.5">
              {game.genres.slice(0, 4).map((g) => (
                <span
                  key={g}
                  className="inline-flex min-w-0 items-center justify-center gap-1 rounded-md border border-line bg-ink-700/60 px-2 py-0.5 text-[11px] font-semibold text-gray-400"
                >
                  <Gamepad2 className="h-3 w-3 shrink-0 text-gray-500" strokeWidth={2} />
                  <span className="truncate">{g}</span>
                </span>
              ))}
            </div>
            {game.difficulty && (
              <div className="mt-1.5 flex justify-end">
                <DifficultyBadge difficulty={game.difficulty} />
              </div>
            )}
          </div>
        </div>

        {/* RECOMMENDED BY */}
        {game.recomendadoPor && game.recomendadoPor.trim() !== '' && (
          <div className="mt-3 flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 ${
                game.recomendadoPor.toLowerCase() === 'felis'
                  ? 'border-amber-400/40 bg-amber-400/10'
                  : 'border-sky-400/30 bg-sky-400/10'
              }`}
            >
              <User
                className={`h-3.5 w-3.5 ${game.recomendadoPor.toLowerCase() === 'felis' ? 'text-amber-300' : 'text-sky-300'}`}
                strokeWidth={2.5}
              />
              <span className="text-xs font-semibold text-gray-400">Recomendado por</span>
              <span
                className={`text-sm font-extrabold ${
                  game.recomendadoPor.toLowerCase() === 'felis' ? 'text-amber-200' : 'text-sky-200'
                }`}
              >
                {game.recomendadoPor}
              </span>
            </span>
          </div>
        )}

        {/* PLAYED ON: plataforma (consoles) em cima + jogando (lojas) embaixo */}
        {(game.playedOn.length > 0 || (game.playedOnStores?.length ?? 0) > 0) && (
          <div className="mt-3 flex flex-col gap-1">
            {game.playedOn.length > 0 && (
              <>
                <span className="flex items-center gap-1 text-[11px] font-semibold text-gray-500">
                  <Gamepad2 className="h-3 w-3 text-gray-600" strokeWidth={2.5} /> Plataforma:
                </span>
                {game.playedOn.map((console) => {
                  const colors = CONSOLE_STYLES[console] ?? CONSOLE_FALLBACK;
                  return (
                    <span
                      key={console}
                      className={`inline-flex w-fit items-center rounded-md border px-2 py-0.5 text-[11px] font-bold transition-colors ${colors}`}
                    >
                      {console}
                    </span>
                  );
                })}
              </>
            )}
            {(game.playedOnStores?.length ?? 0) > 0 && (
              <>
                <span className="flex items-center gap-1 text-[11px] font-semibold text-gray-500">
                  <Store className="h-3 w-3 text-gray-600" strokeWidth={2.5} /> Jogando:
                </span>
                {game.playedOnStores!.map((store) => {
                  const key = STORE_ICON_KEYS[store];
                  return (
                    <span
                      key={store}
                      className="inline-flex w-fit items-center gap-1 rounded-md border border-accent/20 bg-accent/5 px-2 py-0.5 text-[11px] font-bold text-gray-300 transition-colors hover:border-accent/40 hover:text-white"
                    >
                      {key ? (
                        <PlatformIcon platform={key} className="h-3 w-3" />
                      ) : (
                        <Store className="h-3 w-3 text-gray-500" strokeWidth={2.5} />
                      )}
                      {store}
                    </span>
                  );
                })}
              </>
            )}
          </div>
        )}

        {/* BOTTOM: sessions (left) + rating & platforms (right) */}
        <div className="mt-auto flex flex-col gap-3 pt-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-gray-600">
              <Flag className="h-3 w-3" strokeWidth={2.5} /> Sessões
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
              <span className="font-semibold text-gray-300">
                {game.startDate ? formatDate(game.startDate) : 'Não começou'}
              </span>
              <span className="text-gray-600">→</span>
              {renderEndState()}
            </div>
          </div>

          <div className="flex flex-col items-start gap-2 sm:items-end">
            <div className="text-left sm:text-right">
              <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-gray-600">
                Minha Nota
              </p>
              <Rating rating={game.rating} />
            </div>
            {game.platforms.length > 0 && (
              <PlatformLinks platforms={game.platforms} variant="row" />
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
