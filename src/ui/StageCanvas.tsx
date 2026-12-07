import { ArrowRight, Atom, Globe2, RotateCcw, RotateCw, Trash2, Trophy } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { soundEngine } from '../audio/synth';
import {
  ROTATION_HANDLE_RADIUS,
  ROTATION_SNAP_RAD,
} from '../engine/constants';
import { pointInPart } from '../engine/geometry';
import { PLANET_GRAVITIES, PLANET_ORDER } from '../engine/gravity';
import { PART_CATALOG } from '../engine/parts';
import { Simulation } from '../engine/simulation';
import type { PartType, PlacedPart } from '../engine/types';
import { validatePlacement } from '../engine/validation';
import { PT } from '../i18n/pt-PT';
import { CAMPAIGN_LEVELS } from '../levels/campaign';
import { getRotationHandlePosition } from '../render/drawOverlay';
import { ParticleSystem } from '../render/particles';
import { renderScene } from '../render/renderer';
import {
  computeViewport,
  screenToWorld,
  worldToScreen,
  type StageViewport,
} from '../render/viewport';
import { useGameStore } from '../store/gameStore';

type InteractionState =
  | { kind: 'none' }
  | {
      kind: 'dragging-part';
      partId: string;
      offsetX: number;
      offsetY: number;
      originalPart: PlacedPart;
      previewPart: PlacedPart;
      valid: boolean;
    }
  | {
      kind: 'rotating-part';
      partId: string;
      originalPart: PlacedPart;
      previewPart: PlacedPart;
      valid: boolean;
    };

function snapAngle(rad: number): number {
  const snapped = Math.round(rad / ROTATION_SNAP_RAD) * ROTATION_SNAP_RAD;
  const twoPi = Math.PI * 2;
  let norm = ((snapped % twoPi) + twoPi) % twoPi;
  if (norm > Math.PI) norm -= twoPi;
  return norm;
}

