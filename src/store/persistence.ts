import type { PlanetId } from '../engine/gravity';
import type { PlacedPart } from '../engine/types';

export const MAX_SAVED_PUZZLES = 100;

const PROGRESS_KEY = 'engenhocas_progress_v1';
const LEGACY_SANDBOX_SLOTS_KEY = 'engenhocas_sandbox_slots_v1';
const SAVED_PUZZLES_KEY = 'engenhocas_saved_puzzles_v2';

export interface SavedPuzzle {
  id: string;
  name: string;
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

function sanitizePlanet(val: unknown): PlanetId {
  if (val === 'mars' || val === 'moon' || val === 'space') return val;
  return 'earth';
}

function parseSavedPuzzleItem(item: unknown, fallbackIndex: number): SavedPuzzle | null {
  if (!item || typeof item !== 'object') return null;
  const obj = item as Record<string, unknown>;
  if (!Array.isArray(obj.placedParts)) return null;

  const id =
    typeof obj.id === 'string' && obj.id.trim().length > 0
      ? obj.id
      : `migrated-${fallbackIndex + 1}`;
  const name =
    typeof obj.name === 'string' && obj.name.trim().length > 0
      ? obj.name.trim()
      : `Puzzle ${fallbackIndex + 1}`;

  return {
    id,
    name,
    savedAt: typeof obj.savedAt === 'string' ? obj.savedAt : '',
    planet: sanitizePlanet(obj.planet),
    placedParts: obj.placedParts as PlacedPart[],
  };
}

function migrateLegacySlots(): SavedPuzzle[] {
  try {
    if (typeof window === 'undefined') return [];
    const raw = window.localStorage.getItem(LEGACY_SANDBOX_SLOTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const migrated: SavedPuzzle[] = [];
    parsed.forEach((slot, idx) => {
      if (!slot || typeof slot !== 'object') return;
      const obj = slot as Record<string, unknown>;
      if (!Array.isArray(obj.placedParts) || obj.placedParts.length === 0) return;
      migrated.push({
        id: `legacy-slot-${idx + 1}`,
        name: `Montagem ${idx + 1}`,
        savedAt: typeof obj.savedAt === 'string' ? obj.savedAt : '',
        planet: sanitizePlanet(obj.planet),
        placedParts: obj.placedParts as PlacedPart[],
      });
    });

    if (migrated.length > 0) {
      saveSavedPuzzles(migrated);
    }
    return migrated;
  } catch {
    return [];
  }
}

export function loadSavedPuzzles(): SavedPuzzle[] {
  try {
    if (typeof window === 'undefined') return [];
    const raw = window.localStorage.getItem(SAVED_PUZZLES_KEY);
    if (!raw) {
      return migrateLegacySlots().slice(0, MAX_SAVED_PUZZLES);
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const list: SavedPuzzle[] = [];
    for (let i = 0; i < parsed.length && list.length < MAX_SAVED_PUZZLES; i++) {
      const item = parseSavedPuzzleItem(parsed[i], i);
      if (item) list.push(item);
    }
    return list;
  } catch {
    return [];
  }
}

export function saveSavedPuzzles(puzzles: SavedPuzzle[]): boolean {
  try {
    if (typeof window === 'undefined') return false;
    window.localStorage.setItem(
      SAVED_PUZZLES_KEY,
      JSON.stringify(puzzles.slice(0, MAX_SAVED_PUZZLES)),
    );
    return true;
  } catch {
    return false;
  }
}
