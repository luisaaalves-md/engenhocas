import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import type { PlacedPart } from '../src/engine/types';
import { PT } from '../src/i18n/pt-PT';
import {
  loadSavedPuzzles,
  MAX_SAVED_PUZZLES,
  type SavedPuzzle,
  saveSavedPuzzles,
} from '../src/store/persistence';

function installMemoryStorage() {
  const store = new Map<string, string>();
  const mockStorage: Storage = {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.get(key) ?? null;
    },
    key(index: number) {
      return [...store.keys()][index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, String(value));
    },
  };
  return { store, mockStorage };
}

const { store, mockStorage } = installMemoryStorage();
const hadWindow = 'window' in globalThis;
const prevWindow = (globalThis as Record<string, unknown>).window;

if (!hadWindow) {
  (globalThis as Record<string, unknown>).window = { localStorage: mockStorage };
} else if (!(globalThis.window as { localStorage?: Storage }).localStorage) {
  (globalThis.window as { localStorage: Storage }).localStorage = mockStorage;
}

const samplePart: PlacedPart = {
  id: 'part-1',
  type: 'ramp_wood',
  x: 400,
  y: 400,
  angle: 0.26,
};

describe('Persistência de até 100 puzzles da criança', () => {
  beforeEach(() => {
    store.clear();
  });

  afterAll(() => {
    if (!hadWindow) {
      delete (globalThis as Record<string, unknown>).window;
    } else if (prevWindow !== undefined) {
      (globalThis as Record<string, unknown>).window = prevWindow;
    }
  });

  it('grava e carrega exatamente 100 puzzles sem perdas', () => {
    const puzzles: SavedPuzzle[] = Array.from({ length: 100 }, (_, i) => ({
      id: `p-${i + 1}`,
      name: `Engenhoca ${i + 1}`,
      savedAt: '12/12 20:00',
      planet: i % 4 === 1 ? 'mars' : i % 4 === 2 ? 'moon' : i % 4 === 3 ? 'space' : 'earth',
      placedParts: [{ ...samplePart, x: 300 + i }],
    }));

    expect(saveSavedPuzzles(puzzles)).toBe(true);
    const loaded = loadSavedPuzzles();
    expect(loaded).toHaveLength(100);
    expect(loaded[0].name).toBe('Engenhoca 1');
    expect(loaded[99].name).toBe('Engenhoca 100');
  });

  it('limita a gravação estritamente a MAX_SAVED_PUZZLES (100) mesmo que receba 105', () => {
    const puzzles: SavedPuzzle[] = Array.from({ length: 105 }, (_, i) => ({
      id: `p-${i + 1}`,
      name: `Puzzle ${i + 1}`,
      savedAt: '12/12',
      planet: 'earth',
      placedParts: [samplePart],
    }));

    expect(saveSavedPuzzles(puzzles)).toBe(true);
    expect(loadSavedPuzzles()).toHaveLength(MAX_SAVED_PUZZLES);
  });

  it('migra automaticamente as 3 ranhuras antigas para a nova lista de puzzles', () => {
    mockStorage.setItem(
      'engenhocas_sandbox_slots_v1',
      JSON.stringify([
        { savedAt: '10:15', planet: 'mars', placedParts: [samplePart] },
        null,
        { savedAt: '11:30', planet: 'space', placedParts: [samplePart, samplePart] },
      ]),
    );

    const migrated = loadSavedPuzzles();
    expect(migrated).toHaveLength(2);
    expect(migrated[0].name).toBe('Montagem 1');
    expect(migrated[0].planet).toBe('mars');
    expect(migrated[1].name).toBe('Montagem 3');
    expect(migrated[1].planet).toBe('space');
  });

  it('store permite gravar até 100 puzzles, bloqueia o 101.º, atualiza, carrega e apaga', async () => {
    const { useGameStore } = await import('../src/store/gameStore');
    useGameStore.getState().enterSandbox();
    useGameStore.setState({ savedPuzzles: [], activeSavedPuzzleId: null, placedParts: [samplePart] });

    for (let i = 1; i <= 100; i++) {
      const ok = useGameStore.getState().saveNewPuzzle(`Minha Máquina ${i}`);
      expect(ok).toBe(true);
    }

    expect(useGameStore.getState().savedPuzzles).toHaveLength(100);

    // 101.º deve falhar e apresentar aviso
    const overLimit = useGameStore.getState().saveNewPuzzle('Extra 101');
    expect(overLimit).toBe(false);
    expect(useGameStore.getState().toastMessage).toBe(PT.sandboxSlots.limitReached);
    expect(useGameStore.getState().savedPuzzles).toHaveLength(100);

    // Atualizar o puzzle ativo com novo nome e gravidade Marte
    const targetId = useGameStore.getState().savedPuzzles[0].id;
    useGameStore.getState().setPlanet('mars');
    expect(useGameStore.getState().overwriteSavedPuzzle(targetId, 'Super Marte')).toBe(true);
    expect(useGameStore.getState().savedPuzzles[0].name).toBe('Super Marte');
    expect(useGameStore.getState().savedPuzzles[0].planet).toBe('mars');

    // Carregar restaura o planeta e as peças
    useGameStore.getState().enterSandbox();
    useGameStore.getState().setPlanet('earth');
    useGameStore.getState().loadSavedPuzzle(targetId);
    expect(useGameStore.getState().planet).toBe('mars');
    expect(useGameStore.getState().placedParts).toHaveLength(1);

    // Apagar liberta espaço para gravar outro puzzle
    useGameStore.getState().deleteSavedPuzzle(targetId);
    expect(useGameStore.getState().savedPuzzles).toHaveLength(99);
    expect(useGameStore.getState().saveNewPuzzle('Novo Puzzle Livre')).toBe(true);
    expect(useGameStore.getState().savedPuzzles).toHaveLength(100);
  });
});
