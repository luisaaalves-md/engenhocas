import { Download, FolderOpen, RefreshCw, Save, Search, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PT } from '../i18n/pt-PT';
import { useGameStore } from '../store/gameStore';
import { MAX_SAVED_PUZZLES } from '../store/persistence';

export function SandboxSlotsModal() {
  const open = useGameStore((s) => s.sandboxSlotsOpen);
  const savedPuzzles = useGameStore((s) => s.savedPuzzles);
  const activeSavedPuzzleId = useGameStore((s) => s.activeSavedPuzzleId);
  const placedParts = useGameStore((s) => s.placedParts);
  const closeSandboxSlots = useGameStore((s) => s.closeSandboxSlots);
  const saveNewPuzzle = useGameStore((s) => s.saveNewPuzzle);
  const overwriteSavedPuzzle = useGameStore((s) => s.overwriteSavedPuzzle);
  const loadSavedPuzzle = useGameStore((s) => s.loadSavedPuzzle);
  const deleteSavedPuzzle = useGameStore((s) => s.deleteSavedPuzzle);

  const [nameInput, setNameInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const activePuzzle = activeSavedPuzzleId
    ? savedPuzzles.find((p) => p.id === activeSavedPuzzleId) ?? null
    : null;

  useEffect(() => {
    if (!open) return;
    setNameInput(activePuzzle?.name ?? '');
    setSearchQuery('');
    setConfirmDeleteId(null);
  }, [open, activePuzzle]);

  if (!open) return null;

  const limitReached = savedPuzzles.length >= MAX_SAVED_PUZZLES;
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredPuzzles = normalizedQuery
    ? savedPuzzles.filter((p) => {
        const planetName = PT.planets[p.planet].name.toLowerCase();
        return (
          p.name.toLowerCase().includes(normalizedQuery) || planetName.includes(normalizedQuery)
        );
      })
    : savedPuzzles;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/45 p-4 backdrop-blur-xs"
      onPointerDown={closeSandboxSlots}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="sandbox-slots-title"
        onPointerDown={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-4xl flex-col rounded-3xl border-2 border-stone-300 bg-[#FBF8F1] p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
              <FolderOpen className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 id="sandbox-slots-title" className="text-xl font-extrabold text-stone-900">
                  {PT.sandboxSlots.title}
                </h2>
                <span className="rounded-full border border-indigo-300 bg-indigo-100 px-3 py-0.5 text-xs font-extrabold text-indigo-900">
                  {savedPuzzles.length}/{MAX_SAVED_PUZZLES} {PT.sandboxSlots.savedCountLabel}
                </span>
              </div>
              <p className="mt-0.5 text-xs font-medium text-stone-600">
                {PT.sandboxSlots.subtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeSandboxSlots}
            aria-label={PT.buttons.close}
            className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-xl bg-stone-200/70 text-stone-700 transition hover:bg-stone-300 active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Barra de gravação do puzzle atual */}
        <div className="mt-4 flex flex-col gap-2 rounded-2xl border border-stone-300 bg-white p-3.5 sm:flex-row sm:items-center">
          <input
            type="text"
            maxLength={40}
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder={PT.sandboxSlots.namePlaceholder}
            aria-label={PT.sandboxSlots.namePlaceholder}
            className="min-h-[48px] flex-1 rounded-xl border border-stone-300 bg-[#FBF8F1] px-3.5 text-sm font-semibold text-stone-900 outline-none focus:border-indigo-500"
          />
          <div className="flex flex-wrap items-center gap-2">
            {activePuzzle && placedParts.length > 0 && (
              <button
                type="button"
                onClick={() => overwriteSavedPuzzle(activePuzzle.id, nameInput)}
                className="flex min-h-[52px] items-center gap-1.5 rounded-xl bg-indigo-600 px-4 text-sm font-extrabold text-white shadow-xs transition hover:bg-indigo-700 active:scale-95"
              >
                <RefreshCw className="h-4.5 w-4.5" />
                <span>{PT.sandboxSlots.updateCurrent}</span>
              </button>
            )}
            <button
              type="button"
              disabled={placedParts.length === 0 || limitReached}
              onClick={() => saveNewPuzzle(nameInput)}
              className="flex min-h-[52px] items-center gap-1.5 rounded-xl bg-amber-500 px-4 text-sm font-extrabold text-white shadow-xs transition hover:bg-amber-600 active:scale-95 disabled:opacity-40"
            >
              <Save className="h-4.5 w-4.5" />
              <span>{PT.sandboxSlots.saveNew}</span>
            </button>
          </div>
        </div>

        {limitReached && (
          <div className="mt-2.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-900">
            {PT.sandboxSlots.limitReached}
          </div>
        )}

        {savedPuzzles.length > 5 && (
          <div className="relative mt-3">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={PT.sandboxSlots.searchPlaceholder}
              aria-label={PT.sandboxSlots.searchPlaceholder}
              className="min-h-[44px] w-full rounded-xl border border-stone-300 bg-white pr-3.5 pl-10 text-sm font-medium text-stone-800 outline-none focus:border-indigo-500"
            />
          </div>
        )}

        {/* Lista com scroll suave por toque */}
        <div className="touch-scroll-y mt-3 flex-1 overflow-y-auto pr-1">
          {savedPuzzles.length === 0 ? (
            <div className="flex min-h-[140px] items-center justify-center rounded-2xl border-2 border-dashed border-stone-300 bg-white/60 p-6 text-center text-sm font-medium text-stone-500">
              {PT.sandboxSlots.emptyList}
            </div>
          ) : filteredPuzzles.length === 0 ? (
            <div className="flex min-h-[120px] items-center justify-center rounded-2xl border border-stone-200 bg-white/60 p-6 text-center text-sm font-medium text-stone-500">
              {PT.sandboxSlots.noSearchResults}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {filteredPuzzles.map((puzzle) => {
                const count = puzzle.placedParts.length;
                const planetInfo = PT.planets[puzzle.planet];
                const isActive = puzzle.id === activeSavedPuzzleId;
                const confirmingDelete = confirmDeleteId === puzzle.id;

                return (
                  <div
                    key={puzzle.id}
                    className={`flex flex-col justify-between gap-3 rounded-2xl border-2 p-3.5 transition ${
                      isActive
                        ? 'border-indigo-400 bg-indigo-50/50'
                        : 'border-stone-300 bg-white'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 truncate text-sm font-extrabold text-stone-900">
                          {puzzle.name}
                        </div>
                        {isActive && (
                          <span className="shrink-0 rounded-full bg-indigo-600 px-2 py-0.5 text-[10px] font-extrabold text-white">
                            {PT.sandboxSlots.activeBadge}
                          </span>
                        )}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs font-medium text-stone-600">
                        <span>
                          {count}{' '}
                          {count === 1 ? PT.sandboxSlots.partSingular : PT.sandboxSlots.partsCount}
                        </span>
                        <span>•</span>
                        <span className="rounded-md bg-stone-100 px-1.5 py-0.5 text-[11px] font-bold text-stone-700">
                          {planetInfo.name} ({planetInfo.gLabel})
                        </span>
                        {puzzle.savedAt && (
                          <>
                            <span>•</span>
                            <span className="text-stone-500">{puzzle.savedAt}</span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => loadSavedPuzzle(puzzle.id)}
                        className="flex min-h-[48px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-sky-600 px-3 text-xs font-extrabold text-white shadow-xs transition hover:bg-sky-700 active:scale-95"
                      >
                        <Download className="h-4 w-4" />
                        <span>{PT.buttons.load}</span>
                      </button>

                      {placedParts.length > 0 && (
                        <button
                          type="button"
                          onClick={() => overwriteSavedPuzzle(puzzle.id)}
                          className="flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 text-xs font-extrabold text-amber-900 transition hover:bg-amber-100 active:scale-95"
                        >
                          <Save className="h-4 w-4" />
                          <span>{PT.sandboxSlots.overwrite}</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          if (confirmingDelete) {
                            deleteSavedPuzzle(puzzle.id);
                            setConfirmDeleteId(null);
                          } else {
                            setConfirmDeleteId(puzzle.id);
                          }
                        }}
                        aria-label={
                          confirmingDelete ? PT.sandboxSlots.confirmDelete : PT.sandboxSlots.delete
                        }
                        className={`flex min-h-[48px] items-center justify-center gap-1 rounded-xl px-3 text-xs font-extrabold transition active:scale-95 ${
                          confirmingDelete
                            ? 'bg-rose-600 text-white shadow-xs hover:bg-rose-700'
                            : 'border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100'
                        }`}
                      >
                        <Trash2 className="h-4 w-4" />
                        <span>
                          {confirmingDelete ? PT.sandboxSlots.confirmDelete : PT.sandboxSlots.delete}
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
