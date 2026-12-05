import React, {useState} from 'react';
import {
  Camera,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Eye,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Scan,
  Scissors,
  Sliders,
  Sparkles,
  Tag,
  X,
} from 'lucide-react';
import {GUIDED_TOUR_STOPS} from '../data/quizAndFlashcards';
import {
  Language,
  LayerId,
  LayersConfig,
  SexMode,
  ViewPreset,
} from '../types/anatomy';

interface ControlDockProps {
  lang: Language;
  sexMode: SexMode;
  layers: LayersConfig;
  isolateMode: boolean;
  xrayMode: boolean;
  showLabels: boolean;
  explodeRatio: number;
  clipRatio: number;
  tourActive: boolean;
  tourIndex: number;
  tourPlaying: boolean;
  onToggleSex: (sex: SexMode) => void;
  onSetLayerVisible: (layer: LayerId, visible: boolean) => void;
  onSetLayerOpacity: (layer: LayerId, opacity: number) => void;
  onToggleIsolate: () => void;
  onToggleXray: () => void;
  onToggleLabels: () => void;
  onSetExplode: (v: number) => void;
  onSetClip: (v: number) => void;
  onViewPreset: (preset: ViewPreset) => void;
  onStartTour: () => void;
  onStopTour: () => void;
  onToggleTourPlay: () => void;
  onTourStep: (dir: -1 | 1) => void;
}

type DockDrawer = 'none' | 'layers' | 'views' | 'tools';

