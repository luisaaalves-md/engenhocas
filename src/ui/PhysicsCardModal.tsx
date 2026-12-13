import { Atom, X } from 'lucide-react';
import { PART_CATALOG } from '../engine/parts';
import type { PartType } from '../engine/types';
import { PT } from '../i18n/pt-PT';
import { useGameStore } from '../store/gameStore';

export function PartThumbnail({ type, size = 'sm' }: { type: PartType; size?: 'sm' | 'lg' }) {
  const cls = size === 'lg' ? 'h-16 w-24' : 'h-9 w-12';

  switch (type) {
    case 'ramp_wood':
      return (
        <svg viewBox="0 0 80 40" className={cls} aria-hidden="true">
          <g transform="translate(40 20) rotate(-14)">
            <rect x="-32" y="-6" width="64" height="12" rx="3" fill="#D79E61" stroke="#7C4A1E" strokeWidth="2" />
            <circle cx="-24" cy="0" r="2" fill="#4B5563" />
            <circle cx="24" cy="0" r="2" fill="#4B5563" />
          </g>
        </svg>
      );
    case 'ramp_ice':
      return (
        <svg viewBox="0 0 80 40" className={cls} aria-hidden="true">
          <g transform="translate(40 20) rotate(-14)">
            <rect x="-32" y="-6" width="64" height="12" rx="3" fill="#9ADEF7" stroke="#0284C7" strokeWidth="2" />
            <line x1="-22" y1="-3" x2="18" y2="-3" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      );
    case 'glass_platform':
      return (
        <svg viewBox="0 0 80 40" className={cls} aria-hidden="true">
          <rect x="10" y="15" width="60" height="10" rx="2" fill="rgba(186,230,253,0.7)" stroke="#0284C7" strokeWidth="2" />
          <line x1="22" y1="16" x2="18" y2="24" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="48" y1="16" x2="44" y2="24" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="6" y="13" width="8" height="14" rx="2" fill="#475569" stroke="#1E293B" strokeWidth="1.5" />
          <rect x="66" y="13" width="8" height="14" rx="2" fill="#475569" stroke="#1E293B" strokeWidth="1.5" />
        </svg>
      );
    case 'trampoline':
      return (
        <svg viewBox="0 0 80 44" className={cls} aria-hidden="true">
          <rect x="16" y="30" width="48" height="7" rx="2" fill="#475569" stroke="#1E293B" strokeWidth="1.8" />
          <path d="M 24 30 L 20 24 L 28 20 L 24 16" fill="none" stroke="#64748B" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M 56 30 L 52 24 L 60 20 L 56 16" fill="none" stroke="#64748B" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="10" y="9" width="60" height="9" rx="4.5" fill="#E8613C" stroke="#9A3412" strokeWidth="2" />
        </svg>
      );
    case 'fan':
      return (
        <svg viewBox="0 0 64 48" className={cls} aria-hidden="true">
          <rect x="10" y="6" width="34" height="36" rx="6" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
          <rect x="38" y="10" width="8" height="28" rx="2" fill="#0EA5E9" />
          <circle cx="24" cy="24" r="10" fill="#1E293B" />
          <path d="M 50 16 L 58 16 M 52 24 L 61 24 M 50 32 L 58 32" stroke="#0EA5E9" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'magnet':
      return (
        <svg viewBox="0 0 64 48" className={cls} aria-hidden="true">
          <path
            d="M 24 10 L 42 10 L 42 17 L 24 17 A 7 7 0 0 0 24 31 L 42 31 L 42 38 L 24 38 A 14 14 0 0 1 24 10 Z"
            fill="#DC2626"
            stroke="#7F1D1D"
            strokeWidth="2"
          />
          <rect x="38" y="10" width="9" height="7" fill="#E2E8F0" stroke="#475569" strokeWidth="1.5" />
          <rect x="38" y="31" width="9" height="7" fill="#E2E8F0" stroke="#475569" strokeWidth="1.5" />
        </svg>
      );
    case 'seesaw':
      return (
        <svg viewBox="0 0 80 44" className={cls} aria-hidden="true">
          <polygon points="40,22 30,39 50,39" fill="#475569" stroke="#1E293B" strokeWidth="1.8" />
          <g transform="translate(40 22) rotate(-10)">
            <rect x="-34" y="-4.5" width="68" height="9" rx="3" fill="#D79E61" stroke="#7C4A1E" strokeWidth="2" />
            <circle cx="0" cy="0" r="2.5" fill="#E5E7EB" />
          </g>
        </svg>
      );
    case 'pulley':
      return (
        <svg viewBox="0 0 80 48" className={cls} aria-hidden="true">
          <rect x="14" y="4" width="52" height="5" rx="2" fill="#475569" />
          <line x1="20" y1="13" x2="60" y2="13" stroke="#92400E" strokeWidth="2.2" />
          <line x1="16" y1="15" x2="16" y2="38" stroke="#92400E" strokeWidth="2.2" />
          <line x1="64" y1="15" x2="64" y2="27" stroke="#92400E" strokeWidth="2.2" />
          <circle cx="22" cy="14" r="6" fill="#E2E8F0" stroke="#334155" strokeWidth="1.8" />
          <circle cx="58" cy="14" r="6" fill="#E2E8F0" stroke="#334155" strokeWidth="1.8" />
          <rect x="6" y="38" width="20" height="6" rx="2" fill="#D79E61" stroke="#7C4A1E" strokeWidth="1.6" />
          <rect x="54" y="27" width="20" height="6" rx="2" fill="#D79E61" stroke="#7C4A1E" strokeWidth="1.6" />
        </svg>
      );
    case 'conveyor':
      return (
        <svg viewBox="0 0 80 40" className={cls} aria-hidden="true">
          <rect x="8" y="12" width="64" height="16" rx="8" fill="#334155" stroke="#0F172A" strokeWidth="2" />
          <circle cx="18" cy="20" r="4" fill="#94A3B8" />
          <circle cx="40" cy="20" r="4" fill="#94A3B8" />
          <circle cx="62" cy="20" r="4" fill="#94A3B8" />
          <path d="M 27 17 L 31 20 L 27 23 M 49 17 L 53 20 L 49 23" fill="none" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'domino':
      return (
        <svg viewBox="0 0 48 48" className={cls} aria-hidden="true">
          <rect x="17" y="5" width="14" height="38" rx="3" fill="#F3E5D0" stroke="#7C4A1E" strokeWidth="2.2" />
          <line x1="19" y1="24" x2="29" y2="24" stroke="#9A6331" strokeWidth="1.6" />
          <circle cx="24" cy="14" r="2" fill="#7C4A1E" />
          <circle cx="24" cy="31" r="2" fill="#7C4A1E" />
          <circle cx="24" cy="37" r="2" fill="#7C4A1E" />
        </svg>
      );
    case 'ball_tennis':
      return (
        <svg viewBox="0 0 48 48" className={cls} aria-hidden="true">
          <circle cx="24" cy="24" r="17" fill="#C8E628" stroke="#5F770A" strokeWidth="2.4" />
          <path d="M 13 13 A 13 13 0 0 1 13 35" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M 35 13 A 13 13 0 0 0 35 35" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'ball_iron':
      return (
        <svg viewBox="0 0 48 48" className={cls} aria-hidden="true">
          <defs>
            <radialGradient id="ironThumb" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#E2E8F0" />
              <stop offset="50%" stopColor="#64748B" />
              <stop offset="100%" stopColor="#1E293B" />
            </radialGradient>
          </defs>
          <circle cx="24" cy="24" r="17" fill="url(#ironThumb)" stroke="#1E293B" strokeWidth="2.4" />
          <circle cx="20" cy="19" r="2" fill="#0F172A" />
          <circle cx="27" cy="19" r="2" fill="#0F172A" />
        </svg>
      );
    case 'balloon_helium':
      return (
        <svg viewBox="0 0 48 48" className={cls} aria-hidden="true">
          <path d="M 24 34 Q 20 40 25 46" fill="none" stroke="#78716C" strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="19" r="14" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <ellipse cx="19" cy="14" rx="4" ry="2.2" transform="rotate(-35 19 14)" fill="rgba(255,255,255,0.5)" />
        </svg>
      );
    case 'box_wood':
      return (
        <svg viewBox="0 0 48 48" className={cls} aria-hidden="true">
          <rect x="8" y="8" width="32" height="32" rx="4" fill="#D79E61" stroke="#7C4A1E" strokeWidth="2.4" />
          <rect x="13" y="13" width="22" height="22" fill="none" stroke="#9C5D27" strokeWidth="2" />
          <line x1="13" y1="13" x2="35" y2="35" stroke="#9C5D27" strokeWidth="2" />
        </svg>
      );
    case 'goal_basket':
      return (
        <svg viewBox="0 0 64 48" className={cls} aria-hidden="true">
          <rect x="12" y="10" width="7" height="28" rx="2" fill="#D97706" stroke="#92400E" strokeWidth="1.8" />
          <rect x="45" y="10" width="7" height="28" rx="2" fill="#D97706" stroke="#92400E" strokeWidth="1.8" />
          <rect x="12" y="31" width="40" height="9" rx="3" fill="#D97706" stroke="#92400E" strokeWidth="1.8" />
          <path d="M 32 14 L 32 25 M 27 21 L 32 26 L 37 21" fill="none" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'goal_bell':
      return (
        <svg viewBox="0 0 48 48" className={cls} aria-hidden="true">
          <circle cx="24" cy="24" r="17" fill="#F59E0B" stroke="#92400E" strokeWidth="2.4" />
          <path d="M 16 27 L 32 27 L 29 19 A 5 5 0 0 0 19 19 Z" fill="#78350F" />
          <circle cx="24" cy="30" r="2.5" fill="#78350F" />
        </svg>
      );
    default:
      return null;
  }
}

export function PhysicsCardModal() {
  const activeInfoPart = useGameStore((s) => s.activeInfoPart);
  const closeInfoCard = useGameStore((s) => s.closeInfoCard);

  if (!activeInfoPart) return null;

  const partText = PT.parts[activeInfoPart];
  const card = PT.physicsCards[activeInfoPart as keyof typeof PT.physicsCards];
  if (!card) return null;

  const spec = PART_CATALOG[activeInfoPart];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/45 p-4 backdrop-blur-xs"
      onPointerDown={closeInfoCard}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="physics-card-title"
        onPointerDown={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-3xl border-2 border-stone-300 bg-[#FBF8F1] p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2 text-sky-700">
            <Atom className="h-5 w-5" />
            <span className="text-xs font-extrabold uppercase tracking-wider">
              {PT.modal.title}
            </span>
          </div>
          <button
            type="button"
            onClick={closeInfoCard}
            aria-label="Fechar"
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-stone-200/70 text-stone-700 transition hover:bg-stone-300 active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 flex items-center gap-4 rounded-2xl border border-stone-200 bg-white p-4">
          <div className="flex h-20 w-28 shrink-0 items-center justify-center rounded-2xl bg-[#F5EFE3]">
            <PartThumbnail type={activeInfoPart} size="lg" />
          </div>
          <div>
            <h3 id="physics-card-title" className="text-xl font-extrabold text-stone-900">
              {partText.name}
            </h3>
            <p className="mt-1 text-sm font-bold text-amber-700">
              {PT.modal.principleLabel}: {card.principle}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-bold text-stone-700">
                {PT.materials[spec.material]}
              </span>
              {card.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-bold text-sky-800"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-4 text-base leading-relaxed font-medium text-stone-700">
          {card.explanation}
        </p>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={closeInfoCard}
            className="min-h-[52px] min-w-[140px] rounded-2xl bg-sky-600 px-6 text-base font-extrabold text-white shadow-sm transition hover:bg-sky-700 active:scale-95"
          >
            {PT.buttons.gotIt}
          </button>
        </div>
      </div>
    </div>
  );
}
