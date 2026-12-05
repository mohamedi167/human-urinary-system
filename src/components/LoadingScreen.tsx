import React from 'react';
import {PROJECT_INFO} from '../data/projectInfo';
import {Language} from '../types/anatomy';

interface LoadingScreenProps {
  lang: Language;
  progress: number;
  visible: boolean;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({lang, progress, visible}) => {
  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#09111a] text-slate-100 flex flex-col items-center justify-between p-6 text-center">
      <div />
      <div className="w-full max-w-sm space-y-5">
        <img
          src="/icon.svg"
          alt="RenalAtlas 3D"
          className="w-20 h-20 mx-auto rounded-2xl shadow-lg"
        />
        <div>
          <h1 className="text-xl font-bold tracking-tight">{PROJECT_INFO.appName[lang]}</h1>
          <p className="text-xs text-slate-400 mt-1">{PROJECT_INFO.projectTitle[lang]}</p>
        </div>
        <div className="space-y-1.5">
          <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-teal-500 transition-all duration-300"
              style={{width: `${progress}%`}}
            />
          </div>
          <div className="text-[11px] font-mono-tabular text-teal-400">{progress}%</div>
        </div>
      </div>

      {/* Team Credit Line at Bottom of Loading Screen */}
      <div className="max-w-2xl text-[11px] text-slate-400 leading-relaxed">
        <div className="font-medium text-slate-300">
          {PROJECT_INFO.university[lang]} · {PROJECT_INFO.faculty[lang]} · {PROJECT_INFO.department[lang]}
        </div>
        <div className="mt-1">
          {PROJECT_INFO.teamMembers
            .map((m) => (lang === 'ar' ? m.nameAr : m.nameEn))
            .join(' · ')}
        </div>
      </div>
    </div>
  );
};
