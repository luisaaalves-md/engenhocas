import { useEffect } from 'react';
import { LevelSelectModal } from './LevelSelectModal';
import { OrientationOverlay } from './OrientationOverlay';
import { PhysicsCardModal } from './PhysicsCardModal';
import { PwaUpdateBanner } from './PwaUpdateBanner';
import { SandboxSlotsModal } from './SandboxSlotsModal';
import { StageCanvas } from './StageCanvas';
import { Toolbox } from './Toolbox';
import { TopBar } from './TopBar';
import { useWakeLock } from './useWakeLock';

export function App() {
  useWakeLock(true);

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) {
        e.preventDefault();
      }
    };
    const onGesture = (e: Event) => {
      e.preventDefault();
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('gesturestart', onGesture);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('gesturestart', onGesture);
    };
  }, []);

  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-[#EBE4D6]">
      <TopBar />
      <main className="flex min-h-0 flex-1 overflow-hidden">
        <Toolbox />
        <StageCanvas />
      </main>
      <PhysicsCardModal />
      <LevelSelectModal />
      <SandboxSlotsModal />
      <PwaUpdateBanner />
      <OrientationOverlay />
    </div>
  );
}