export function StageCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const screen = useGameStore((s) => s.screen);
  const currentLevelIndex = useGameStore((s) => s.currentLevelIndex);
  const planet = useGameStore((s) => s.planet);
  const mode = useGameStore((s) => s.mode);
  const level = useGameStore((s) => s.level);
  const placedParts = useGameStore((s) => s.placedParts);
  const selectedPartId = useGameStore((s) => s.selectedPartId);
  const runNonce = useGameStore((s) => s.runNonce);
  const paletteDrag = useGameStore((s) => s.paletteDrag);
  const toastMessage = useGameStore((s) => s.toastMessage);
  const timeScale = useGameStore((s) => s.timeScale);
  const xrayEnabled = useGameStore((s) => s.xrayEnabled);

  const addPartAt = useGameStore((s) => s.addPartAt);
  const updatePart = useGameStore((s) => s.updatePart);
  const selectPart = useGameStore((s) => s.selectPart);
  const rotateSelectedBy = useGameStore((s) => s.rotateSelectedBy);
  const removeSelectedPart = useGameStore((s) => s.removeSelectedPart);
  const resetToEdit = useGameStore((s) => s.resetToEdit);
  const markWon = useGameStore((s) => s.markWon);
  const showToast = useGameStore((s) => s.showToast);
  const clearToast = useGameStore((s) => s.clearToast);
  const setPlanet = useGameStore((s) => s.setPlanet);
  const goToNextLevel = useGameStore((s) => s.goToNextLevel);
  const openLevelSelect = useGameStore((s) => s.openLevelSelect);

  const simulationRef = useRef<Simulation | null>(null);
  const particlesRef = useRef<ParticleSystem>(new ParticleSystem());
  const viewportRef = useRef<StageViewport>(computeViewport(800, 500));
  const [viewportState, setViewportState] = useState<StageViewport>(() =>
    computeViewport(800, 500),
  );
  const interactionRef = useRef<InteractionState>({ kind: 'none' });
  const [hoveredPartId, setHoveredPartId] = useState<string | null>(null);
  const [, forceRenderTick] = useState(0);

  // Auto-esconder toast após 2.6 s
  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => clearToast(), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage, clearToast]);

  // Criar nova simulação determinística do zero sempre que entra em modo 'running'
  useEffect(() => {
    if (mode === 'running') {
      const latestLevel = useGameStore.getState().level;
      const latestParts = useGameStore.getState().placedParts;
      const sim = new Simulation(latestLevel, latestParts);
      sim.setTimeScale(useGameStore.getState().timeScale);
      simulationRef.current = sim;
      particlesRef.current.clear();
    } else if (mode === 'edit') {
      simulationRef.current = null;
      particlesRef.current.clear();
      soundEngine.setFanActive(false);
    }
  }, [mode, runNonce]);

  // Sincronizar escala de câmara lenta imediatamente
  useEffect(() => {
    if (simulationRef.current) {
      simulationRef.current.setTimeScale(timeScale);
    }
  }, [timeScale]);

  // Sincronizar gravidade planetária na Oficina Livre mesmo durante simulação
  useEffect(() => {
    if (screen === 'sandbox' && simulationRef.current) {
      const g = PLANET_GRAVITIES[planet].gravity;
      simulationRef.current.setGravity(g.x, g.y);
    }
  }, [screen, planet]);

  // Observar dimensões do contentor e atualizar Canvas com devicePixelRatio
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssW = Math.max(1, Math.floor(rect.width));
      const cssH = Math.max(1, Math.floor(rect.height));

      canvas.width = Math.floor(cssW * dpr);
      canvas.height = Math.floor(cssH * dpr);
      canvas.style.width = `${cssW}px`;
      canvas.style.height = `${cssH}px`;

      const vp = computeViewport(cssW, cssH);
      viewportRef.current = vp;
      setViewportState(vp);
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(container);
    window.addEventListener('resize', updateSize);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateSize);
    };
  }, []);

  // Ouvir drops da paleta de ferramentas
  useEffect(() => {
    const onPaletteDrop = (event: Event) => {
      const detail = (
        event as CustomEvent<{ type: PartType; clientX: number; clientY: number }>
      ).detail;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (
        detail.clientX < rect.left ||
        detail.clientX > rect.right ||
        detail.clientY < rect.top ||
        detail.clientY > rect.bottom
      ) {
        return;
      }
      const worldPos = screenToWorld(
        detail.clientX,
        detail.clientY,
        rect,
        viewportRef.current,
      );
      const defaultAngle =
        detail.type === 'ramp_wood' || detail.type === 'ramp_ice' ? ROTATION_SNAP_RAD : 0;
      addPartAt(detail.type, worldPos.x, worldPos.y, defaultAngle);
    };

    window.addEventListener('engenhocas:palette-drop', onPaletteDrop);
    return () => window.removeEventListener('engenhocas:palette-drop', onPaletteDrop);
  }, [addPartAt]);

  // Loop de animação, áudio, partículas e simulação determinística
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const frame = (now: number) => {
      const dt = now - lastTime;
      lastTime = now;

      let alpha = 1;
      const sim = simulationRef.current;
      if (mode === 'running' && sim) {
        alpha = sim.advance(dt);
        const events = sim.consumeEvents();
        if (events.length > 0) {
          soundEngine.handleEvents(events);
          particlesRef.current.emitFromEvents(events);
        }
        soundEngine.setFanActive(sim.world.fans.length > 0);
        if (sim.goalReached) {
          markWon();
        }
      } else {
        soundEngine.setFanActive(false);
      }

      const fans = sim ? sim.world.fans : [];
      const magnets = sim ? sim.world.magnets : [];
      particlesRef.current.update(dt / 1000, mode === 'running', fans, magnets);

      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (canvas && ctx) {
        const dpr = canvas.width / Math.max(1, viewportRef.current.cssWidth);

        let draggingGhost: { part: PlacedPart; valid: boolean } | null = null;
        let renderParts = placedParts;

        const inter = interactionRef.current;
        if (inter.kind === 'dragging-part' || inter.kind === 'rotating-part') {
          renderParts = placedParts.filter((p) => p.id !== inter.partId);
          draggingGhost = { part: inter.previewPart, valid: inter.valid };
        } else if (paletteDrag && mode === 'edit') {
          const rect = canvas.getBoundingClientRect();
          if (
            paletteDrag.clientX >= rect.left &&
            paletteDrag.clientX <= rect.right &&
            paletteDrag.clientY >= rect.top &&
            paletteDrag.clientY <= rect.bottom
          ) {
            const worldPos = screenToWorld(
              paletteDrag.clientX,
              paletteDrag.clientY,
              rect,
              viewportRef.current,
            );
            const ghost: PlacedPart = {
              id: '__palette_ghost__',
              type: paletteDrag.type,
              x: worldPos.x,
              y: worldPos.y,
              angle:
                paletteDrag.type === 'ramp_wood' || paletteDrag.type === 'ramp_ice'
                  ? ROTATION_SNAP_RAD
                  : 0,
            };
            const valid = validatePlacement(ghost, placedParts, level).valid;
            draggingGhost = { part: ghost, valid };
          }
        }

        renderScene(ctx, dpr, viewportRef.current, {
          mode,
          level,
          placedParts: renderParts,
          simulation: sim,
          alpha,
          selectedPartId:
            inter.kind === 'dragging-part' || inter.kind === 'rotating-part'
              ? null
              : selectedPartId,
          hoveredPartId,
          draggingGhost,
          isRotating: inter.kind === 'rotating-part',
          xrayEnabled,
          animTimeSec: now / 1000,
          particles: particlesRef.current,
        });
      }

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);
    return () => window.cancelAnimationFrame(rafId);
  }, [
    mode,
    level,
    placedParts,
    selectedPartId,
    hoveredPartId,
    paletteDrag,
    xrayEnabled,
    markWon,
  ]);

  const toWorld = useCallback((clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return screenToWorld(clientX, clientY, rect, viewportRef.current);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    soundEngine.unlock();
    if (mode !== 'edit') return;
    const worldPos = toWorld(e.clientX, e.clientY);
    if (!worldPos) return;

    if (selectedPartId) {
      const selected = placedParts.find((p) => p.id === selectedPartId);
      if (selected && PART_CATALOG[selected.type].rotatable) {
        const handle = getRotationHandlePosition(selected);
        const dist = Math.hypot(worldPos.x - handle.x, worldPos.y - handle.y);
        if (dist <= ROTATION_HANDLE_RADIUS + 18) {
          e.currentTarget.setPointerCapture(e.pointerId);
          interactionRef.current = {
            kind: 'rotating-part',
            partId: selected.id,
            originalPart: selected,
            previewPart: selected,
            valid: true,
          };
          forceRenderTick((t) => t + 1);
          return;
        }
      }
    }

    for (let i = placedParts.length - 1; i >= 0; i--) {
      const part = placedParts[i];
      if (pointInPart(worldPos.x, worldPos.y, part, 16)) {
        selectPart(part.id);
        e.currentTarget.setPointerCapture(e.pointerId);
        interactionRef.current = {
          kind: 'dragging-part',
          partId: part.id,
          offsetX: worldPos.x - part.x,
          offsetY: worldPos.y - part.y,
          originalPart: part,
          previewPart: part,
          valid: true,
        };
        forceRenderTick((t) => t + 1);
        return;
      }
    }

    selectPart(null);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (mode !== 'edit') return;
    const worldPos = toWorld(e.clientX, e.clientY);
    if (!worldPos) return;

    const inter = interactionRef.current;
    if (inter.kind === 'dragging-part') {
      const nextPart: PlacedPart = {
        ...inter.originalPart,
        x: worldPos.x - inter.offsetX,
        y: worldPos.y - inter.offsetY,
      };
      const valid = validatePlacement(nextPart, placedParts, level).valid;
      inter.previewPart = nextPart;
      inter.valid = valid;
      return;
    }

    if (inter.kind === 'rotating-part') {
      const rawAngle = Math.atan2(
        worldPos.y - inter.originalPart.y,
        worldPos.x - inter.originalPart.x,
      );
      const nextPart: PlacedPart = {
        ...inter.originalPart,
        angle: snapAngle(rawAngle),
      };
      const valid = validatePlacement(nextPart, placedParts, level).valid;
      inter.previewPart = nextPart;
      inter.valid = valid;
      return;
    }

    let found: string | null = null;
    for (let i = placedParts.length - 1; i >= 0; i--) {
      if (pointInPart(worldPos.x, worldPos.y, placedParts[i], 10)) {
        found = placedParts[i].id;
        break;
      }
    }
    if (found !== hoveredPartId) {
      setHoveredPartId(found);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const inter = interactionRef.current;
    if (inter.kind === 'none') return;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    interactionRef.current = { kind: 'none' };
    if (inter.valid) {
      updatePart(inter.previewPart);
    } else {
      showToast(PT.messages.invalidPosition);
    }
    forceRenderTick((t) => t + 1);
  };

  const selectedPart =
    mode === 'edit' && selectedPartId && interactionRef.current.kind === 'none'
      ? placedParts.find((p) => p.id === selectedPartId) ?? null
      : null;

  let toolbarPos: { left: number; top: number } | null = null;
  if (selectedPart) {
    const screenPos = worldToScreen(selectedPart.x, selectedPart.y, viewportState);
    const barW = PART_CATALOG[selectedPart.type].rotatable ? 204 : 68;
    const clampedLeft = Math.max(
      12,
      Math.min(viewportState.cssWidth - barW - 12, screenPos.x - barW / 2),
    );
    const desiredTop = screenPos.y + 150 * viewportState.scale;
    const clampedTop =
      desiredTop + 60 > viewportState.cssHeight
        ? Math.max(12, screenPos.y - 165 * viewportState.scale - 56)
        : desiredTop;
    toolbarPos = { left: clampedLeft, top: clampedTop };
  }

  const hasNextCampaignLevel =
    screen === 'campaign' && currentLevelIndex < CAMPAIGN_LEVELS.length - 1;

  return (
    <div
      ref={containerRef}
      onContextMenu={(e) => e.preventDefault()}
      className="relative flex-1 overflow-hidden bg-[#E5DEC9]"
    >
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={() => setHoveredPartId(null)}
        className="block h-full w-full touch-none"
      />

      {/* Seletor flutuante de Gravidade Planetária na Oficina Livre */}
      {screen === 'sandbox' && (
        <div className="absolute top-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-2xl border border-stone-300/90 bg-white/92 p-1.5 shadow-md backdrop-blur-xs">
          <div className="flex items-center gap-1.5 px-2 text-xs font-extrabold text-stone-600">
            <Globe2 className="h-4 w-4 text-indigo-600" />
            <span className="hidden md:inline">{PT.planets.title}:</span>
          </div>
          {PLANET_ORDER.map((pid) => {
            const active = planet === pid;
            const label = PT.planets[pid];
            return (
              <button
                key={pid}
                type="button"
                onClick={() => setPlanet(pid)}
                className={`min-h-[44px] rounded-xl px-3 text-xs font-extrabold transition active:scale-95 ${
                  active
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-stone-100 text-stone-700 hover:bg-indigo-50'
                }`}
              >
                {label.name} <span className="opacity-80">{label.gLabel}</span>
              </button>
            );
          })}
        </div>
      )}

      {selectedPart && toolbarPos && (
        <div
          style={{ left: toolbarPos.left, top: toolbarPos.top }}
          className="absolute z-10 flex items-center gap-2 rounded-2xl border border-stone-300 bg-white/95 p-1.5 shadow-lg backdrop-blur-xs"
        >
          {PART_CATALOG[selectedPart.type].rotatable && (
            <>
              <button
                type="button"
                aria-label={PT.buttons.rotateLeft}
                title={PT.buttons.rotateLeft}
                onClick={() => rotateSelectedBy(-ROTATION_SNAP_RAD)}
                className="flex h-[52px] w-[52px] items-center justify-center rounded-xl bg-stone-100 text-stone-800 transition hover:bg-sky-100 active:scale-95"
              >
                <RotateCcw className="h-6 w-6" />
              </button>
              <button
                type="button"
                aria-label={PT.buttons.rotateRight}
                title={PT.buttons.rotateRight}
                onClick={() => rotateSelectedBy(ROTATION_SNAP_RAD)}
                className="flex h-[52px] w-[52px] items-center justify-center rounded-xl bg-stone-100 text-stone-800 transition hover:bg-sky-100 active:scale-95"
              >
                <RotateCw className="h-6 w-6" />
              </button>
            </>
          )}
          <button
            type="button"
            aria-label={PT.buttons.remove}
            title={PT.buttons.remove}
            onClick={removeSelectedPart}
            className="flex h-[52px] w-[52px] items-center justify-center rounded-xl bg-rose-50 text-rose-600 transition hover:bg-rose-100 active:scale-95"
          >
            <Trash2 className="h-6 w-6" />
          </button>
        </div>
      )}

      {toastMessage && (
        <div className="pointer-events-none absolute top-16 left-1/2 z-20 -translate-x-1/2 rounded-2xl bg-stone-900/90 px-5 py-2.5 text-sm font-bold text-white shadow-lg">
          {toastMessage}
        </div>
      )}

      {/* Cartão de Vitória "A Física em Ação" */}
      {mode === 'won' && (
        <div className="absolute inset-x-0 bottom-5 z-20 flex justify-center px-4">
          <div className="w-full max-w-2xl rounded-3xl border-2 border-emerald-400 bg-white/96 p-5 shadow-2xl backdrop-blur-xs">
            <div className="flex items-start gap-4">
              <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                <Trophy className="h-7 w-7" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-extrabold text-emerald-950">
                  {level.winTitle ?? PT.modes.won}
                </h3>
                {level.winExplanation ? (
                  <div className="mt-2 rounded-2xl border border-sky-200 bg-sky-50/90 p-3">
                    <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-sky-800">
                      <Atom className="h-4 w-4" />
                      <span>{PT.campaign.whyWorked}</span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed font-medium text-stone-700">
                      {level.winExplanation}
                    </p>
                  </div>
                ) : (
                  <p className="mt-1 text-sm font-medium text-stone-600">
                    {PT.messages.goalReached}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={resetToEdit}
                className="flex min-h-[52px] items-center gap-2 rounded-xl border border-stone-300 bg-white px-4 text-sm font-extrabold text-stone-700 transition hover:bg-stone-50 active:scale-95"
              >
                <RotateCcw className="h-4 w-4" />
                <span>{PT.buttons.resetToEdit}</span>
              </button>

              <button
                type="button"
                onClick={openLevelSelect}
                className="flex min-h-[52px] items-center gap-2 rounded-xl bg-sky-100 px-4 text-sm font-extrabold text-sky-900 transition hover:bg-sky-200 active:scale-95"
              >
                <span>{PT.buttons.chooseLevel}</span>
              </button>

              {hasNextCampaignLevel && (
                <button
                  type="button"
                  onClick={goToNextLevel}
                  className="flex min-h-[52px] items-center gap-2 rounded-xl bg-emerald-600 px-5 text-sm font-extrabold text-white shadow-sm transition hover:bg-emerald-700 active:scale-95"
                >
                  <span>{PT.buttons.nextLevel}</span>
                  <ArrowRight className="h-4.5 w-4.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
