import React from 'react';
import {Hand, MousePointerClick, ZoomIn} from 'lucide-react';
import {Language} from '../types/anatomy';

interface OnboardingHintProps {
  lang: Language;
  visible: boolean;
  onDismiss: () => void;
}

export const OnboardingHint: React.FC<OnboardingHintProps> = ({lang, visible, onDismiss}) => {
  if (!visible) return null;

  return (
    <div
      onClick={onDismiss}
      className="fixed top-20 left-1/2 -translate-x-1/2 z-20 px-4 py-2.5 rounded-2xl bg-slate-900/95 text-slate-100 border border-slate-700 shadow-xl flex flex-wrap items-center justify-center gap-3 text-xs cursor-pointer max-w-[92vw]"
    >
      <span className="flex items-center gap-1.5">
        <Hand className="w-3.5 h-3.5 text-teal-400" />
        {lang === 'ar' ? 'اسحب للدوران' : 'Drag to rotate'}
      </span>
      <span className="text-slate-600" aria-hidden="true">·</span>
      <span className="flex items-center gap-1.5">
        <ZoomIn className="w-3.5 h-3.5 text-teal-400" />
        {lang === 'ar' ? 'قرّب بإصبعين للتكبير' : 'Pinch to zoom'}
      </span>
      <span className="text-slate-600" aria-hidden="true">·</span>
      <span className="flex items-center gap-1.5">
        <MousePointerClick className="w-3.5 h-3.5 text-teal-400" />
        {lang === 'ar'
          ? 'انقر للشرح · نقرتين أو ضغطة مطوّلة للعزل'
          : 'Tap to inspect · Double-click or hold to isolate'}
      </span>
    </div>
  );
};
