import React from 'react';
import {ChevronRight, X} from 'lucide-react';
import {ANATOMY_STRUCTURES} from '../data/anatomyData';
import {Language, LayerId, SexMode} from '../types/anatomy';

interface PartsDrawerProps {
  lang: Language;
  open: boolean;
  sexMode: SexMode;
  selectedId: string | null;
  onSelect: (id: string) => void;
  onClose: () => void;
}

const LAYER_ORDER: LayerId[] = [
  'urinary',
  'vessels',
  'skeleton',
  'muscles',
  'surrounding',
  'nerves',
];

const LAYER_TITLES: Record<LayerId, {en: string; ar: string}> = {
  urinary: {en: 'Urinary System & Pelvic Organs', ar: 'الجهاز البولي والأعضاء الحوضية'},
  vessels: {en: 'Renal & Systemic Vasculature', ar: 'الأوعية الدموية الكلوية والجهازية'},
  skeleton: {en: 'Skeletal Landmarks', ar: 'المعالم العظمية'},
  muscles: {en: 'Posterior Muscular Bed', ar: 'العضلات الخلفية والحجاب الحاجز'},
  surrounding: {en: 'Surrounding Visceral Context', ar: 'الأعضاء المجاورة'},
  nerves: {en: 'Autonomic & Somatic Innervation', ar: 'الأعصاب والضفائر'},
};

export const PartsDrawer: React.FC<PartsDrawerProps> = ({
  lang,
  open,
  sexMode,
  selectedId,
  onSelect,
  onClose,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 flex">
      <div
        className="fixed inset-0 bg-black/50"
        onClick={onClose}
        aria-hidden="true"
      />
      <nav
        aria-label={lang === 'ar' ? 'قائمة الأعضاء والتشريح' : 'Anatomy Parts List'}
        className={`relative z-50 w-[min(86vw,340px)] h-full bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border-slate-200 dark:border-slate-800 flex flex-col shadow-2xl ${
          lang === 'ar' ? 'ms-auto border-s' : 'me-auto border-e'
        }`}
      >
        <div className="flex items-center justify-between px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <h2 className="font-semibold text-sm">
            {lang === 'ar' ? 'الأجهزة والأعضاء التشريحية' : 'Systems & Parts Index'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto atlas-scroll p-3 space-y-4">
          {LAYER_ORDER.map((lid) => {
            const items = ANATOMY_STRUCTURES.filter(
              (s) => s.layer === lid && (!s.sexSpecific || s.sexSpecific === sexMode),
            );
            if (!items.length) return null;
            return (
              <div key={lid} className="space-y-1">
                <div className="px-2 text-[11px] font-semibold text-teal-600 dark:text-teal-400">
                  {LAYER_TITLES[lid][lang]}
                </div>
                {items.map((item) => {
                  const active = selectedId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onSelect(item.id);
                        onClose();
                      }}
                      className={`w-full min-h-[44px] px-3 py-2 rounded-xl text-start flex items-center justify-between gap-2 transition-colors border ${
                        active
                          ? 'bg-teal-600 text-white border-teal-500'
                          : 'bg-slate-50 dark:bg-slate-800/50 border-transparent hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold truncate">{item.name[lang]}</div>
                        <div
                          className={`text-[11px] italic truncate ${
                            active ? 'text-teal-100' : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {item.latinTerm}
                        </div>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 shrink-0 ${lang === 'ar' ? 'rotate-180' : ''}`}
                      />
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
