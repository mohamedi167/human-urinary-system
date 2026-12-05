import React, {useState} from 'react';
import {Check, Copy, Eye, Microscope, Ruler, X} from 'lucide-react';
import {ANATOMY_MAP} from '../data/anatomyData';
import {PROJECT_INFO} from '../data/projectInfo';
import {AnatomyStructure, Language} from '../types/anatomy';

interface InfoSheetProps {
  lang: Language;
  structure: AnatomyStructure | null;
  isolateMode: boolean;
  onToggleIsolate: () => void;
  onOpenNephron: () => void;
  onOpenHistology: (slideId?: string) => void;
  onSelectStructure: (id: string) => void;
  onClose: () => void;
}

type InfoTab = 'overview' | 'structure' | 'supply' | 'function' | 'clinical' | 'histology';

export const InfoSheet: React.FC<InfoSheetProps> = ({
  lang,
  structure,
  isolateMode,
  onToggleIsolate,
  onOpenNephron,
  onOpenHistology,
  onSelectStructure,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<InfoTab>('overview');
  const [copied, setCopied] = useState(false);

  if (!structure) return null;

  const parent = structure.parentId ? ANATOMY_MAP[structure.parentId] : null;

  const tabs: Array<{id: InfoTab; label: {en: string; ar: string}}> = [
    {id: 'overview', label: {en: 'Overview', ar: 'نظرة عامة'}},
    {id: 'structure', label: {en: 'Structure', ar: 'البنية'}},
    {id: 'supply', label: {en: 'Blood & Nerve', ar: 'التروية والأعصاب'}},
    {id: 'function', label: {en: 'Function', ar: 'الوظيفة'}},
    {id: 'clinical', label: {en: 'Clinical', ar: 'سريريًا'}},
    {id: 'histology', label: {en: 'Histology', ar: 'الأنسجة'}},
  ];

  const handleCopyDeepLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}#${structure.id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.hash = structure.id;
    }
  };

  return (
    <aside
      aria-label={structure.name[lang]}
      className={`fixed z-30 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col
        bottom-0 left-0 right-0 max-h-[62vh] rounded-t-3xl border-t
        md:top-16 md:bottom-20 md:w-[390px] md:max-h-none md:rounded-2xl md:border
        ${lang === 'ar' ? 'md:left-4 md:right-auto' : 'md:right-4 md:left-auto'}`}
    >
      {/* Mobile Drag Handle */}
      <div className="md:hidden w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-700 mx-auto mt-2.5 mb-1 shrink-0" />

      {/* Header + Breadcrumbs */}
      <div className="px-4 pt-2.5 pb-3 border-b border-slate-200 dark:border-slate-800 shrink-0">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400 mb-1">
          <div className="flex items-center gap-1.5 truncate">
            <span>{lang === 'ar' ? 'الجهاز البولي' : 'Urinary System'}</span>
            <span aria-hidden="true">/</span>
            {parent && (
              <>
                <button
                  type="button"
                  onClick={() => onSelectStructure(parent.id)}
                  className="hover:text-teal-500 underline-offset-2 hover:underline"
                >
                  {parent.name[lang]}
                </button>
                <span aria-hidden="true">/</span>
              </>
            )}
            <span className="text-teal-600 dark:text-teal-400 font-medium truncate">
              {structure.latinTerm}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
            className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <h2 className="text-base sm:text-lg font-bold leading-snug">{structure.name[lang]}</h2>

        {/* Quick Actions */}
        <div className="flex flex-wrap items-center gap-2 mt-2.5">
          <button
            type="button"
            onClick={onToggleIsolate}
            className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-medium flex items-center gap-1.5 border transition-colors ${
              isolateMode
                ? 'bg-teal-600 text-white border-teal-500'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-teal-500'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? (isolateMode ? 'إظهار الكل' : 'عزل العضو') : isolateMode ? 'Show All' : 'Isolate'}</span>
          </button>

          {structure.id === 'nephron' && (
            <button
              type="button"
              onClick={onOpenNephron}
              className="min-h-[36px] px-3 py-1 rounded-lg text-xs font-medium bg-sky-600 text-white hover:bg-sky-500 transition-colors"
            >
              {lang === 'ar' ? 'فتح مختبر النفرون 3D' : 'Open 3D Nephron Lab'}
            </button>
          )}

          {structure.histologyId && (
            <button
              type="button"
              onClick={() => onOpenHistology(structure.histologyId)}
              className="min-h-[36px] px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-teal-500 flex items-center gap-1.5"
            >
              <Microscope className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'شريحة الأنسجة' : 'Histology'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleCopyDeepLink}
            className="min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-teal-500 flex items-center gap-1"
            title={lang === 'ar' ? 'نسخ رابط مباشر لهذا الجزء' : 'Copy direct QR link'}
          >
            {copied ? <Check className="w-3.5 h-3.5 text-teal-500" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? (lang === 'ar' ? 'تم النسخ' : 'Copied') : lang === 'ar' ? 'رابط' : 'Link'}</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 px-3 py-2 border-b border-slate-200 dark:border-slate-800 overflow-x-auto atlas-scroll shrink-0">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              activeTab === tab.id
                ? 'bg-teal-600 text-white'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {tab.label[lang]}
          </button>
        ))}
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto atlas-scroll p-4 space-y-3.5 text-xs sm:text-[13px] leading-relaxed">
        {activeTab === 'overview' && (
          <>
            <p className="text-slate-700 dark:text-slate-200">{structure.shortDesc[lang]}</p>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-2">
              <div>
                <span className="font-semibold text-teal-600 dark:text-teal-400">
                  {lang === 'ar' ? 'الموقع التشريحي: ' : 'Location: '}
                </span>
                <span className="text-slate-700 dark:text-slate-300">{structure.location[lang]}</span>
              </div>
              <div>
                <span className="font-semibold text-teal-600 dark:text-teal-400">
                  {lang === 'ar' ? 'الأبعاد والحجم: ' : 'Dimensions: '}
                </span>
                <span className="text-slate-700 dark:text-slate-300">{structure.dimensions[lang]}</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-start gap-2.5">
              <Ruler className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-sky-700 dark:text-sky-300">
                  {lang === 'ar' ? 'مقارنة الحجم الواقعي' : 'Real-World Scale Reference'}
                </div>
                <div className="text-slate-700 dark:text-slate-300 mt-0.5">
                  {structure.scaleComparison[lang]}
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'structure' && (
          <>
            <div>
              <h4 className="font-semibold text-teal-600 dark:text-teal-400 mb-1">
                {lang === 'ar' ? 'الشكل والتركيب' : 'Shape & Morphology'}
              </h4>
              <p className="text-slate-700 dark:text-slate-300">{structure.shape[lang]}</p>
            </div>
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
              <h4 className="font-semibold text-teal-600 dark:text-teal-400 mb-1">
                {lang === 'ar' ? 'المجاورات التشريحية' : 'Anatomical Relations'}
              </h4>
              <p className="text-slate-700 dark:text-slate-300">{structure.relations[lang]}</p>
            </div>
          </>
        )}

        {activeTab === 'supply' && (
          <div className="space-y-3">
            <div>
              <h4 className="font-semibold text-rose-600 dark:text-rose-400 mb-0.5">
                {lang === 'ar' ? 'الإمداد الشرياني' : 'Arterial Blood Supply'}
              </h4>
              <p className="text-slate-700 dark:text-slate-300">{structure.bloodSupply[lang]}</p>
            </div>
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
              <h4 className="font-semibold text-sky-600 dark:text-sky-400 mb-0.5">
                {lang === 'ar' ? 'التصريف الوريدي' : 'Venous Drainage'}
              </h4>
              <p className="text-slate-700 dark:text-slate-300">{structure.venousDrainage[lang]}</p>
            </div>
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
              <h4 className="font-semibold text-emerald-600 dark:text-emerald-400 mb-0.5">
                {lang === 'ar' ? 'التصريف اللمفاوي' : 'Lymphatic Drainage'}
              </h4>
              <p className="text-slate-700 dark:text-slate-300">{structure.lymphaticDrainage[lang]}</p>
            </div>
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
              <h4 className="font-semibold text-amber-600 dark:text-amber-400 mb-0.5">
                {lang === 'ar' ? 'التعصيب (الإمداد العصبي)' : 'Nerve Supply'}
              </h4>
              <p className="text-slate-700 dark:text-slate-300">{structure.nerveSupply[lang]}</p>
            </div>
          </div>
        )}

        {activeTab === 'function' && (
          <div className="space-y-3">
            <h4 className="font-semibold text-teal-600 dark:text-teal-400">
              {lang === 'ar' ? 'الدور الفسيولوجي' : 'Physiological Function'}
            </h4>
            <p className="text-slate-700 dark:text-slate-300">{structure.function[lang]}</p>
            {(structure.id === 'kidney_right' ||
              structure.id === 'kidney_left' ||
              structure.id === 'nephron') && (
              <button
                type="button"
                onClick={onOpenNephron}
                className="w-full py-2.5 px-4 rounded-xl bg-teal-600 text-white font-medium text-xs hover:bg-teal-500 transition-colors"
              >
                {lang === 'ar'
                  ? 'انتقل إلى محاكاة النفرون وتكوين البول'
                  : 'Launch Interactive 3D Nephron Simulation'}
              </button>
            )}
          </div>
        )}

        {activeTab === 'clinical' && (
          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 space-y-2">
            <h4 className="font-semibold text-amber-700 dark:text-amber-300">
              {lang === 'ar' ? 'ملاحظة سريرية هامة' : 'Clinical Correlation'}
            </h4>
            <p className="text-slate-800 dark:text-slate-200">{structure.clinicalNote[lang]}</p>
          </div>
        )}

        {activeTab === 'histology' && (
          <div className="space-y-3">
            <p className="text-slate-600 dark:text-slate-300">
              {lang === 'ar'
                ? 'استعرض المقاطع المجهرية الموضحة بالطبقات والصبغات الخاصة بهذا العضو.'
                : 'Inspect labeled microscopic cross-sections and tissue layers for this structure.'}
            </p>
            <button
              type="button"
              onClick={() => onOpenHistology(structure.histologyId)}
              className="w-full py-2.5 px-4 rounded-xl bg-teal-600 text-white font-medium text-xs hover:bg-teal-500 transition-colors flex items-center justify-center gap-2"
            >
              <Microscope className="w-4 h-4" />
              <span>
                {lang === 'ar' ? 'عرض الشريحة النسيجية التفاعلية' : 'Open Interactive Histology View'}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Info Sheet Footer with Team & University Credit */}
      <div className="px-4 py-2 border-t border-slate-200 dark:border-slate-800 text-[10px] text-slate-500 dark:text-slate-400 shrink-0 leading-tight">
        <div>
          {PROJECT_INFO.university[lang]} · {PROJECT_INFO.faculty[lang]} · {PROJECT_INFO.department[lang]}
        </div>
        <div className="truncate mt-0.5">
          {PROJECT_INFO.teamMembers
            .map((m) => (lang === 'ar' ? m.nameAr : m.nameEn))
            .join(' · ')}
        </div>
      </div>
    </aside>
  );
};
