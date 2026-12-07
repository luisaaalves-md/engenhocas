import { DownloadCloud, WifiOff } from 'lucide-react';
import { useEffect } from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { PT } from '../i18n/pt-PT';

export function PwaUpdateBanner() {
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW();

  useEffect(() => {
    if (!offlineReady) return;
    const timer = window.setTimeout(() => setOfflineReady(false), 3500);
    return () => window.clearTimeout(timer);
  }, [offlineReady, setOfflineReady]);

  if (needRefresh) {
    return (
      <div className="fixed right-4 bottom-4 z-50 flex max-w-sm items-center gap-3 rounded-2xl border-2 border-sky-400 bg-white p-3.5 shadow-2xl">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
          <DownloadCloud className="h-6 w-6" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-sm font-extrabold text-stone-900">{PT.pwa.updateAvailable}</div>
          <div className="text-xs font-medium text-stone-600">{PT.pwa.updateDesc}</div>
        </div>
        <div className="flex shrink-0 gap-1.5">
          <button
            type="button"
            onClick={() => setNeedRefresh(false)}
            className="min-h-[44px] rounded-xl bg-stone-100 px-3 text-xs font-bold text-stone-700 active:scale-95"
          >
            {PT.buttons.updateLater}
          </button>
          <button
            type="button"
            onClick={() => void updateServiceWorker(true)}
            className="min-h-[44px] rounded-xl bg-sky-600 px-3.5 text-xs font-extrabold text-white shadow-xs active:scale-95"
          >
            {PT.buttons.updateNow}
          </button>
        </div>
      </div>
    );
  }

  if (offlineReady) {
    return (
      <div className="pointer-events-none fixed right-4 bottom-4 z-50 flex items-center gap-2 rounded-2xl bg-emerald-700 px-4 py-2.5 text-xs font-extrabold text-white shadow-lg">
        <WifiOff className="h-4 w-4" />
        <span>{PT.pwa.offlineReady}</span>
      </div>
    );
  }

  return null;
}
