import {
  Eye,
  FolderOpen,
  Gauge,
  Grid2X2,
  Maximize2,
  Minimize2,
  Play,
  RotateCcw,
  Trash2,
  Volume2,
  VolumeX,
  Wrench,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { TIME_SCALES } from '../engine/constants';
import { PT } from '../i18n/pt-PT';
import { CAMPAIGN_LEVELS } from '../levels/campaign';
import { useGameStore } from '../store/gameStore';
import { MAX_SAVED_PUZZLES } from '../store/persistence';

interface WebKitDocument extends Document {
  webkitFullscreenElement?: Element | null;
  webkitFullscreenEnabled?: boolean;
  webkitExitFullscreen?: () => Promise<void> | void;
}

interface WebKitElement extends HTMLElement {
  webkitRequestFullscreen?: () => Promise<void> | void;
}

function getFullscreenElement(): Element | null {
  if (typeof document === 'undefined') return null;
  const doc = document as WebKitDocument;
  return doc.fullscreenElement ?? doc.webkitFullscreenElement ?? null;
}

function supportsFullscreen(): boolean {
  if (typeof document === 'undefined') return false;
  const doc = document as WebKitDocument;
  const root = document.documentElement as WebKitElement;
  if (doc.fullscreenEnabled === false || doc.webkitFullscreenEnabled === false) {
    return false;
  }
  return Boolean(root.requestFullscreen || root.webkitRequestFullscreen);
}

export function TopBar() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const canFullscreen = supportsFullscreen();

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(getFullscreenElement()));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('webkitfullscreenchange', onFsChange);
    };
  }, []);

  const toggleFullscreen = async () => {
    try {
      const doc = document as WebKitDocument;
      const root = document.documentElement as WebKitElement;
      if (!getFullscreenElement()) {
        const req = root.requestFullscreen ?? root.webkitRequestFullscreen;
        if (req) {
          await Promise.resolve(req.call(root));
        }
        const orientation = screen.orientation as unknown as {
          lock?: (type: string) => Promise<void>;
        };
        if (orientation?.lock) {
          await orientation.lock('landscape').catch(() => {});
        }
      } else {
        const exit = doc.exitFullscreen ?? doc.webkitExitFullscreen;
        if (exit) {
          await Promise.resolve(exit.call(doc));
        }
      }
    } catch {
      // Ignorar se o browser bloquear ecrã inteiro
    }
  };
  const gameScreen = useGameStore((s) => s.screen);
  const currentLevelIndex = useGameStore((s) => s.currentLevelIndex);
  const mode = useGameStore((s) => s.mode);
  const level = useGameStore((s) => s.level);
  const placedParts = useGameStore((s) => s.placedParts);
  const timeScale = useGameStore((s) => s.timeScale);
  const xrayEnabled = useGameStore((s) => s.xrayEnabled);
  const muted = useGameStore((s) => s.muted);
  const savedPuzzles = useGameStore((s) => s.savedPuzzles);

  const startSimulation = useGameStore((s) => s.startSimulation);
  const resetToEdit = useGameStore((s) => s.resetToEdit);
  const clearPlacedParts = useGameStore((s) => s.clearPlacedParts);
  const setTimeScale = useGameStore((s) => s.setTimeScale);
  const toggleXray = useGameStore((s) => s.toggleXray);
  const toggleMuted = useGameStore((s) => s.toggleMuted);
  const openLevelSelect = useGameStore((s) => s.openLevelSelect);
  const openSandboxSlots = useGameStore((s) => s.openSandboxSlots);

  const isEdit = mode === 'edit';
  const isSandbox = gameScreen === 'sandbox';

  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-2.5 border-b border-stone-300 bg-[#FBF8F1] px-3 shadow-xs">
      <div className="flex min-w-0 items-center gap-2.5">
        <button
          type="button"
          onClick={openLevelSelect}
          aria-label={PT.buttons.levels}
          title={PT.buttons.levels}
          className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white shadow-xs transition hover:bg-amber-600 active:scale-95"
        >
          <Wrench className="h-6 w-6" />
        </button>

        {/* Botão Níveis / Modo */}
        <button
          type="button"
          onClick={openLevelSelect}
          className="flex min-h-[52px] shrink-0 items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 text-xs font-extrabold text-stone-800 shadow-xs transition hover:border-amber-400 active:scale-95"
        >
          <Grid2X2 className="h-4.5 w-4.5 text-amber-600" />
          <span>
            {isSandbox
              ? PT.buttons.sandbox
              : `${PT.campaign.levelLabel} ${currentLevelIndex + 1}/${CAMPAIGN_LEVELS.length}`}
          </span>
        </button>

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="truncate text-base font-extrabold tracking-tight text-stone-800">
              {level.name}
            </h1>
            <span
              className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${
                mode === 'won'
                  ? 'bg-emerald-100 text-emerald-800'
                  : mode === 'running'
                    ? 'bg-sky-100 text-sky-800'
                    : 'bg-amber-100 text-amber-900'
              }`}
            >
              {PT.modes[mode]}
            </span>
            {!isSandbox && level.planet && level.planet !== 'earth' && (
              <span className="shrink-0 rounded-full border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[11px] font-extrabold text-indigo-800">
                {PT.planets[level.planet].name} · {PT.planets[level.planet].gLabel}
              </span>
            )}
          </div>
          <p className="truncate text-xs font-medium text-stone-600">{level.objective}</p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        {isSandbox && (
          <button
            type="button"
            onClick={openSandboxSlots}
            className="flex min-h-[52px] items-center justify-center gap-1.5 rounded-xl border border-indigo-300 bg-indigo-50 px-3 text-xs font-extrabold text-indigo-900 shadow-xs transition hover:bg-indigo-100 active:scale-95"
          >
            <FolderOpen className="h-4.5 w-4.5 text-indigo-600" />
            <span>{PT.buttons.slots}</span>
            <span className="rounded-full bg-indigo-200/80 px-1.5 py-0.5 text-[10px] font-extrabold text-indigo-950">
              {savedPuzzles.length}/{MAX_SAVED_PUZZLES}
            </span>
          </button>
        )}

        {/* Botão Visão Física (Raio-X) */}
        <button
          type="button"
          onClick={toggleXray}
          aria-pressed={xrayEnabled}
          className={`flex min-h-[52px] items-center justify-center gap-1.5 rounded-xl border-2 px-3 text-xs font-extrabold transition active:scale-95 ${
            xrayEnabled
              ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
              : 'border-stone-300 bg-white text-stone-700 hover:border-indigo-300'
          }`}
        >
          <Eye className="h-4.5 w-4.5" />
          <span>{PT.buttons.xray}</span>
        </button>

        {/* Seletor Câmara Lenta */}
        <div
          role="group"
          aria-label={PT.buttons.slowMotion}
          className="flex min-h-[52px] items-center rounded-xl border border-stone-300 bg-white p-1 shadow-xs"
        >
          <Gauge className="mx-1 h-4 w-4 text-stone-500" aria-hidden="true" />
          {TIME_SCALES.map((scale) => {
            const active = timeScale === scale;
            return (
              <button
                key={scale}
                type="button"
                onClick={() => setTimeScale(scale)}
                className={`min-h-[42px] min-w-[42px] rounded-lg px-1.5 text-xs font-extrabold transition active:scale-95 ${
                  active
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'text-stone-700 hover:bg-stone-100'
                }`}
              >
                {scale}×
              </button>
            );
          })}
        </div>

        {/* Botão Silenciar */}
        <button
          type="button"
          onClick={toggleMuted}
          aria-label={muted ? PT.buttons.unmute : PT.buttons.mute}
          title={muted ? PT.buttons.unmute : PT.buttons.mute}
          className={`flex h-[52px] w-[52px] items-center justify-center rounded-xl border transition active:scale-95 ${
            muted
              ? 'border-rose-300 bg-rose-50 text-rose-700'
              : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-50'
          }`}
        >
          {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
        </button>

        {/* Botão Ecrã Inteiro */}
        {canFullscreen && (
          <button
            type="button"
            onClick={() => void toggleFullscreen()}
            aria-label={isFullscreen ? PT.buttons.exitFullscreen : PT.buttons.fullscreen}
            title={isFullscreen ? PT.buttons.exitFullscreen : PT.buttons.fullscreen}
            className="flex h-[52px] w-[52px] items-center justify-center rounded-xl border border-stone-300 bg-white text-stone-700 transition hover:bg-stone-50 active:scale-95"
          >
            {isFullscreen ? <Minimize2 className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}
          </button>
        )}

        {isEdit ? (
          <>
            <button
              type="button"
              onClick={clearPlacedParts}
              disabled={placedParts.length === 0}
              aria-label={PT.buttons.clear}
              title={PT.buttons.clear}
              className="flex h-[52px] min-w-[52px] items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 text-xs font-bold text-stone-700 shadow-xs transition active:scale-95 disabled:opacity-40"
            >
              <Trash2 className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={startSimulation}
              className="flex min-h-[52px] min-w-[108px] items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 text-sm font-extrabold text-white shadow-sm transition hover:bg-emerald-700 active:scale-95"
            >
              <Play className="h-5 w-5 fill-current" />
              <span>{PT.buttons.test}</span>
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={resetToEdit}
            className="flex min-h-[52px] min-w-[152px] items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-4 text-sm font-extrabold text-white shadow-sm transition hover:bg-amber-600 active:scale-95"
          >
            <RotateCcw className="h-5 w-5" />
            <span>{PT.buttons.resetToEdit}</span>
          </button>
        )}
      </div>
    </header>
  );
}
