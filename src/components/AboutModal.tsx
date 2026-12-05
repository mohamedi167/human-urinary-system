import React, {useRef} from 'react';
import {BookOpen, GraduationCap, Heart, Upload, Users, X} from 'lucide-react';
import {PROJECT_INFO} from '../data/projectInfo';
import {Language} from '../types/anatomy';

interface AboutModalProps {
  lang: Language;
  onUploadGlb: (url: string) => void;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({lang, onUploadGlb, onClose}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const blobUrl = URL.createObjectURL(file);
    onUploadGlb(blobUrl);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-2 sm:p-4">
      <div className="w-full max-w-4xl max-h-[92vh] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-teal-500" />
            <h2 className="text-base sm:text-lg font-bold">
              {lang === 'ar' ? 'عن المشروع وفريق العمل' : 'About the Project & Team'}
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

        {/* Content */}
        <div className="flex-1 overflow-y-auto atlas-scroll p-4 sm:p-6 space-y-6">
          {/* University & Department Ownership Header */}
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="text-xs font-semibold text-teal-600 dark:text-teal-400">
              {PROJECT_INFO.university[lang]} · {PROJECT_INFO.faculty[lang]} · {PROJECT_INFO.department[lang]}
            </div>
            <h3 className="text-lg sm:text-xl font-bold">{PROJECT_INFO.projectTitle[lang]}</h3>
            <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1 pt-1">
              <div>{PROJECT_INFO.courseName[lang]}</div>
              <div>{PROJECT_INFO.supervisor[lang]}</div>
              <div>{PROJECT_INFO.academicYear[lang]}</div>
            </div>
          </div>

          {/* Student Team Cards (Exact 8 Names in Arabic & English) */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold">
              <Users className="w-4 h-4 text-teal-500" />
              <span>{lang === 'ar' ? 'فريق طلاب قسم الرعاية الصحية' : 'Healthcare Department Student Team'}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {PROJECT_INFO.teamMembers.map((member) => (
                <div
                  key={member.id}
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-1"
                >
                  <div className="text-[11px] font-mono-tabular text-teal-600 dark:text-teal-400">
                    0{member.id}
                  </div>
                  <div className="text-sm font-bold" dir="rtl">
                    {member.nameAr}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300" dir="ltr">
                    {member.nameEn}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Warm Thank-You Section */}
          <div className="p-5 rounded-2xl bg-teal-500/10 border border-teal-500/25 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-teal-700 dark:text-teal-300">
              <Heart className="w-4 h-4 text-rose-500" />
              <span>{PROJECT_INFO.thankYou.title[lang]}</span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              {PROJECT_INFO.thankYou.body[lang]}
            </p>
            <p className="text-xs font-semibold text-teal-700 dark:text-teal-300 pt-1">
              {PROJECT_INFO.thankYou.closing[lang]}
            </p>
          </div>

          {/* Textbook References */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-sm font-bold">
              <BookOpen className="w-4 h-4 text-teal-500" />
              <span>{lang === 'ar' ? 'المراجع العلمية المعتمدة' : 'Academic & Medical References'}</span>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
              {PROJECT_INFO.references.map((ref, i) => (
                <li
                  key={i}
                  className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800"
                >
                  <span className="font-semibold">{ref.title}</span> —{' '}
                  <span className="text-slate-500 dark:text-slate-400">{ref.authors}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Optional Custom GLB Model Preview Loader */}
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs space-y-0.5">
              <div className="font-semibold">
                {lang === 'ar' ? 'اختبار ملف مجسم خارجي (.glb)' : 'Load Custom .glb Urinary Model'}
              </div>
              <div className="text-slate-500 dark:text-slate-400">
                {lang === 'ar'
                  ? 'يمكنك تجربة مجسم Blender مُصدَّر بصيغة .glb فورًا دون تعديل الكود'
                  : 'Preview a custom Draco/GLTF .glb file locally with automatic mesh name mapping'}
              </div>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".glb,.gltf"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-teal-600 hover:text-white text-xs font-medium flex items-center gap-1.5 shrink-0 transition-colors"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'اختيار ملف .glb' : 'Choose .glb'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
