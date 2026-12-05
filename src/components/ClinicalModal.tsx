import React, {useState} from 'react';
import {AlertTriangle, Crosshair, GitCompare, Stethoscope, X} from 'lucide-react';
import {CLINICAL_CASES, COMPARE_CONDITIONS} from '../data/clinicalData';
import {PROJECT_INFO} from '../data/projectInfo';
import {ClinicalVisualOverlay, Language} from '../types/anatomy';

interface ClinicalModalProps {
  lang: Language;
  onHighlightIn3D: (structureId: string, overlay?: ClinicalVisualOverlay) => void;
  onClose: () => void;
}

export const ClinicalModal: React.FC<ClinicalModalProps> = ({
  lang,
  onHighlightIn3D,
  onClose,
}) => {
  const [mode, setMode] = useState<'cases' | 'compare'>('cases');
  const [compareRight, setCompareRight] = useState<'hydronephrosis' | 'pkd'>('hydronephrosis');

  const normalCond = COMPARE_CONDITIONS[0];
  const pathCond = COMPARE_CONDITIONS.find((c) => c.id === compareRight) ?? COMPARE_CONDITIONS[1];

  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-2 sm:p-4">
      <div className="w-full max-w-5xl max-h-[92vh] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Stethoscope className="w-5 h-5 text-rose-500" />
            <h2 className="text-base sm:text-lg font-bold">
              {lang === 'ar' ? 'الركن السريري والمقارنة المرضية' : 'Clinical Corner & Pathology Compare'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Switch */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <button
            type="button"
            onClick={() => setMode('cases')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
              mode === 'cases'
                ? 'bg-teal-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            {lang === 'ar' ? 'الحالات السريرية (١٥ حالة)' : 'Clinical Cases (15)'}
          </button>
          <button
            type="button"
            onClick={() => setMode('compare')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 ${
              mode === 'compare'
                ? 'bg-teal-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            <GitCompare className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'مقارنة: سليم مقابل مرضي' : 'Compare: Normal vs Pathology'}</span>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto atlas-scroll p-4 sm:p-5 space-y-4">
          {/* Disclaimer */}
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-2.5 text-xs text-amber-800 dark:text-amber-200">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{PROJECT_INFO.disclaimer[lang]}</span>
          </div>

          {mode === 'cases' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {CLINICAL_CASES.map((c) => (
                <div
                  key={c.id}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="text-[11px] font-medium text-rose-600 dark:text-rose-400">
                      {c.category[lang]}
                    </div>
                    <h3 className="font-bold text-sm">{c.title[lang]}</h3>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      {c.summary[lang]}
                    </p>
                    <div className="text-[11px] text-slate-600 dark:text-slate-400 space-y-1 pt-1 border-t border-slate-200 dark:border-slate-700/70">
                      <div>
                        <strong className="text-slate-800 dark:text-slate-200">
                          {lang === 'ar' ? 'الأعراض: ' : 'Key Signs: '}
                        </strong>
                        {c.keySigns[lang]}
                      </div>
                      <div>
                        <strong className="text-slate-800 dark:text-slate-200">
                          {lang === 'ar' ? 'التشخيص والعلاج: ' : 'Management: '}
                        </strong>
                        {c.managementOverview[lang]}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onHighlightIn3D(c.affectedStructureId, c.visualOverlay || 'none');
                      onClose();
                    }}
                    className="min-h-[38px] w-full px-3 py-1.5 rounded-lg bg-teal-600 text-white text-xs font-medium flex items-center justify-center gap-1.5 hover:bg-teal-500 transition-colors"
                  >
                    <Crosshair className="w-3.5 h-3.5" />
                    <span>{lang === 'ar' ? 'تحديد الموقع في المجسم 3D' : 'Highlight Affected Area in 3D'}</span>
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-semibold">
                  {lang === 'ar' ? 'اختر الحالة المرضية للمقارنة:' : 'Select Pathology to Compare:'}
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setCompareRight('hydronephrosis')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                      compareRight === 'hydronephrosis'
                        ? 'bg-sky-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800'
                    }`}
                  >
                    {lang === 'ar' ? 'استسقاء الكلية' : 'Hydronephrosis'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCompareRight('pkd')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                      compareRight === 'pkd'
                        ? 'bg-amber-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800'
                    }`}
                  >
                    {lang === 'ar' ? 'تكيس الكلى (PKD)' : 'Polycystic Kidney (PKD)'}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[normalCond, pathCond].map((cond) => (
                  <div
                    key={cond.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3"
                  >
                    <div className="flex justify-center bg-slate-950 rounded-xl p-4">
                      <svg viewBox="0 0 200 220" className="w-40 h-44">
                        <path
                          d={
                            cond.id === 'pkd'
                              ? 'M95 16 C40 16 14 60 14 110 C14 160 40 204 95 204 C122 204 134 182 134 152 C134 128 118 124 118 110 C118 96 134 92 134 68 C134 38 122 16 95 16 Z'
                              : 'M95 28 C52 28 30 65 30 110 C30 155 52 192 95 192 C116 192 126 174 126 150 C126 130 112 126 112 110 C112 94 126 90 126 70 C126 46 116 28 95 28 Z'
                          }
                          fill="#8e2c38"
                          stroke="#f3a5ac"
                          strokeWidth="3"
                        />
                        {/* Pelvis / Calyces */}
                        <ellipse
                          cx="98"
                          cy="110"
                          rx={cond.id === 'hydronephrosis' ? 38 : 16}
                          ry={cond.id === 'hydronephrosis' ? 48 : 26}
                          fill={cond.id === 'hydronephrosis' ? '#38bdf8' : '#e5b8b4'}
                          opacity={cond.id === 'hydronephrosis' ? 0.8 : 0.9}
                        />
                        {cond.id === 'pkd' && (
                          <>
                            <circle cx="58" cy="68" r="16" fill="#facc15" opacity="0.82" />
                            <circle cx="48" cy="118" r="20" fill="#eab308" opacity="0.85" />
                            <circle cx="72" cy="156" r="17" fill="#facc15" opacity="0.8" />
                            <circle cx="96" cy="54" r="14" fill="#fde047" opacity="0.85" />
                            <circle cx="104" cy="168" r="13" fill="#eab308" opacity="0.8" />
                          </>
                        )}
                      </svg>
                    </div>

                    <div>
                      <h3 className="font-bold text-sm">{cond.title[lang]}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{cond.subtitle[lang]}</p>
                    </div>
                    <div className="text-xs space-y-1 pt-2 border-t border-slate-200 dark:border-slate-700">
                      <div>
                        <strong>{lang === 'ar' ? 'سُمك القشرة: ' : 'Cortex: '}</strong>
                        {cond.cortexThickness[lang]}
                      </div>
                      <div>
                        <strong>{lang === 'ar' ? 'معدل GFR المتوقع: ' : 'Est. GFR: '}</strong>
                        <span className="font-mono-tabular">{cond.gfrEstimate}</span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-300 pt-1">{cond.keyFindings[lang]}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
