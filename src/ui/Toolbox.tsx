import { HelpCircle } from 'lucide-react';
import { useRef } from 'react';
import { PART_CATALOG, PLACEABLE_PART_TYPES } from '../engine/parts';
import type { PartCategory, PartType } from '../engine/types';
import { PT } from '../i18n/pt-PT';
import { useGameStore } from '../store/gameStore';
import { PartThumbnail } from './PhysicsCardModal';

export function Toolbox() {
  const mode = useGameStore((s) => s.mode);
  const level = useGameStore((s) => s.level);
  const placedParts = useGameStore((s) => s.placedParts);
  const addPartNearCenter = useGameStore((s) => s.addPartNearCenter);
  const setPaletteDrag = useGameStore((s) => s.setPaletteDrag);
  const showToast = useGameStore((s) => s.showToast);
  const openInfoCard = useGameStore((s) => s.openInfoCard);

  const isEdit = mode === 'edit';
  const dragSessionRef = useRef<{
    type: PartType;
    startX: number;
    startY: number;
    dragging: boolean;
  } | null>(null);

  const candidateTypes: PartType[] = level.isSandbox
    ? [...PLACEABLE_PART_TYPES, 'goal_basket', 'goal_bell']
    : PLACEABLE_PART_TYPES;

  const availableTypes = candidateTypes.filter(
    (type) => (level.inventory[type] ?? 0) > 0,
  );

  const toolTypes = availableTypes.filter((t) => PART_CATALOG[t].category === 'tool');
  const dynamicTypes = availableTypes.filter((t) => PART_CATALOG[t].category === 'dynamic');
  const goalTypes = availableTypes.filter((t) => PART_CATALOG[t].category === 'goal');

  const handlePointerDown = (type: PartType, remaining: number, e: React.PointerEvent) => {
    if (!isEdit) {
      showToast(PT.messages.lockedInEdit);
      return;
    }
    if (remaining <= 0) return;

    e.preventDefault();
    const startX = e.clientX;
    const startY = e.clientY;
    dragSessionRef.current = { type, startX, startY, dragging: false };

    const onPointerMove = (moveEvent: PointerEvent) => {
      const session = dragSessionRef.current;
      if (!session) return;

      const dx = moveEvent.clientX - session.startX;
      const dy = moveEvent.clientY - session.startY;
      if (!session.dragging && Math.hypot(dx, dy) > 10) {
        session.dragging = true;
      }

      if (session.dragging) {
        setPaletteDrag({
          type: session.type,
          clientX: moveEvent.clientX,
          clientY: moveEvent.clientY,
        });
      }
    };

    const onPointerUp = (upEvent: PointerEvent) => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);

      const session = dragSessionRef.current;
      dragSessionRef.current = null;
      if (!session) return;

      if (session.dragging) {
        window.dispatchEvent(
          new CustomEvent('engenhocas:palette-drop', {
            detail: {
              type: session.type,
              clientX: upEvent.clientX,
              clientY: upEvent.clientY,
            },
          }),
        );
        setPaletteDrag(null);
      } else {
        addPartNearCenter(session.type);
      }
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
  };

  const renderSection = (title: string, types: PartType[], category: PartCategory) => {
    if (types.length === 0) return null;
    return (
      <div key={category} className="mb-3">
        <h3 className="mb-1.5 px-1 text-[11px] font-extrabold uppercase tracking-wider text-stone-500">
          {title}
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {types.map((type) => {
            const total = level.inventory[type] ?? 0;
            const infinite = !Number.isFinite(total);
            const used = placedParts.filter((p) => p.type === type).length;
            const remaining = infinite ? Infinity : Math.max(0, total - used);
            const disabled = !isEdit || remaining <= 0;
            const textInfo = PT.parts[type];

            return (
              <div
                key={type}
                role="button"
                tabIndex={0}
                onPointerDown={(e) => handlePointerDown(type, remaining, e)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (isEdit && remaining > 0) {
                      addPartNearCenter(type);
                    }
                  }
                }}
                aria-disabled={disabled}
                className={`relative flex min-h-[92px] cursor-grab flex-col items-center justify-between rounded-2xl border-2 px-2 pt-2 pb-2 text-center transition active:scale-[0.97] ${
                  disabled
                    ? 'cursor-not-allowed border-stone-200 bg-stone-100/70 opacity-50'
                    : 'border-stone-300 bg-white shadow-xs hover:border-amber-400'
                }`}
              >
                <button
                  type="button"
                  aria-label={`${PT.toolbox.infoAria} ${textInfo.name}`}
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation();
                    openInfoCard(type);
                  }}
                  className="absolute top-1 right-1 flex h-8 w-8 items-center justify-center rounded-full text-sky-600 transition hover:bg-sky-50 active:scale-90"
                >
                  <HelpCircle className="h-4.5 w-4.5" />
                </button>

                <span
                  className={`absolute top-1.5 left-1.5 rounded-full px-1.5 py-0.5 text-[11px] font-extrabold leading-none ${
                    remaining > 0
                      ? 'bg-amber-100 text-amber-900'
                      : 'bg-stone-200 text-stone-500'
                  }`}
                >
                  {infinite ? '∞' : `×${remaining}`}
                </span>

                <div className="mt-2 flex h-11 w-full items-center justify-center rounded-xl bg-[#F5EFE3]/70">
                  <PartThumbnail type={type} />
                </div>

                <span className="mt-1 line-clamp-2 text-[11.5px] leading-tight font-bold text-stone-800">
                  {textInfo.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <aside className="flex w-72 shrink-0 flex-col border-r border-stone-300 bg-[#F7F2E8] p-2.5">
      <div className="mb-2 px-1">
        <h2 className="text-xs font-extrabold uppercase tracking-wider text-stone-700">
          {PT.toolbox.title}
        </h2>
        <p className="mt-0.5 text-[11px] text-stone-500">{PT.toolbox.hint}</p>
      </div>

      <div className="touch-scroll-y flex-1 overflow-y-auto pr-0.5">
        {renderSection(PT.toolbox.toolsSection, toolTypes, 'tool')}
        {renderSection(PT.toolbox.objectsSection, dynamicTypes, 'dynamic')}
        {renderSection(PT.toolbox.goalsSection, goalTypes, 'goal')}
      </div>
    </aside>
  );
}
