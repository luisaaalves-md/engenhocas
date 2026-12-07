import { create } from 'zustand';
import { soundEngine } from '../audio/synth';
import {
  ROTATION_SNAP_RAD,
  type TimeScaleOption,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from '../engine/constants';
import { PLANET_GRAVITIES, type PlanetId } from '../engine/gravity';
import { PART_CATALOG } from '../engine/parts';
import type { LevelDefinition, PartType, PlacedPart } from '../engine/types';
import { validatePlacement } from '../engine/validation';
import { PT } from '../i18n/pt-PT';
import { CAMPAIGN_LEVELS } from '../levels/campaign';
import { createSandboxLevel } from '../levels/sandbox';
import {
  loadCompletedLevels,
  loadSandboxSlots,
  type SandboxSlot,
  saveCompletedLevels,
  saveSandboxSlots,
} from './persistence';

export type GameMode = 'edit' | 'running' | 'won';
export type GameScreen = 'campaign' | 'sandbox';

export interface PaletteDragState {
  type: PartType;
  clientX: number;
  clientY: number;
}

interface GameStoreState {
  screen: GameScreen;
  currentLevelIndex: number;
  completedLevels: string[];
  planet: PlanetId;
  mode: GameMode;
  level: LevelDefinition;
  placedParts: PlacedPart[];
  selectedPartId: string | null;
  toastMessage: string | null;
  runNonce: number;
  nextPartCounter: number;
  paletteDrag: PaletteDragState | null;
  timeScale: TimeScaleOption;
  xrayEnabled: boolean;
  muted: boolean;
  activeInfoPart: PartType | null;
  levelSelectOpen: boolean;
  sandboxSlotsOpen: boolean;
  sandboxSlots: Array<SandboxSlot | null>;

  getRemainingCount: (type: PartType) => number;
  isLevelUnlocked: (index: number) => boolean;
  addPartAt: (type: PartType, x: number, y: number, angle?: number) => boolean;
  addPartNearCenter: (type: PartType) => boolean;
  updatePart: (part: PlacedPart) => boolean;
  rotateSelectedBy: (deltaRad: number) => void;
  removeSelectedPart: () => void;
  selectPart: (id: string | null) => void;
  clearPlacedParts: () => void;
  startSimulation: () => void;
  resetToEdit: () => void;
  markWon: () => void;
  showToast: (msg: string) => void;
  clearToast: () => void;
  setPaletteDrag: (drag: PaletteDragState | null) => void;
  setTimeScale: (scale: TimeScaleOption) => void;
  toggleXray: () => void;
  toggleMuted: () => void;
  openInfoCard: (type: PartType) => void;
  closeInfoCard: () => void;

  selectCampaignLevel: (index: number) => void;
  goToNextLevel: () => void;
  enterSandbox: () => void;
  setPlanet: (planet: PlanetId) => void;
  openLevelSelect: () => void;
  closeLevelSelect: () => void;
  openSandboxSlots: () => void;
  closeSandboxSlots: () => void;
  saveToSandboxSlot: (slotIndex: number) => void;
  loadFromSandboxSlot: (slotIndex: number) => void;
}

function normalizeAngle(rad: number): number {
  const snapped = Math.round(rad / ROTATION_SNAP_RAD) * ROTATION_SNAP_RAD;
  const twoPi = Math.PI * 2;
  let norm = ((snapped % twoPi) + twoPi) % twoPi;
  if (norm > Math.PI) norm -= twoPi;
  return norm;
}

function defaultAngleFor(type: PartType): number {
  if (type === 'ramp_wood' || type === 'ramp_ice') return ROTATION_SNAP_RAD;
  return 0;
}

export const useGameStore = create<GameStoreState>((set, get) => ({
  screen: 'campaign',
  currentLevelIndex: 0,
  completedLevels: loadCompletedLevels(),
  planet: 'earth',
  mode: 'edit',
  level: CAMPAIGN_LEVELS[0],
  placedParts: [],
  selectedPartId: null,
  toastMessage: null,
  runNonce: 0,
  nextPartCounter: 1,
  paletteDrag: null,
  timeScale: 1,
  xrayEnabled: false,
  muted: soundEngine.isMuted(),
  activeInfoPart: null,
  levelSelectOpen: false,
  sandboxSlotsOpen: false,
  sandboxSlots: loadSandboxSlots(),

  getRemainingCount: (type) => {
    const { level, placedParts } = get();
    const total = level.inventory[type] ?? 0;
    if (!Number.isFinite(total)) return Infinity;
    const used = placedParts.filter((p) => p.type === type).length;
    return Math.max(0, total - used);
  },

  isLevelUnlocked: (index) => {
    if (index <= 0) return true;
    const prev = CAMPAIGN_LEVELS[index - 1];
    if (!prev) return false;
    return get().completedLevels.includes(prev.id);
  },

  addPartAt: (type, x, y, angle) => {
    const state = get();
    if (state.mode !== 'edit') {
      state.showToast(PT.messages.lockedInEdit);
      return false;
    }
    if (state.getRemainingCount(type) <= 0) {
      return false;
    }

    const id = `part-${state.nextPartCounter}`;
    const chosenAngle = angle ?? defaultAngleFor(type);
    const candidate: PlacedPart = {
      id,
      type,
      x,
      y,
      angle: PART_CATALOG[type].rotatable ? normalizeAngle(chosenAngle) : 0,
    };

    const validation = validatePlacement(candidate, state.placedParts, state.level);
    if (!validation.valid) {
      state.showToast(PT.messages.invalidPosition);
      return false;
    }

    set({
      placedParts: [...state.placedParts, candidate],
      selectedPartId: id,
      nextPartCounter: state.nextPartCounter + 1,
      toastMessage: null,
    });
    return true;
  },

  addPartNearCenter: (type) => {
    const state = get();
    if (state.mode !== 'edit') {
      state.showToast(PT.messages.lockedInEdit);
      return false;
    }
    if (state.getRemainingCount(type) <= 0) {
      return false;
    }

    const cx = WORLD_WIDTH * 0.5;
    const cy = WORLD_HEIGHT * 0.5;
    const offsets: Array<[number, number]> = [
      [0, 0],
      [0, -100],
      [0, 100],
      [-150, 0],
      [150, 0],
      [-150, -100],
      [150, 100],
      [150, -100],
      [-150, 100],
      [0, -200],
      [0, 200],
    ];

    const id = `part-${state.nextPartCounter}`;
    for (const [dx, dy] of offsets) {
      const candidate: PlacedPart = {
        id,
        type,
        x: cx + dx,
        y: cy + dy,
        angle: defaultAngleFor(type),
      };
      if (validatePlacement(candidate, state.placedParts, state.level).valid) {
        set({
          placedParts: [...state.placedParts, candidate],
          selectedPartId: id,
          nextPartCounter: state.nextPartCounter + 1,
          toastMessage: null,
        });
        return true;
      }
    }

    state.showToast(PT.messages.noSpaceForTap);
    return false;
  },

  updatePart: (part) => {
    const state = get();
    if (state.mode !== 'edit') return false;
    const validation = validatePlacement(part, state.placedParts, state.level);
    if (!validation.valid) {
      return false;
    }
    set({
      placedParts: state.placedParts.map((p) => (p.id === part.id ? part : p)),
    });
    return true;
  },

  rotateSelectedBy: (deltaRad) => {
    const state = get();
    if (state.mode !== 'edit' || !state.selectedPartId) return;
    const current = state.placedParts.find((p) => p.id === state.selectedPartId);
    if (!current || !PART_CATALOG[current.type].rotatable) return;

    const updated: PlacedPart = {
      ...current,
      angle: normalizeAngle(current.angle + deltaRad),
    };
    if (!validatePlacement(updated, state.placedParts, state.level).valid) {
      state.showToast(PT.messages.invalidPosition);
      return;
    }
    set({
      placedParts: state.placedParts.map((p) => (p.id === updated.id ? updated : p)),
    });
  },

  removeSelectedPart: () => {
    const state = get();
    if (state.mode !== 'edit' || !state.selectedPartId) return;
    set({
      placedParts: state.placedParts.filter((p) => p.id !== state.selectedPartId),
      selectedPartId: null,
    });
  },

  selectPart: (id) => {
    set({ selectedPartId: id });
  },

  clearPlacedParts: () => {
    const state = get();
    if (state.mode !== 'edit') return;
    set({
      placedParts: [],
      selectedPartId: null,
      toastMessage: null,
    });
  },

  startSimulation: () => {
    soundEngine.unlock();
    set((state) => ({
      mode: 'running',
      selectedPartId: null,
      toastMessage: null,
      runNonce: state.runNonce + 1,
    }));
  },

  resetToEdit: () => {
    soundEngine.setFanActive(false);
    set({
      mode: 'edit',
      toastMessage: null,
    });
  },

  markWon: () => {
    soundEngine.setFanActive(false);
    set((state) => {
      if (state.mode !== 'running') return state;
      let nextCompleted = state.completedLevels;
      if (state.screen === 'campaign' && !state.completedLevels.includes(state.level.id)) {
        nextCompleted = [...state.completedLevels, state.level.id];
        saveCompletedLevels(nextCompleted);
      }
      return {
        mode: 'won',
        completedLevels: nextCompleted,
      };
    });
  },

  showToast: (msg) => {
    set({ toastMessage: msg });
  },

  clearToast: () => {
    set({ toastMessage: null });
  },

  setPaletteDrag: (drag) => {
    set({ paletteDrag: drag });
  },

  setTimeScale: (scale) => {
    set({ timeScale: scale });
  },

  toggleXray: () => {
    set((state) => ({ xrayEnabled: !state.xrayEnabled }));
  },

  toggleMuted: () => {
    set((state) => {
      const next = !state.muted;
      soundEngine.setMuted(next);
      return { muted: next };
    });
  },

  openInfoCard: (type) => {
    set({ activeInfoPart: type });
  },

  closeInfoCard: () => {
    set({ activeInfoPart: null });
  },

  selectCampaignLevel: (index) => {
    const state = get();
    const target = CAMPAIGN_LEVELS[index];
    if (!target || !state.isLevelUnlocked(index)) return;

    soundEngine.setFanActive(false);
    set({
      screen: 'campaign',
      currentLevelIndex: index,
      level: target,
      mode: 'edit',
      placedParts: [],
      selectedPartId: null,
      toastMessage: null,
      levelSelectOpen: false,
      sandboxSlotsOpen: false,
    });
  },

  goToNextLevel: () => {
    const state = get();
    const nextIdx = state.currentLevelIndex + 1;
    if (nextIdx >= CAMPAIGN_LEVELS.length) {
      set({ levelSelectOpen: true });
      return;
    }
    const target = CAMPAIGN_LEVELS[nextIdx];
    soundEngine.setFanActive(false);
    set({
      screen: 'campaign',
      currentLevelIndex: nextIdx,
      level: target,
      mode: 'edit',
      placedParts: [],
      selectedPartId: null,
      toastMessage: null,
    });
  },

  enterSandbox: () => {
    const { planet } = get();
    soundEngine.setFanActive(false);
    set({
      screen: 'sandbox',
      level: createSandboxLevel(planet),
      mode: 'edit',
      placedParts: [],
      selectedPartId: null,
      toastMessage: null,
      levelSelectOpen: false,
      sandboxSlotsOpen: false,
    });
  },

  setPlanet: (planet) => {
    set((state) => {
      if (state.screen !== 'sandbox') return state;
      const spec = PLANET_GRAVITIES[planet];
      return {
        planet,
        level: {
          ...state.level,
          planet,
          gravity: { ...spec.gravity },
        },
      };
    });
  },

  openLevelSelect: () => set({ levelSelectOpen: true }),
  closeLevelSelect: () => set({ levelSelectOpen: false }),
  openSandboxSlots: () => set({ sandboxSlotsOpen: true }),
  closeSandboxSlots: () => set({ sandboxSlotsOpen: false }),

  saveToSandboxSlot: (slotIndex) => {
    const state = get();
    if (slotIndex < 0 || slotIndex > 2) return;
    const nextSlots = [...state.sandboxSlots];
    nextSlots[slotIndex] = {
      savedAt: new Date().toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' }),
      planet: state.planet,
      placedParts: state.placedParts.map((p) => ({ ...p })),
    };
    saveSandboxSlots(nextSlots);
    set({
      sandboxSlots: nextSlots,
      sandboxSlotsOpen: false,
      toastMessage: PT.sandboxSlots.savedToast,
    });
  },

  loadFromSandboxSlot: (slotIndex) => {
    const state = get();
    const slot = state.sandboxSlots[slotIndex];
    if (!slot) return;

    soundEngine.setFanActive(false);
    const maxCounter = slot.placedParts.reduce((max, p) => {
      const m = /^part-(\d+)$/.exec(p.id);
      return m ? Math.max(max, Number(m[1])) : max;
    }, 0);

    set({
      screen: 'sandbox',
      planet: slot.planet,
      level: createSandboxLevel(slot.planet),
      mode: 'edit',
      placedParts: slot.placedParts.map((p) => ({ ...p })),
      nextPartCounter: maxCounter + 1,
      selectedPartId: null,
      sandboxSlotsOpen: false,
      toastMessage: PT.sandboxSlots.loadedToast,
    });
  },
}));
