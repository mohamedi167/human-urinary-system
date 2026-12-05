import React, {useState} from 'react';
import {Activity, ArrowRight, FlaskConical, X} from 'lucide-react';
import {
  HORMONAL_REGULATORS,
  MICTURITION_STAGES,
  NORMAL_URINE_LABS,
  SYSTEMIC_ROLES,
} from '../data/physiologyData';
import {Language} from '../types/anatomy';

interface PhysiologyModalProps {
  lang: Language;
  onClose: () => void;
  onOpenNephron3D: () => void;
}

type PhysTab = 'countercurrent' | 'hormones' | 'micturition' | 'labs';

export const PhysiologyModal: React.FC<PhysiologyModalProps> = ({
  lang,
  onClose,
  onOpenNephron3D,
}) => {
  const [tab, setTab] = useState<PhysTab>('countercurrent');
  const [bladderFill, setBladderFill] = useState<number>(35);

  const stage =
    bladderFill < 40
      ? MICTURITION_STAGES[0]
      : bladderFill < 80
      ? MICTURITION_STAGES[1]
      : MICTURITION_STAGES[2];

  const isVoiding = bladderFill >= 80;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-2 sm:p-4">
      <div className="w-full max-w-5xl max-h-[92vh] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-4 py-3 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <Activity className="w-5 h-5 text-teal-500 shrink-0" />
            <h2 className="text-base sm:text-lg font-bold truncate">
              {lang === 'ar' ? 'الفسيولوجيا الكلوية ومنعكس التبول' : 'Renal Physiology & Micturition Lab'}
            </h2>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenNephron3D();
              }}
              className="min-h-[36px] px-3 py-1.5 rounded-lg bg-teal-600 text-white text-xs font-medium flex items-center gap-1.5 hover:bg-teal-500"
            >
              <span>{lang === 'ar' ? 'مختبر النفرون 3D' : '3D Nephron Lab'}</span>
              <ArrowRight className={`w-3.5 h-3.5 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 overflow-x-auto shrink-0">
          {[
            {id: 'countercurrent', label: {en: 'Counter-Current & Roles', ar: 'المضاعف المعاكس والوظائف'}},
            {id: 'hormones', label: {en: 'RAAS, ADH, Aldosterone & ANP', ar: 'الهرمونات وضغط الدم'}},
            {id: 'micturition', label: {en: 'Micturition Reflex', ar: 'منعكس التبول التفاعلي'}},
            {id: 'labs', label: {en: 'Urine & Lab Values', ar: 'تحليل البول والقيم الطبيعية'}},
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as PhysTab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                tab === t.id
                  ? 'bg-teal-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {t.label[lang]}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto atlas-scroll p-4 sm:p-6 space-y-5">
          {tab === 'countercurrent' && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                {/* Interactive SVG Diagram of Medullary Osmotic Gradient */}
                <div className="lg:col-span-6 p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <svg viewBox="0 0 420 280" className="w-full h-auto">
                    <defs>
                      <linearGradient id="medGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#0f172a" />
                        <stop offset="50%" stopColor="#164e63" />
                        <stop offset="100%" stopColor="#083344" />
                      </linearGradient>
                    </defs>
                    <rect x="10" y="10" width="400" height="260" rx="14" fill="url(#medGrad)" />
                    <line x1="15" y1="82" x2="405" y2="82" stroke="#38bdf8" strokeDasharray="5 5" opacity="0.45" />
                    <text x="24" y="34" fill="#94a3b8" fontSize="12" fontWeight="600">
                      CORTEX · 300 mOsm/kg
                    </text>
                    <text x="24" y="104" fill="#38bdf8" fontSize="11">
                      OUTER MEDULLA · 600 mOsm/kg
                    </text>
                    <text x="24" y="248" fill="#2dd4bf" fontSize="12" fontWeight="700">
                      INNER MEDULLA · 1200 mOsm/kg
                    </text>

                    {/* Loop of Henle Hairpin */}
                    <path
                      d="M110 45 L110 215 Q110 245 145 245 Q180 245 180 215 L180 45"
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                    <path
                      d="M180 140 L180 45"
                      fill="none"
                      stroke="#2563eb"
                      strokeWidth="18"
                      strokeLinecap="round"
                    />
                    {/* Collecting Duct */}
                    <path
                      d="M310 40 L310 248"
                      fill="none"
                      stroke="#14b8a6"
                      strokeWidth="18"
                      strokeLinecap="round"
                    />
                    {/* Water arrows out of descending limb & collecting duct */}
                    <text x="52" y="155" fill="#7dd3fc" fontSize="11">H₂O →</text>
                    <text x="198" y="110" fill="#facc15" fontSize="11">→ Na⁺K⁺2Cl⁻ (NKCC2)</text>
                    <text x="330" y="150" fill="#7dd3fc" fontSize="11">← H₂O (ADH)</text>
                    <text x="235" y="220" fill="#fb923c" fontSize="11">← Urea</text>
                    <text x="133" y="232" fill="#ffffff" fontSize="11" fontWeight="700">1200</text>
                  </svg>
                </div>

                <div className="lg:col-span-6 space-y-3 text-xs sm:text-sm leading-relaxed">
                  <h3 className="text-base font-bold text-teal-600 dark:text-teal-400">
                    {lang === 'ar'
                      ? 'آلية المضاعف المعاكس وتكثيف البول'
                      : 'Counter-Current Multiplier & Vasa Recta Exchanger'}
                  </h3>
                  <p className="text-slate-700 dark:text-slate-300">
                    {lang === 'ar'
                      ? 'يضخ الفرع الصاعد السميك أيونات الصوديوم والبوتاسيوم والكلوريد (NKCC2) إلى النسيج الخلالي مع منعه خروج الماء، مما يخلق تدرجًا أسموزيًا يمتد من ٣٠٠ في القشرة إلى ١٢٠٠ ملي أسمول/كجم في عمق اللب. يخرج الماء سلبيًا من الفرع النازل، وتحفظ الأوعية المستقيمة (Vasa Recta) هذا التدرج دون جرفه.'
                      : 'The thick ascending limb actively pumps Na⁺/K⁺/2Cl⁻ into the medullary interstitium while remaining impermeable to water, establishing a vertical osmotic gradient from 300 mOsm/kg (cortex) to 1200 mOsm/kg (papilla). Water leaves the descending limb passively, and slow hairpin blood flow in the vasa recta acts as a counter-current exchanger that preserves this gradient.'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SYSTEMIC_ROLES.map((role, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800"
                  >
                    <h4 className="font-semibold text-xs sm:text-sm text-teal-600 dark:text-teal-400 mb-1">
                      {role.title[lang]}
                    </h4>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      {role.detail[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === 'hormones' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {HORMONAL_REGULATORS.map((h) => (
                <div
                  key={h.id}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-2"
                >
                  <h3 className="font-bold text-sm text-teal-600 dark:text-teal-400">
                    {h.name[lang]}
                  </h3>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    <strong>{lang === 'ar' ? 'المحفز: ' : 'Trigger: '}</strong>
                    {h.trigger[lang]}
                  </div>
                  <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {h.action[lang]}
                  </p>
                </div>
              ))}
            </div>
          )}

          {tab === 'micturition' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div className="lg:col-span-5 p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col items-center">
                <svg viewBox="0 0 260 250" className="w-full max-w-[260px]">
                  {/* Ureters entering */}
                  <path d="M72 20 Q85 55 96 76" fill="none" stroke="#eab0b4" strokeWidth="7" strokeLinecap="round" />
                  <path d="M188 20 Q175 55 164 76" fill="none" stroke="#eab0b4" strokeWidth="7" strokeLinecap="round" />

                  {/* Expanding Bladder Wall */}
                  <ellipse
                    cx="130"
                    cy="115"
                    rx={48 + (bladderFill / 100) * 32}
                    ry={38 + (bladderFill / 100) * 28}
                    fill="#9f3e4a"
                    stroke="#f3a5ac"
                    strokeWidth="4"
                  />
                  {/* Urine volume level */}
                  <ellipse
                    cx="130"
                    cy={122 + (1 - bladderFill / 100) * 14}
                    rx={36 + (bladderFill / 100) * 30}
                    ry={12 + (bladderFill / 100) * 36}
                    fill="#facc15"
                    opacity="0.72"
                  />
                  {/* Urethra + Sphincters */}
                  <rect x="122" y="165" width="16" height="65" rx="6" fill="#d8888d" />
                  {/* Internal sphincter */}
                  <circle
                    cx="130"
                    cy="176"
                    r="11"
                    fill="none"
                    stroke={isVoiding ? '#4ade80' : '#ef4444'}
                    strokeWidth="4"
                  />
                  {/* External sphincter */}
                  <circle
                    cx="130"
                    cy="204"
                    r="11"
                    fill="none"
                    stroke={isVoiding ? '#4ade80' : '#ef4444'}
                    strokeWidth="4"
                  />
                  {isVoiding && (
                    <path d="M130 165 L130 238" stroke="#facc15" strokeWidth="6" strokeDasharray="6 4" />
                  )}
                </svg>
                <div className="text-xs font-mono-tabular text-teal-400 mt-2">
                  {stage.volume} · {bladderFill}%
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span>
                      {lang === 'ar'
                        ? 'اسحب لمحاكاة امتلاء المثانة ومنعكس التبول'
                        : 'Drag Bladder Volume Timeline (Filling → Urge → Voiding)'}
                    </span>
                    <span className="font-mono-tabular">{bladderFill}%</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={100}
                    value={bladderFill}
                    onChange={(e) => setBladderFill(Number(e.target.value))}
                    className="w-full accent-teal-500"
                  />
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-2.5">
                  <h3 className="font-bold text-sm text-teal-600 dark:text-teal-400">
                    {stage.phase[lang]}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {stage.summary[lang]}
                  </p>
                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-200 dark:border-slate-700 text-[11px]">
                    <div>
                      <div className="text-slate-500">{lang === 'ar' ? 'الودي T11–L2' : 'Sympathetic'}</div>
                      <div className="font-semibold">{stage.sympathetic[lang]}</div>
                    </div>
                    <div>
                      <div className="text-slate-500">{lang === 'ar' ? 'اللاودي S2–S4' : 'Parasympathetic'}</div>
                      <div className="font-semibold">{stage.parasympathetic[lang]}</div>
                    </div>
                    <div>
                      <div className="text-slate-500">{lang === 'ar' ? 'الفرجي (إرادي)' : 'Pudendal'}</div>
                      <div className="font-semibold">{stage.pudendal[lang]}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === 'labs' && (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-start border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                    <th className="py-2.5 px-3 text-start font-semibold">
                      <span className="flex items-center gap-1.5">
                        <FlaskConical className="w-3.5 h-3.5 text-teal-500" />
                        {lang === 'ar' ? 'المقياس المخبري' : 'Parameter'}
                      </span>
                    </th>
                    <th className="py-2.5 px-3 text-start font-semibold">
                      {lang === 'ar' ? 'القيمة الطبيعية' : 'Reference Range'}
                    </th>
                    <th className="py-2.5 px-3 text-start font-semibold">
                      {lang === 'ar' ? 'الدلالة السريرية' : 'Clinical Note'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {NORMAL_URINE_LABS.map((row, idx) => (
                    <tr key={idx}>
                      <td className="py-2.5 px-3 font-medium">{row.parameter[lang]}</td>
                      <td className="py-2.5 px-3 font-mono-tabular text-teal-600 dark:text-teal-400">
                        {row.normalValue}
                      </td>
                      <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300">
                        {row.note[lang]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
