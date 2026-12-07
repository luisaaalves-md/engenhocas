import { CheckCircle2, Lock, Sparkles, Trophy, X } from 'lucide-react';
import { PT } from '../i18n/pt-PT';
import { CAMPAIGN_LEVELS } from '../levels/campaign';
import { useGameStore } from '../store/gameStore';

export function LevelSelectModal() {
  const open = useGameStore((s) => s.levelSelectOpen);
  const screen = useGameStore((s) => s.screen);
  const currentLevelIndex = useGameStore((s) => s.currentLevelIndex);
  const completedLevels = useGameStore((s) => s.completedLevels);
  const isLevelUnlocked = useGameStore((s) => s.isLevelUnlocked);
  const selectCampaignLevel = useGameStore((s) => s.selectCampaignLevel);
  const enterSandbox = useGameStore((s) => s.enterSandbox);
  const closeLevelSelect = useGameStore((s) => s.closeLevelSelect);

  if (!open) return null;

  const allCompleted = completedLevels.length >= CAMPAIGN_LEVELS.length;

  const chapters: Array<{ title: string; items: Array<{ lvl: (typeof CAMPAIGN_LEVELS)[number]; idx: number }> }> = [];
  for (let idx = 0; idx < CAMPAIGN_LEVELS.length; idx++) {
    const lvl = CAMPAIGN_LEVELS[idx];
    let group = chapters.find((c) => c.title === lvl.chapter);
    if (!group) {
      group = { title: lvl.chapter, items: [] };
      chapters.push(group);
    }
    group.items.push({ lvl, idx });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/45 p-4 backdrop-blur-xs"
      onPointerDown={closeLevelSelect}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="level-select-title"
        onPointerDown={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-4xl flex-col rounded-3xl border-2 border-stone-300 bg-[#FBF8F1] p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 id="level-select-title" className="text-2xl font-extrabold text-stone-900">
                {PT.campaign.modalTitle}
              </h2>
              <span className="rounded-full border border-emerald-300 bg-emerald-100 px-3 py-0.5 text-xs font-extrabold text-emerald-900">
                {completedLevels.length}/{CAMPAIGN_LEVELS.length} {PT.campaign.completedCountLabel}
              </span>
            </div>
            <p className="mt-1 text-sm font-medium text-stone-600">
              {PT.campaign.modalSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={closeLevelSelect}
            aria-label={PT.buttons.close}
            className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-xl bg-stone-200/70 text-stone-700 transition hover:bg-stone-300 active:scale-95"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {allCompleted && (
          <div className="mt-3 flex items-center gap-2.5 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-sm font-extrabold text-emerald-900">
            <Trophy className="h-5 w-5 text-emerald-600" />
            <span>{PT.campaign.allDoneTitle}</span>
          </div>
        )}

        <div className="touch-scroll-y mt-4 flex-1 space-y-5 overflow-y-auto pr-1">
          {chapters.map((chapter) => (
            <section key={chapter.title}>
              <h3 className="mb-2.5 text-xs font-extrabold tracking-wider text-stone-500 uppercase">
                {chapter.title}
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {chapter.items.map(({ lvl, idx }) => {
                  const done = completedLevels.includes(lvl.id);
                  const unlocked = isLevelUnlocked(idx);
                  const isCurrent = screen === 'campaign' && currentLevelIndex === idx;
                  const showPlanet = lvl.planet && lvl.planet !== 'earth';

                  return (
                    <button
                      key={lvl.id}
                      type="button"
                      disabled={!unlocked}
                      onClick={() => selectCampaignLevel(idx)}
                      className={`flex min-h-[126px] flex-col justify-between rounded-2xl border-2 p-3.5 text-left transition active:scale-[0.98] ${
                        !unlocked
                          ? 'cursor-not-allowed border-stone-200 bg-stone-100/70 opacity-60'
                          : isCurrent
                            ? 'border-amber-500 bg-amber-50 shadow-sm'
                            : done
                              ? 'border-emerald-300 bg-white hover:border-emerald-400'
                              : 'border-stone-300 bg-white hover:border-amber-400'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <div className="flex flex-wrap items-center gap-1">
                          <span className="rounded-lg bg-stone-800 px-2 py-0.5 text-xs font-extrabold text-white">
                            {PT.campaign.levelLabel} {lvl.number}
                          </span>
                          {showPlanet && lvl.planet && (
                            <span className="rounded-md bg-indigo-100 px-1.5 py-0.5 text-[10px] font-extrabold text-indigo-800">
                              {PT.planets[lvl.planet].name}
                            </span>
                          )}
                        </div>
                        {done ? (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                        ) : !unlocked ? (
                          <Lock className="h-4.5 w-4.5 shrink-0 text-stone-400" />
                        ) : null}
                      </div>

                      <div className="mt-2">
                        <div className="text-sm font-extrabold text-stone-900">{lvl.name}</div>
                        <div className="mt-0.5 text-xs font-semibold text-amber-800">{lvl.theme}</div>
                      </div>

                      <div className="mt-2 text-[11px] font-bold text-stone-500">
                        {done
                          ? PT.campaign.completed
                          : unlocked
                            ? PT.campaign.unlocked
                            : PT.campaign.locked}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl border-2 border-indigo-200 bg-indigo-50/80 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs">
              <Sparkles className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-indigo-950">
                {PT.campaign.sandboxBannerTitle}
              </h3>
              <p className="text-xs font-medium text-indigo-800">
                {PT.campaign.sandboxBannerDesc}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={enterSandbox}
            className="min-h-[52px] shrink-0 rounded-xl bg-indigo-600 px-5 text-sm font-extrabold text-white shadow-sm transition hover:bg-indigo-700 active:scale-95"
          >
            {PT.campaign.enterSandbox}
          </button>
        </div>
      </div>
    </div>
  );
}
