import type { PlanetId } from '../engine/gravity';
import type { PlacedPart } from '../engine/types';

const PROGRESS_KEY = 'engenhocas_progress_v1';
const SANDBOX_SLOTS_KEY = 'engenhocas_sandbox_slots_v1';

export interface SandboxSlot {
  savedAt: string;
  planet: PlanetId;
  placedParts: PlacedPart[];
}

export function loadCompletedLevels(): string[] {
  try {
    if (typeof window === 'undefined') return [];
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function saveCompletedLevels(ids: string[]): void {
  try {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(ids));
  } catch {
    // Ignorar erros de storage
  }
}

export function loadSandboxSlots(): Array<SandboxSlot | null> {
  const empty: Array<SandboxSlot | null> = [null, null, null];
  try {
    if (typeof window === 'undefined') return empty;
    const raw = window.localStorage.getItem(SANDBOX_SLOTS_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return empty;
    return [0, 1, 2].map((i) => {
      const item = parsed[i];
      if (!item || !Array.isArray(item.placedParts)) return null;
      return {
        savedAt: typeof item.savedAt === 'string' ? item.savedAt : '',
        planet: item.planet ?? 'earth',
        placedParts: item.placedParts as PlacedPart[],
      };
    });
  } catch {
    return empty;
  }
}

export function saveSandboxSlots(slots: Array<SandboxSlot | null>): void {
  try {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(SANDBOX_SLOTS_KEY, JSON.stringify(slots));
  } catch {
    // Ignorar erros de storage
  }
}
