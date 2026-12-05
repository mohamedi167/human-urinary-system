import React, {useState} from 'react';
import {Microscope, X} from 'lucide-react';
import {HISTOLOGY_SLIDES} from '../data/histologyData';
import {Language} from '../types/anatomy';

interface HistologyModalProps {
  lang: Language;
  initialSlideId?: string;
  onClose: () => void;
}

export const HistologyModal: React.FC<HistologyModalProps> = ({
  lang,
  initialSlideId,
  onClose,
}) => {
  const [slideId, setSlideId] = useState(initialSlideId || HISTOLOGY_SLIDES[0].id);
  const slide = HISTOLOGY_SLIDES.find((s) => s.id === slideId) ?? HISTOLOGY_SLIDES[0];
  const [activeLayerId, setActiveLayerId] = useState<string>(slide.layers[0].id);

  const handleSelectSlide = (id: string) => {
    setSlideId(id);
    const next = HISTOLOGY_SLIDES.find((s) => s.id === id);
    if (next) setActiveLayerId(next.layers[0].id);
  };

  const renderHistologySVG = () => {
    if (slide.id === 'cortex') {
      return (
        <svg viewBox="0 0 360 260" className="w-full h-auto rounded-xl bg-[#fdf2f8]">
          {/* PCT profiles */}
          {[
            [65, 55],
            [290, 62],
            [70, 200],
            [295, 195],
          ].map(([cx, cy], i) => (
            <g
              key={i}
              onClick={() => setActiveLayerId('pct_hist')}
              className="cursor-pointer"
            >
              <circle
                cx={cx}
                cy={cy}
                r="34"
                fill="#f9a8d4"
                stroke={activeLayerId === 'pct_hist' ? '#d97706' : '#be185d'}
                strokeWidth={activeLayerId === 'pct_hist' ? 4 : 2}
              />
              <circle cx={cx} cy={cy} r="10" fill="#fce7f3" stroke="#db2777" strokeDasharray="3 2" />
            </g>
          ))}
          {/* DCT profiles */}
          {[
            [175, 42],
            [180, 222],
          ].map(([cx, cy], i) => (
            <g
              key={i}
              onClick={() => setActiveLayerId('dct_hist')}
              className="cursor-pointer"
            >
              <circle
                cx={cx}
                cy={cy}
                r="26"
                fill="#ddd6fe"
                stroke={activeLayerId === 'dct_hist' ? '#7c3aed' : '#6d28d9'}
                strokeWidth={activeLayerId === 'dct_hist' ? 4 : 2}
              />
              <circle cx={cx} cy={cy} r="14" fill="#ffffff" />
            </g>
          ))}
          {/* Central Renal Corpuscle */}
          <g onClick={() => setActiveLayerId('corpuscle')} className="cursor-pointer">
            <circle
              cx="180"
              cy="132"
              r="56"
              fill="#ffffff"
              stroke={activeLayerId === 'corpuscle' ? '#e11d48' : '#9d174d'}
              strokeWidth={activeLayerId === 'corpuscle' ? 4 : 2.5}
            />
            <circle cx="180" cy="132" r="38" fill="#fb7185" opacity="0.85" />
            <path d="M155 130 Q180 105 205 130 Q180 155 155 130" fill="#be123c" opacity="0.6" />
          </g>
        </svg>
      );
    }

    if (slide.id === 'medulla') {
      return (
        <svg viewBox="0 0 360 260" className="w-full h-auto rounded-xl bg-[#f8fafc]">
          {/* Collecting Ducts */}
          <g onClick={() => setActiveLayerId('cd_hist')} className="cursor-pointer">
            <rect
              x="45"
              y="20"
              width="58"
              height="220"
              rx="10"
              fill="#ccfbf1"
              stroke={activeLayerId === 'cd_hist' ? '#0d9488' : '#5eead4'}
              strokeWidth={activeLayerId === 'cd_hist' ? 4 : 2}
            />
            <rect x="64" y="20" width="20" height="220" fill="#ffffff" />
          </g>
          {/* Thin Limb of Henle */}
          <g onClick={() => setActiveLayerId('thin_henle')} className="cursor-pointer">
            <rect
              x="148"
              y="20"
              width="36"
              height="220"
              rx="8"
              fill="#e0f2fe"
              stroke={activeLayerId === 'thin_henle' ? '#0284c7' : '#7dd3fc'}
              strokeWidth={activeLayerId === 'thin_henle' ? 4 : 2}
            />
            <rect x="157" y="20" width="18" height="220" fill="#ffffff" />
          </g>
          {/* Vasa Recta */}
          <g onClick={() => setActiveLayerId('vasa_recta')} className="cursor-pointer">
            <rect
              x="235"
              y="20"
              width="42"
              height="220"
              rx="10"
              fill="#fee2e2"
              stroke={activeLayerId === 'vasa_recta' ? '#dc2626' : '#fca5a5'}
              strokeWidth={activeLayerId === 'vasa_recta' ? 4 : 2}
            />
            {[50, 95, 140, 185].map((y) => (
              <circle key={y} cx="256" cy={y} r="8" fill="#dc2626" />
            ))}
          </g>
        </svg>
      );
    }

    if (slide.id === 'glomerulus') {
      return (
        <svg viewBox="0 0 360 260" className="w-full h-auto rounded-xl bg-slate-950">
          {/* Fenestrated Endothelium */}
          <g onClick={() => setActiveLayerId('fenestrated_endo')} className="cursor-pointer">
            <rect x="20" y="180" width="320" height="45" fill="#7f1d1d" rx="8" />
            {[45, 95, 145, 195, 245, 295].map((x) => (
              <rect key={x} x={x} y="168" width="32" height="16" rx="4" fill="#ef4444" />
            ))}
          </g>
          {/* Glomerular Basement Membrane (GBM) */}
          <g onClick={() => setActiveLayerId('gbm')} className="cursor-pointer">
            <rect
              x="20"
              y="128"
              width="320"
              height="32"
              fill="#eab308"
              opacity="0.85"
              stroke={activeLayerId === 'gbm' ? '#ffffff' : 'none'}
              strokeWidth="3"
            />
            <text x="145" y="149" fill="#0f172a" fontSize="12" fontWeight="700">
              GBM (− Charge)
            </text>
          </g>
          {/* Podocyte Foot Processes */}
          <g onClick={() => setActiveLayerId('podocytes')} className="cursor-pointer">
            {[40, 100, 160, 220, 280].map((x) => (
              <rect
                key={x}
                x={x}
                y="80"
                width="36"
                height="44"
                rx="8"
                fill="#10b981"
                stroke={activeLayerId === 'podocytes' ? '#ffffff' : '#065f46'}
                strokeWidth={activeLayerId === 'podocytes' ? 3 : 1}
              />
            ))}
            <path d="M55 45 Q180 20 305 45" fill="none" stroke="#34d399" strokeWidth="14" strokeLinecap="round" />
          </g>
        </svg>
      );
    }

    // Ureter or Bladder wall
    return (
      <svg viewBox="0 0 360 260" className="w-full h-auto rounded-xl bg-[#fff1f2]">
        {/* Adventitia / Serosa */}
        <rect
          x="18"
          y="16"
          width="324"
          height="228"
          rx="28"
          fill="#cbd5e1"
          onClick={() => setActiveLayerId(slide.layers[3].id)}
          className="cursor-pointer"
        />
        {/* Muscularis / Detrusor */}
        <rect
          x="38"
          y="36"
          width="284"
          height="188"
          rx="24"
          fill="#e11d48"
          onClick={() => setActiveLayerId(slide.layers[2].id)}
          className="cursor-pointer"
        />
        {/* Lamina Propria */}
        <rect
          x="64"
          y="60"
          width="232"
          height="140"
          rx="20"
          fill="#fde68a"
          onClick={() => setActiveLayerId(slide.layers[1].id)}
          className="cursor-pointer"
        />
        {/* Urothelium / Stellate lumen */}
        <path
          d={
            slide.id === 'ureter'
              ? 'M180 80 L198 112 L235 108 L210 135 L230 172 L185 155 L140 175 L155 135 L125 108 L164 112 Z'
              : 'M95 85 Q180 72 265 85 Q275 130 265 175 Q180 188 95 175 Q85 130 95 85 Z'
          }
          fill="#ffffff"
          stroke="#db2777"
          strokeWidth="12"
          onClick={() => setActiveLayerId(slide.layers[0].id)}
          className="cursor-pointer"
        />
      </svg>
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-2 sm:p-4">
      <div className="w-full max-w-4xl max-h-[92vh] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 flex flex-col overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between gap-4 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Microscope className="w-5 h-5 text-teal-500" />
            <h2 className="text-base sm:text-lg font-bold">
              {lang === 'ar' ? 'أطلس الأنسجة المجهرية (Histology)' : 'Interactive Urinary Histology Atlas'}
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

        {/* Slide Picker */}
        <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 overflow-x-auto shrink-0">
          {HISTOLOGY_SLIDES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => handleSelectSlide(s.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                slide.id === s.id
                  ? 'bg-teal-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {s.title[lang].split('(')[0].trim()}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto atlas-scroll p-4 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          <div className="md:col-span-6 space-y-2">
            {renderHistologySVG()}
            <div className="flex items-center justify-between text-[11px] text-slate-500">
              <span>{lang === 'ar' ? 'انقر على أي طبقة في الرسم' : 'Tap any tissue layer in diagram'}</span>
              <span className="font-mono-tabular">{slide.magnification}</span>
            </div>
          </div>

          <div className="md:col-span-6 space-y-3">
            <div>
              <h3 className="font-bold text-sm sm:text-base">{slide.title[lang]}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{slide.subtitle[lang]}</p>
            </div>

            <div className="space-y-2">
              {slide.layers.map((layer) => {
                const active = activeLayerId === layer.id;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setActiveLayerId(layer.id)}
                    className={`w-full text-start p-3 rounded-xl border transition-colors ${
                      active
                        ? 'bg-teal-600/10 border-teal-500'
                        : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-semibold text-xs">
                      <span
                        className="w-3 h-3 rounded-full shrink-0"
                        style={{backgroundColor: layer.color}}
                      />
                      <span>{layer.label[lang]}</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                      {layer.description[lang]}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
