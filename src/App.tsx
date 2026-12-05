import React, {lazy, Suspense, useCallback, useEffect, useMemo, useState} from 'react';
import {
  Activity,
  Droplets,
  GraduationCap,
  HelpCircle,
  ListTree,
  Microscope,
  Moon,
  Search,
  Share2,
  Stethoscope,
  Sun,
  X,
} from 'lucide-react';
import {ControlDock} from './components/ControlDock';
import {InfoSheet} from './components/InfoSheet';
import {LoadingScreen} from './components/LoadingScreen';
import {OnboardingHint} from './components/OnboardingHint';
import {PartsDrawer} from './components/PartsDrawer';
import {OfflineBanner, PWAInstallButton} from './components/PWAInstallButton';
import {UrinaryViewport} from './components/UrinaryViewport';
import {ANATOMY_MAP, ANATOMY_STRUCTURES} from './data/anatomyData';
import {PROJECT_INFO} from './data/projectInfo';
import {GUIDED_TOUR_STOPS} from './data/quizAndFlashcards';
import {
  ClinicalVisualOverlay,
  Language,
  LayerId,
  LayersConfig,
  SexMode,
  ThemeMode,
  ViewPreset,
} from './types/anatomy';

// Lazy-load heavy secondary modules for fast initial QR load
const NephronViewport = lazy(() =>
  import('./components/NephronViewport').then((m) => ({default: m.NephronViewport})),
);
const PhysiologyModal = lazy(() =>
  import('./components/PhysiologyModal').then((m) => ({default: m.PhysiologyModal})),
);
const HistologyModal = lazy(() =>
  import('./components/HistologyModal').then((m) => ({default: m.HistologyModal})),
);
const ClinicalModal = lazy(() =>
  import('./components/ClinicalModal').then((m) => ({default: m.ClinicalModal})),
);
const QuizModal = lazy(() =>
  import('./components/QuizModal').then((m) => ({default: m.QuizModal})),
);
const AboutModal = lazy(() =>
  import('./components/AboutModal').then((m) => ({default: m.AboutModal})),
);

const DEFAULT_LAYERS: LayersConfig = {
  urinary: {visible: true, opacity: 1},
  vessels: {visible: true, opacity: 1},
  skeleton: {visible: true, opacity: 0.72},
  muscles: {visible: true, opacity: 0.68},
  surrounding: {visible: false, opacity: 0.32},
  nerves: {visible: false, opacity: 0.9},
};

