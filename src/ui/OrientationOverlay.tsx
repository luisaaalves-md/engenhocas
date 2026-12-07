import { RotateCw } from 'lucide-react';
import { PT } from '../i18n/pt-PT';

export function OrientationOverlay() {
  return (
    <div className="portrait-warning fixed inset-0 z-50 flex-col items-center justify-center bg-[#FBF8F1]/96 p-8 text-center backdrop-blur-xs">
      <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-amber-100 text-amber-700 shadow-sm">
        <RotateCw className="h-10 w-10" />
      </div>
      <h2 className="mt-5 text-2xl font-extrabold text-stone-900">
        {PT.orientation.title}
      </h2>
      <p className="mt-2 max-w-sm text-sm font-medium text-stone-600">
        {PT.orientation.subtitle}
      </p>
    </div>
  );
}