export const ControlDock: React.FC<ControlDockProps> = ({
  lang,
  sexMode,
  layers,
  isolateMode,
  xrayMode,
  showLabels,
  explodeRatio,
  clipRatio,
  tourActive,
  tourIndex,
  tourPlaying,
  onToggleSex,
  onSetLayerVisible,
  onSetLayerOpacity,
  onToggleIsolate,
  onToggleXray,
  onToggleLabels,
  onSetExplode,
  onSetClip,
  onViewPreset,
  onStartTour,
  onStopTour,
  onToggleTourPlay,
  onTourStep,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [openDrawer, setOpenDrawer] = useState<DockDrawer>('none');

  const layerLabels: Record<LayerId, {en: string; ar: string}> = {
    urinary: {en: 'Urinary Organs', ar: 'الأعضاء البولية'},
    vessels: {en: 'Blood Vessels', ar: 'الأوعية الدموية'},
    skeleton: {en: 'Skeleton', ar: 'الهيكل العظمي'},
    muscles: {en: 'Muscles', ar: 'العضلات'},
    surrounding: {en: 'Surrounding Organs', ar: 'الأعضاء المجاورة'},
    nerves: {en: 'Nerves', ar: 'الأعصاب'},
  };

  const viewPresets: Array<{id: ViewPreset; label: {en: string; ar: string}}> = [
    {id: 'reset', label: {en: 'Reset', ar: 'افتراضي'}},
    {id: 'front', label: {en: 'Front', ar: 'أمامي'}},
    {id: 'back', label: {en: 'Back', ar: 'خلفي'}},
    {id: 'left', label: {en: 'Left', ar: 'أيسر'}},
    {id: 'right', label: {en: 'Right', ar: 'أيمن'}},
    {id: 'top', label: {en: 'Top', ar: 'علوي'}},
    {id: 'bottom', label: {en: 'Bottom', ar: 'سفلي'}},
  ];

  const currentTourStop = GUIDED_TOUR_STOPS[tourIndex];

  return (
    <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-20 w-[min(94vw,860px)] flex flex-col items-center pointer-events-none pb-safe">
      {/* Guided Tour Narration Card */}
      {tourActive && currentTourStop && (
        <div className="pointer-events-auto w-full max-w-xl mb-2.5 p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-teal-500/40 shadow-xl text-slate-900 dark:text-slate-100">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-xs font-semibold text-teal-600 dark:text-teal-400">
              {currentTourStop.title[lang]} ({tourIndex + 1}/{GUIDED_TOUR_STOPS.length})
            </span>
            <button
              type="button"
              onClick={onStopTour}
              aria-label="Exit Tour"
              className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300 mb-2.5">
            {currentTourStop.narration[lang]}
          </p>
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onTourStep(-1)}
              className="min-h-[36px] px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-medium flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{lang === 'ar' ? 'السابق' : 'Prev'}</span>
            </button>
            <button
              type="button"
              onClick={onToggleTourPlay}
              className="min-h-[36px] px-4 py-1 rounded-lg bg-teal-600 text-white text-xs font-medium flex items-center gap-1.5"
            >
              {tourPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{tourPlaying ? (lang === 'ar' ? 'إيقاف مؤقت' : 'Pause') : lang === 'ar' ? 'تشغيل تلقائي' : 'Auto Play'}</span>
            </button>
            <button
              type="button"
              onClick={() => onTourStep(1)}
              className="min-h-[36px] px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-medium flex items-center gap-1"
            >
              <span>{lang === 'ar' ? 'التالي' : 'Next'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Expandable Dock Sub-Panel (Layers / Views / Explode+Section Tools) */}
      {!collapsed && openDrawer !== 'none' && (
        <div className="pointer-events-auto w-full max-w-lg mb-2 p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl text-slate-900 dark:text-slate-100">
          {openDrawer === 'layers' && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span>{lang === 'ar' ? 'الطبقات والشفافية' : 'Anatomical Layers & Opacity'}</span>
                <button type="button" onClick={() => setOpenDrawer('none')}>
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(Object.keys(layerLabels) as LayerId[]).map((lid) => (
                  <div
                    key={lid}
                    className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-1.5"
                  >
                    <label className="flex items-center justify-between text-xs cursor-pointer">
                      <span className="font-medium">{layerLabels[lid][lang]}</span>
                      <input
                        type="checkbox"
                        checked={layers[lid].visible}
                        onChange={(e) => onSetLayerVisible(lid, e.target.checked)}
                        className="accent-teal-500 w-4 h-4"
                      />
                    </label>
                    <input
                      type="range"
                      min={0.1}
                      max={1}
                      step={0.05}
                      disabled={!layers[lid].visible}
                      value={layers[lid].opacity}
                      onChange={(e) => onSetLayerOpacity(lid, Number(e.target.value))}
                      className="w-full accent-teal-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {openDrawer === 'views' && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span>{lang === 'ar' ? 'زوايا العرض القياسية' : 'Camera View Presets'}</span>
                <button type="button" onClick={() => setOpenDrawer('none')}>
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {viewPresets.map((vp) => (
                  <button
                    key={vp.id}
                    type="button"
                    onClick={() => onViewPreset(vp.id)}
                    className="min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-teal-600 hover:text-white text-xs font-medium transition-colors"
                  >
                    {vp.label[lang]}
                  </button>
                ))}
              </div>
            </div>
          )}

          {openDrawer === 'tools' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span>{lang === 'ar' ? 'التفكيك والمقطع العرضي' : 'Exploded View & Cross-Section'}</span>
                <button type="button" onClick={() => setOpenDrawer('none')}>
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>{lang === 'ar' ? 'تفكيك الأجزاء (Explode)' : 'Explode Parts'}</span>
                  <span className="font-mono-tabular">{Math.round(explodeRatio * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={explodeRatio}
                  onChange={(e) => onSetExplode(Number(e.target.value))}
                  className="w-full accent-teal-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="flex items-center gap-1">
                    <Scissors className="w-3.5 h-3.5 text-teal-500" />
                    {lang === 'ar' ? 'مقطع تشريحي للكلية والمثانة' : 'Coronal Cross-Section (Kidney & Bladder)'}
                  </span>
                  <span className="font-mono-tabular">{Math.round(clipRatio * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={clipRatio}
                  onChange={(e) => onSetClip(Number(e.target.value))}
                  className="w-full accent-rose-500"
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Collapse / Expand Handle (Zen Mode) */}
      <button
        type="button"
        onClick={() => setCollapsed((c) => !c)}
        className="pointer-events-auto mb-1 px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[11px] font-medium text-slate-600 dark:text-slate-300 shadow flex items-center gap-1 hover:text-teal-500"
      >
        {collapsed ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        <span>{collapsed ? (lang === 'ar' ? 'إظهار الأدوات' : 'Controls') : lang === 'ar' ? 'إخفاء' : 'Hide'}</span>
      </button>

      {/* Main Unified Bottom Control Dock */}
      {!collapsed && (
        <div className="pointer-events-auto w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl px-2 py-1.5 flex items-center gap-1 overflow-x-auto atlas-scroll">
          {/* Male / Female Switch */}
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-xl p-0.5 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSex('male')}
              className={`min-h-[38px] px-2.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                sexMode === 'male' ? 'bg-teal-600 text-white' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {lang === 'ar' ? 'ذكر' : 'Male'}
            </button>
            <button
              type="button"
              onClick={() => onToggleSex('female')}
              className={`min-h-[38px] px-2.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                sexMode === 'female' ? 'bg-rose-600 text-white' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {lang === 'ar' ? 'أنثى' : 'Female'}
            </button>
          </div>

          <div className="w-px h-6 bg-slate-200 dark:bg-slate-700 shrink-0 mx-0.5" />

          <button
            type="button"
            onClick={() => setOpenDrawer((d) => (d === 'layers' ? 'none' : 'layers'))}
            className={`min-h-[40px] px-2.5 rounded-xl text-xs font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              openDrawer === 'layers' ? 'bg-teal-600 text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>{lang === 'ar' ? 'الطبقات' : 'Layers'}</span>
          </button>

          <button
            type="button"
            onClick={() => setOpenDrawer((d) => (d === 'views' ? 'none' : 'views'))}
            className={`min-h-[40px] px-2.5 rounded-xl text-xs font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              openDrawer === 'views' ? 'bg-teal-600 text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Camera className="w-4 h-4" />
            <span>{lang === 'ar' ? 'الزوايا' : 'Views'}</span>
          </button>

          <button
            type="button"
            onClick={() => setOpenDrawer((d) => (d === 'tools' ? 'none' : 'tools'))}
            className={`min-h-[40px] px-2.5 rounded-xl text-xs font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              openDrawer === 'tools' || explodeRatio > 0 || clipRatio > 0
                ? 'bg-teal-600 text-white'
                : 'hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Sliders className="w-4 h-4" />
            <span>{lang === 'ar' ? 'تفكيك/قطع' : 'Section'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleLabels}
            className={`min-h-[40px] px-2.5 rounded-xl text-xs font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              showLabels ? 'bg-teal-600/15 text-teal-600 dark:text-teal-400' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Tag className="w-4 h-4" />
            <span>{lang === 'ar' ? 'التسميات' : 'Labels'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleXray}
            className={`min-h-[40px] px-2.5 rounded-xl text-xs font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              xrayMode ? 'bg-sky-600 text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Scan className="w-4 h-4" />
            <span>{lang === 'ar' ? 'أشعة X' : 'X-Ray'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleIsolate}
            className={`min-h-[40px] px-2.5 rounded-xl text-xs font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              isolateMode ? 'bg-teal-600 text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Eye className="w-4 h-4" />
            <span>{lang === 'ar' ? 'عزل' : 'Isolate'}</span>
          </button>

          <button
            type="button"
            onClick={tourActive ? onStopTour : onStartTour}
            className={`min-h-[40px] px-2.5 rounded-xl text-xs font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              tourActive ? 'bg-teal-600 text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>{lang === 'ar' ? 'جولة موجهة' : 'Tour'}</span>
          </button>

          <button
            type="button"
            onClick={() => onViewPreset('reset')}
            title={lang === 'ar' ? 'إعادة ضبط الكاميرا' : 'Reset Camera'}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
