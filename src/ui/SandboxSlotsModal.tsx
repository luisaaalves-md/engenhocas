import { Download, FolderOpen, Save, X } from 'lucide-react';
import { PT } from '../i18n/pt-PT';
import { useGameStore } from '../store/gameStore';

export function SandboxSlotsModal() {
  const open = useGameStore((s) => s.sandboxSlotsOpen);
  const sandboxSlots = useGameStore((s) => s.sandboxSlots);
  const placedParts = useGameStore((s) => s.placedParts);
  const closeSandboxSlots = useGameStore((s) => s.closeSandboxSlots);
  const saveToSandboxSlot = useGameStore((s) => s.saveToSandboxSlot);
  const loadFromSandboxSlot = useGameStore((s) => s.loadFromSandboxSlot);

  if (!open) return null;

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
        className="w-full max-w-xl rounded-3xl border-2 border-stone-300 bg-[#FBF8F1] p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <FolderOpen className="h-6 w-6 text-indigo-600" />
            <div>
              <h2 id="sandbox-slots-title" className="text-xl font-extrabold text-stone-900">
                {PT.sandboxSlots.title}
              </h2>
              <p className="text-xs font-medium text-stone-600">
                {PT.sandboxSlots.subtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeSandboxSlots}
            aria-label={PT.buttons.close}
            className="flex h-[52px] w-[52px] items-center justify-center rounded-xl bg-stone-200/70 text-stone-700 transition hover:bg-stone-300 active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-3">
          {[0, 1, 2].map((idx) => {
            const slot = sandboxSlots[idx];
            const count = slot?.placedParts.length ?? 0;
            const planetInfo = slot ? PT.planets[slot.planet] : null;

            return (
              <div
                key={idx}
                className="flex items-center justify-between gap-3 rounded-2xl border border-stone-300 bg-white p-3.5"
              >
                <div>
                  <div className="text-sm font-extrabold text-stone-900">
                    {PT.sandboxSlots.slotName} {idx + 1}
                  </div>
                  {slot ? (
                    <div className="mt-0.5 text-xs font-medium text-stone-600">
                      {count}{' '}
                      {count === 1 ? PT.sandboxSlots.partSingular : PT.sandboxSlots.partsCount} •{' '}
                      {planetInfo?.name} ({planetInfo?.gLabel}) • {slot.savedAt}
                    </div>
                  ) : (
                    <div className="mt-0.5 text-xs text-stone-400">
                      {PT.sandboxSlots.empty}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={placedParts.length === 0}
                    onClick={() => saveToSandboxSlot(idx)}
                    className="flex min-h-[52px] items-center gap-1.5 rounded-xl bg-amber-500 px-4 text-sm font-extrabold text-white shadow-xs transition hover:bg-amber-600 active:scale-95 disabled:opacity-40"
                  >
                    <Save className="h-4.5 w-4.5" />
                    <span>{PT.buttons.save}</span>
                  </button>
                  <button
                    type="button"
                    disabled={!slot}
                    onClick={() => loadFromSandboxSlot(idx)}
                    className="flex min-h-[52px] items-center gap-1.5 rounded-xl bg-sky-600 px-4 text-sm font-extrabold text-white shadow-xs transition hover:bg-sky-700 active:scale-95 disabled:opacity-40"
                  >
                    <Download className="h-4.5 w-4.5" />
                    <span>{PT.buttons.load}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