export default function App() {
  // Language & RTL persistence
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('renal_atlas_lang');
    return saved === 'ar' ? 'ar' : 'en';
  });

  // Dark/Light Theme persistence (Dark default)
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('renal_atlas_theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  const [sexMode, setSexMode] = useState<SexMode>('male');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [layers, setLayers] = useState<LayersConfig>(DEFAULT_LAYERS);
  const [isolateMode, setIsolateMode] = useState(false);
  const [xrayMode, setXrayMode] = useState(false);
  const [showLabels, setShowLabels] = useState(true);
  const [explodeRatio, setExplodeRatio] = useState(0);
  const [clipRatio, setClipRatio] = useState(0);
  const [clinicalOverlay, setClinicalOverlay] = useState<ClinicalVisualOverlay>('none');

  const [viewRequest, setViewRequest] = useState<{preset: ViewPreset; seq: number} | null>(null);
  const [cameraOverride, setCameraOverride] = useState<{
    position: [number, number, number];
    target: [number, number, number];
    seq: number;
  } | null>(null);

  // Loading & Onboarding
  const [loadProgress, setLoadProgress] = useState(15);
  const [sceneReady, setSceneReady] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(() => {
    return localStorage.getItem('renal_atlas_onboarded') !== '1';
  });

  // Drawers & Modals
  const [partsOpen, setPartsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModal, setActiveModal] = useState<
    'none' | 'nephron' | 'physiology' | 'histology' | 'clinical' | 'quiz' | 'about'
  >('none');
  const [histologySlideId, setHistologySlideId] = useState<string | undefined>(undefined);
  const [customGlbUrl, setCustomGlbUrl] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Guided Tour state
  const [tourActive, setTourActive] = useState(false);
  const [tourIndex, setTourIndex] = useState(0);
  const [tourPlaying, setTourPlaying] = useState(false);

  // Interactive 3D Quiz pick state
  const [quizTapPrompt, setQuizTapPrompt] = useState<{expectedId: string; questionId: string} | null>(null);
  const [quizLastTappedId, setQuizLastTappedId] = useState<string | null>(null);

  // Sync HTML dir, lang, and .dark class
  useEffect(() => {
    localStorage.setItem('renal_atlas_lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('renal_atlas_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2200);
  }, []);

  const handleLoadProgress = useCallback((progress: number, ready: boolean) => {
    setLoadProgress(progress);
    if (ready) {
      setTimeout(() => setSceneReady(true), 220);
    }
  }, []);

  const handleFirstInteract = useCallback(() => {
    if (showOnboarding) {
      setShowOnboarding(false);
      localStorage.setItem('renal_atlas_onboarded', '1');
    }
  }, [showOnboarding]);

  const selectStructure = useCallback(
    (id: string | null) => {
      // If user is answering a Tap-in-3D quiz question
      if (quizTapPrompt && id) {
        setQuizLastTappedId(id);
        setQuizTapPrompt(null);
        setActiveModal('quiz');
        return;
      }

      setSelectedId(id);
      if (id && ANATOMY_MAP[id]) {
        const s = ANATOMY_MAP[id];
        if (s.sexSpecific && s.sexSpecific !== sexMode) {
          setSexMode(s.sexSpecific);
        }
        // Ensure the structure's layer is visible
        setLayers((prev) => ({
          ...prev,
          [s.layer]: {...prev[s.layer], visible: true},
        }));
        setCameraOverride((prev) => ({
          position: s.cameraPosition,
          target: s.cameraTarget,
          seq: (prev?.seq ?? 0) + 1,
        }));
        window.history.replaceState(null, '', `#${id}`);
      }
    },
    [quizTapPrompt, sexMode],
  );

  const isolateStructure = useCallback(
    (id: string | null) => {
      if (!id) {
        setIsolateMode(false);
        return;
      }
      if (quizTapPrompt) {
        setQuizLastTappedId(id);
        setQuizTapPrompt(null);
        setActiveModal('quiz');
        return;
      }
      selectStructure(id);
      setIsolateMode(true);
    },
    [quizTapPrompt, selectStructure],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isolateMode) {
        setIsolateMode(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isolateMode]);

  // Handle Deep Links (#kidney_right, #nephron, #clinical:stones, etc.)
  useEffect(() => {
    const applyHash = () => {
      const raw = window.location.hash.replace(/^#/, '').trim();
      if (!raw) return;
      if (raw === 'nephron') {
        setActiveModal('nephron');
        return;
      }
      if (raw === 'physiology') {
        setActiveModal('physiology');
        return;
      }
      if (raw === 'histology') {
        setActiveModal('histology');
        return;
      }
      if (raw === 'clinical') {
        setActiveModal('clinical');
        return;
      }
      if (raw === 'quiz') {
        setActiveModal('quiz');
        return;
      }
      if (raw === 'about') {
        setActiveModal('about');
        return;
      }
      if (raw.startsWith('clinical:')) {
        const overlay = raw.split(':')[1] as ClinicalVisualOverlay;
        setClinicalOverlay(overlay);
        if (overlay === 'stones') selectStructure('ureter_right');
        if (overlay === 'hydronephrosis') selectStructure('renal_pelvis');
        if (overlay === 'pkd') selectStructure('kidney_left');
        return;
      }
      if (ANATOMY_MAP[raw]) {
        selectStructure(raw);
      }
    };
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, [selectStructure]);

  // Guided Tour Synchronization
  const applyTourStop = useCallback((idx: number) => {
    const stop = GUIDED_TOUR_STOPS[idx];
    if (!stop) return;
    if (stop.sexMode) setSexMode(stop.sexMode);
    if (typeof stop.clipRatio === 'number') setClipRatio(stop.clipRatio);
    setSelectedId(stop.structureId);
    setCameraOverride((prev) => ({
      position: stop.cameraPosition,
      target: stop.cameraTarget,
      seq: (prev?.seq ?? 0) + 1,
    }));
  }, []);

  useEffect(() => {
    if (!tourActive || !tourPlaying) return;
    const timer = window.setInterval(() => {
      setTourIndex((prev) => {
        const next = (prev + 1) % GUIDED_TOUR_STOPS.length;
        applyTourStop(next);
        return next;
      });
    }, 6500);
    return () => window.clearInterval(timer);
  }, [tourActive, tourPlaying, applyTourStop]);

  // Autocomplete Search Results
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ANATOMY_STRUCTURES.filter(
      (s) =>
        s.name.en.toLowerCase().includes(q) ||
        s.name.ar.includes(q) ||
        s.latinTerm.toLowerCase().includes(q) ||
        s.shortDesc.en.toLowerCase().includes(q) ||
        s.shortDesc.ar.includes(q),
    ).slice(0, 7);
  }, [searchQuery]);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const title = PROJECT_INFO.appName[lang];
    const text = PROJECT_INFO.projectTitle[lang];
    if (navigator.share) {
      try {
        await navigator.share({title, text, url: shareUrl});
        return;
      } catch {
        // Fallback to copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast(lang === 'ar' ? 'تم نسخ رابط الأطلس للمشاركة' : 'Atlas link copied to clipboard');
    } catch {
      showToast(shareUrl);
    }
  };

  const selectedStructure = selectedId ? ANATOMY_MAP[selectedId] ?? null : null;

  return (
    <div className="relative w-full h-full overflow-hidden bg-slate-100 dark:bg-[#09111a] text-slate-900 dark:text-slate-100">
      {/* Loading Screen */}
      <LoadingScreen lang={lang} progress={loadProgress} visible={!sceneReady} />
      <OfflineBanner lang={lang} />

      {/* Compact Top Navigation Bar */}
      <header className="fixed top-0 left-0 right-0 z-30 h-14 px-2.5 sm:px-4 bg-white/95 dark:bg-slate-900/95 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
        {/* Zone 1: Menu + Brand Title */}
        <div className="flex items-center gap-2 min-w-0 shrink-0">
          <button
            type="button"
            onClick={() => setPartsOpen(true)}
            aria-label={lang === 'ar' ? 'قائمة الأعضاء' : 'Systems & Parts'}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <ListTree className="w-5 h-5 text-teal-500" />
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedId(null);
              setClinicalOverlay('none');
              setViewRequest((prev) => ({preset: 'reset', seq: (prev?.seq ?? 0) + 1}));
            }}
            className="text-sm sm:text-base font-bold tracking-tight whitespace-nowrap truncate"
          >
            {PROJECT_INFO.appName[lang]}
          </button>
        </div>

        {/* Zone 2: Learning Module Navigation Links (scrollable horizontally on narrow mobile) */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveModal('nephron')}
            className="px-2.5 py-1.5 rounded-lg text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap flex items-center gap-1.5 text-teal-600 dark:text-teal-400"
          >
            <Droplets className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'النفرون 3D' : 'Nephron 3D'}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveModal('physiology')}
            className="px-2.5 py-1.5 rounded-lg text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap flex items-center gap-1.5"
          >
            <Activity className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'الفسيولوجيا' : 'Physiology'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setHistologySlideId(undefined);
              setActiveModal('histology');
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap flex items-center gap-1.5"
          >
            <Microscope className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'الأنسجة' : 'Histology'}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveModal('clinical')}
            className="px-2.5 py-1.5 rounded-lg text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap flex items-center gap-1.5"
          >
            <Stethoscope className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'الحالات السريرية' : 'Clinical'}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveModal('quiz')}
            className="px-2.5 py-1.5 rounded-lg text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap flex items-center gap-1.5"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'اختبار' : 'Quiz'}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveModal('about')}
            className="px-2.5 py-1.5 rounded-lg text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap flex items-center gap-1.5"
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'عن المشروع' : 'About'}</span>
          </button>
        </nav>

        {/* Zone 3: Search, Share, Lang, Theme, PWA */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((o) => !o)}
            aria-label={lang === 'ar' ? 'بحث' : 'Search'}
            className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Search className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleShare}
            aria-label={lang === 'ar' ? 'مشاركة' : 'Share'}
            className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Share2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setLang((l) => (l === 'en' ? 'ar' : 'en'))}
            className="min-h-[36px] px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:border-teal-500 whitespace-nowrap"
          >
            {lang === 'en' ? 'عربي' : 'EN'}
          </button>
          <button
            type="button"
            onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            aria-label={lang === 'ar' ? 'تبديل المظهر' : 'Toggle theme'}
            className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
          <PWAInstallButton lang={lang} />
        </div>
      </header>

      {/* Mobile Quick Module Strip (compact horizontal strip directly below top bar on <768px) */}
      <div className="md:hidden fixed top-14 left-0 right-0 z-20 bg-white/95 dark:bg-slate-900/95 border-b border-slate-200 dark:border-slate-800 px-2 py-1 flex items-center gap-1 overflow-x-auto atlas-scroll">
        <button
          type="button"
          onClick={() => setActiveModal('nephron')}
          className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-teal-600/15 text-teal-600 dark:text-teal-400 whitespace-nowrap shrink-0"
        >
          {lang === 'ar' ? 'النفرون 3D' : 'Nephron 3D'}
        </button>
        <button
          type="button"
          onClick={() => setActiveModal('physiology')}
          className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-100 dark:bg-slate-800 whitespace-nowrap shrink-0"
        >
          {lang === 'ar' ? 'الفسيولوجيا' : 'Physiology'}
        </button>
        <button
          type="button"
          onClick={() => setActiveModal('histology')}
          className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-100 dark:bg-slate-800 whitespace-nowrap shrink-0"
        >
          {lang === 'ar' ? 'الأنسجة' : 'Histology'}
        </button>
        <button
          type="button"
          onClick={() => setActiveModal('clinical')}
          className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-100 dark:bg-slate-800 whitespace-nowrap shrink-0"
        >
          {lang === 'ar' ? 'السريري' : 'Clinical'}
        </button>
        <button
          type="button"
          onClick={() => setActiveModal('quiz')}
          className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-100 dark:bg-slate-800 whitespace-nowrap shrink-0"
        >
          {lang === 'ar' ? 'الاختبار' : 'Quiz'}
        </button>
        <button
          type="button"
          onClick={() => setActiveModal('about')}
          className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-100 dark:bg-slate-800 whitespace-nowrap shrink-0"
        >
          {lang === 'ar' ? 'الفريق والمشروع' : 'About Team'}
        </button>
      </div>

      {/* Autocomplete Search Overlay */}
      {searchOpen && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-40 w-[min(92vw,420px)] rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl p-2">
          <div className="flex items-center gap-2 px-2">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'ar' ? 'ابحث بالعربية أو الإنجليزية (مثلاً: كلية، حالب، nephron)...' : 'Search Arabic, English, or Latin term...'}
              className="w-full py-2 bg-transparent text-xs sm:text-sm outline-none"
            />
            <button
              type="button"
              onClick={() => {
                setSearchOpen(false);
                setSearchQuery('');
              }}
              className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          {searchResults.length > 0 && (
            <div className="mt-1.5 pt-1.5 border-t border-slate-200 dark:border-slate-800 space-y-1 max-h-64 overflow-y-auto">
              {searchResults.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    selectStructure(item.id);
                    setSearchOpen(false);
                    setSearchQuery('');
                  }}
                  className="w-full text-start px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between gap-2 text-xs"
                >
                  <span className="font-semibold">{item.name[lang]}</span>
                  <span className="text-[11px] italic text-slate-500">{item.latinTerm}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tap-in-3D Quiz Active Prompt Banner */}
      {quizTapPrompt && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-30 px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-semibold shadow-xl flex items-center gap-3">
          <span>
            {lang === 'ar'
              ? 'وضع الاختبار: انقر على العضو الصحيح في المجسم 3D'
              : 'Quiz Mode: Tap the matching structure directly in 3D'}
          </span>
          <button
            type="button"
            onClick={() => {
              setQuizTapPrompt(null);
              setActiveModal('quiz');
            }}
            className="px-2 py-0.5 rounded bg-black/25 hover:bg-black/40"
          >
            {lang === 'ar' ? 'رجوع' : 'Cancel'}
          </button>
        </div>
      )}

      {/* Active Clinical Pathology Overlay Banner */}
      {clinicalOverlay !== 'none' && (
        <div className="fixed top-24 left-4 z-20 px-3 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-medium flex items-center gap-2 shadow-lg">
          <span>
            {clinicalOverlay === 'stones'
              ? lang === 'ar'
                ? 'محاكاة حصوات الحالب عند التضيقات الثلاثة'
                : 'Showing Ureteric Calculi at 3 Constrictions'
              : clinicalOverlay === 'hydronephrosis'
              ? lang === 'ar'
                ? 'محاكاة توسع حوض الكلية (الاستسقاء)'
                : 'Showing Hydronephrotic Pelvic Dilation'
              : lang === 'ar'
              ? 'محاكاة تكيس الكلى (PKD)'
              : 'Showing Polycystic Kidney Cysts'}
          </span>
          <button
            type="button"
            onClick={() => setClinicalOverlay('none')}
            className="p-0.5 rounded hover:bg-black/20"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Active Single-Organ Isolation Banner */}
      {isolateMode && selectedStructure && (
        <div className="fixed top-24 md:top-16 left-1/2 -translate-x-1/2 z-30 px-3.5 py-1.5 rounded-xl bg-teal-600 text-white text-xs font-semibold shadow-xl flex items-center gap-2.5 max-w-[92vw]">
          <span className="truncate">
            {lang === 'ar'
              ? `وضع العزل: ${selectedStructure.name.ar}`
              : `Isolated: ${selectedStructure.name.en}`}
          </span>
          <button
            type="button"
            onClick={() => setIsolateMode(false)}
            className="px-2.5 py-0.5 rounded-lg bg-black/25 hover:bg-black/40 whitespace-nowrap shrink-0 transition-colors"
          >
            {lang === 'ar' ? 'إظهار الكل' : 'Show All'}
          </button>
        </div>
      )}

      {/* Main 3D Viewport */}
      <main className="w-full h-full pt-14">
        <UrinaryViewport
          lang={lang}
          theme={theme}
          sexMode={sexMode}
          selectedId={selectedId}
          layers={layers}
          isolateMode={isolateMode}
          xrayMode={xrayMode}
          showLabels={showLabels}
          explodeRatio={explodeRatio}
          clipRatio={clipRatio}
          clinicalOverlay={clinicalOverlay}
          viewRequest={viewRequest}
          cameraOverride={cameraOverride}
          customGlbUrl={customGlbUrl}
          onSelectStructure={selectStructure}
          onIsolateStructure={isolateStructure}
          onFirstInteract={handleFirstInteract}
          onLoadProgress={handleLoadProgress}
        />
      </main>

      {/* First-Visit Onboarding Hint */}
      <OnboardingHint
        lang={lang}
        visible={sceneReady && showOnboarding}
        onDismiss={handleFirstInteract}
      />

      {/* Selected Structure Info Sheet */}
      <InfoSheet
        lang={lang}
        structure={selectedStructure}
        isolateMode={isolateMode}
        onToggleIsolate={() => setIsolateMode((v) => !v)}
        onOpenNephron={() => setActiveModal('nephron')}
        onOpenHistology={(slideId) => {
          setHistologySlideId(slideId);
          setActiveModal('histology');
        }}
        onSelectStructure={selectStructure}
        onClose={() => {
          setSelectedId(null);
          setIsolateMode(false);
        }}
      />

      {/* Unified Bottom Control Dock */}
      <ControlDock
        lang={lang}
        sexMode={sexMode}
        layers={layers}
        isolateMode={isolateMode}
        xrayMode={xrayMode}
        showLabels={showLabels}
        explodeRatio={explodeRatio}
        clipRatio={clipRatio}
        tourActive={tourActive}
        tourIndex={tourIndex}
        tourPlaying={tourPlaying}
        onToggleSex={setSexMode}
        onSetLayerVisible={(lid: LayerId, visible: boolean) =>
          setLayers((prev) => ({...prev, [lid]: {...prev[lid], visible}}))
        }
        onSetLayerOpacity={(lid: LayerId, opacity: number) =>
          setLayers((prev) => ({...prev, [lid]: {...prev[lid], opacity}}))
        }
        onToggleIsolate={() => setIsolateMode((v) => !v)}
        onToggleXray={() => setXrayMode((v) => !v)}
        onToggleLabels={() => setShowLabels((v) => !v)}
        onSetExplode={setExplodeRatio}
        onSetClip={setClipRatio}
        onViewPreset={(preset) =>
          setViewRequest((prev) => ({preset, seq: (prev?.seq ?? 0) + 1}))
        }
        onStartTour={() => {
          setTourActive(true);
          setTourIndex(0);
          setTourPlaying(true);
          applyTourStop(0);
        }}
        onStopTour={() => {
          setTourActive(false);
          setTourPlaying(false);
          setClipRatio(0);
        }}
        onToggleTourPlay={() => setTourPlaying((p) => !p)}
        onTourStep={(dir) => {
          setTourPlaying(false);
          setTourIndex((prev) => {
            const next = (prev + dir + GUIDED_TOUR_STOPS.length) % GUIDED_TOUR_STOPS.length;
            applyTourStop(next);
            return next;
          });
        }}
      />

      {/* Parts & Systems Hierarchy Drawer */}
      <PartsDrawer
        lang={lang}
        open={partsOpen}
        sexMode={sexMode}
        selectedId={selectedId}
        onSelect={selectStructure}
        onClose={() => setPartsOpen(false)}
      />

      {/* Lazy-Loaded Modals */}
      <Suspense fallback={null}>
        {activeModal === 'nephron' && (
          <NephronViewport lang={lang} onClose={() => setActiveModal('none')} />
        )}
        {activeModal === 'physiology' && (
          <PhysiologyModal
            lang={lang}
            onClose={() => setActiveModal('none')}
            onOpenNephron3D={() => setActiveModal('nephron')}
          />
        )}
        {activeModal === 'histology' && (
          <HistologyModal
            lang={lang}
            initialSlideId={histologySlideId}
            onClose={() => setActiveModal('none')}
          />
        )}
        {activeModal === 'clinical' && (
          <ClinicalModal
            lang={lang}
            onHighlightIn3D={(id, overlay) => {
              setClinicalOverlay(overlay || 'none');
              selectStructure(id);
            }}
            onClose={() => setActiveModal('none')}
          />
        )}
        {activeModal === 'quiz' && (
          <QuizModal
            lang={lang}
            pending3DTarget={quizTapPrompt?.expectedId ?? null}
            lastTapped3DId={quizLastTappedId}
            onRequestTap3D={(expectedId, questionId) => {
              setQuizLastTappedId(null);
              setQuizTapPrompt({expectedId, questionId});
              setActiveModal('none');
            }}
            onJumpToStructure={selectStructure}
            onClose={() => {
              setQuizTapPrompt(null);
              setActiveModal('none');
            }}
          />
        )}
        {activeModal === 'about' && (
          <AboutModal
            lang={lang}
            onUploadGlb={(url) => {
              setCustomGlbUrl(url);
              showToast(lang === 'ar' ? 'تم تحميل المجسم المخصص' : 'Custom .glb model loaded');
            }}
            onClose={() => setActiveModal('none')}
          />
        )}
      </Suspense>

      {/* Lightweight Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-medium shadow-xl border border-slate-700">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
