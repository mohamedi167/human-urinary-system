import React, {useEffect, useMemo, useRef, useState} from 'react';
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {Pause, Play, RotateCcw, X} from 'lucide-react';
import {
  computeRenalSimulation,
  NEPHRON_SEGMENTS,
  SOLUTE_PARTICLES,
} from '../data/physiologyData';
import {isSoftwareWebGL} from '../three/proceduralTextures';
import {buildNephronScene} from '../three/nephronBuilder';
import {Language} from '../types/anatomy';

interface NephronViewportProps {
  lang: Language;
  onClose: () => void;
}

export const NephronViewport: React.FC<NephronViewportProps> = ({lang, onClose}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedSegId, setSelectedSegId] = useState<string>('corpuscle');
  const [mapMmHg, setMapMmHg] = useState<number>(95);
  const [hydration, setHydration] = useState<number>(60);
  const [adhLevel, setAdhLevel] = useState<number>(50);
  const [playing, setPlaying] = useState<boolean>(true);

  const paramsRef = useRef({mapMmHg, hydration, adhLevel, playing});
  paramsRef.current = {mapMmHg, hydration, adhLevel, playing};

  const sim = useMemo(
    () => computeRenalSimulation(mapMmHg, hydration, adhLevel),
    [mapMmHg, hydration, adhLevel],
  );

  const selectedSegment = useMemo(
    () => NEPHRON_SEGMENTS.find((s) => s.id === selectedSegId) ?? NEPHRON_SEGMENTS[0],
    [selectedSegId],
  );

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const softwareGl = isSoftwareWebGL();
    const w = container.clientWidth || 640;
    const h = container.clientHeight || 420;

    const renderer = new THREE.WebGLRenderer({
      antialias: !softwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.setPixelRatio(softwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1520);
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(44, w / h, 0.1, 60);
    camera.position.set(0.2, 0.4, 6.4);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0.1, 0);
    controls.enableDamping = !softwareGl;
    controls.minDistance = 2.4;
    controls.maxDistance = 10;

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.85));
    const dir = new THREE.DirectionalLight(0xffffff, 1.35);
    dir.position.set(3, 5, 5);
    scene.add(dir);

    const rig = buildNephronScene();
    scene.add(rig.root);

    const raycaster = new THREE.Raycaster();
    const ptr = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    const onDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };
    const onUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 7) return;
      const rect = renderer.domElement.getBoundingClientRect();
      ptr.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      ptr.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(ptr, camera);
      const hits = raycaster.intersectObjects(rig.clickableMeshes, false);
      if (hits.length > 0 && hits[0].object.userData.segmentId) {
        setSelectedSegId(hits[0].object.userData.segmentId);
      }
    };

    renderer.domElement.addEventListener('pointerdown', onDown);
    renderer.domElement.addEventListener('pointerup', onUp);

    const resizeObs = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const nw = Math.max(1, entry.contentRect.width);
      const nh = Math.max(1, entry.contentRect.height);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
    resizeObs.observe(container);

    let frameId = 0;
    let disposed = false;
    let last = performance.now();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const st = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (st === gl.UNSIGNALED) frameId = window.setTimeout(poll, 5);
          else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!document.hidden) {
        elapsed += dt;
        rig.updateAnimation(dt, elapsed, paramsRef.current);
        controls.update();
        renderer.render(scene, camera);
      }
      if (softwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObs.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onDown);
      renderer.domElement.removeEventListener('pointerup', onUp);
      controls.dispose();
      rig.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 flex items-center justify-center p-2 sm:p-4">
      <div className="w-full max-w-6xl h-[92vh] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-4 py-3 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <div>
            <h2 className="text-base sm:text-lg font-semibold">
              {lang === 'ar'
                ? 'مختبر النفرون ثلاثي الأبعاد ومحاكاة تكوين البول'
                : '3D Nephron Lab & Urine Formation Simulator'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'ar'
                ? 'انقر على أي جزء من النفرون أو عدّل المؤشرات الحيوية لمراقبة الترشيح وإعادة الامتصاص والإفراز'
                : 'Tap any nephron segment or adjust physiological sliders to observe filtration, reabsorption & secretion'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="min-h-[40px] px-3 py-1.5 rounded-lg bg-teal-600 text-white text-xs font-medium flex items-center gap-1.5 hover:bg-teal-500 transition-colors"
            >
              {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{playing ? (lang === 'ar' ? 'إيقاف' : 'Pause') : lang === 'ar' ? 'تشغيل' : 'Play'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Split: 3D Stage + Physiological Controls */}
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12">
          {/* 3D Canvas */}
          <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[360px] bg-[#0b1520]">
            <div ref={mountRef} className="w-full h-full" />
            {/* Solute Particle Legend */}
            <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-2 bg-slate-900/90 border border-slate-700/80 rounded-xl px-3 py-2 text-[11px] text-slate-200">
              {SOLUTE_PARTICLES.map((p) => (
                <div key={p.id} className="flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{backgroundColor: p.color}}
                  />
                  <span className="font-mono-tabular font-semibold">{p.symbol}</span>
                  <span className="text-slate-400 hidden sm:inline">{p.name[lang]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Deck: Live Telemetry + Sliders + Segment Detail */}
          <div className="lg:col-span-5 overflow-y-auto atlas-scroll p-4 space-y-4 border-t lg:border-t-0 lg:border-s border-slate-200 dark:border-slate-800">
            {/* Real-time Computed Renal Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/80">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {lang === 'ar' ? 'معدل الترشيح (GFR)' : 'GFR'}
                </div>
                <div className="text-lg font-bold font-mono-tabular text-teal-600 dark:text-teal-400">
                  {sim.gfr} <span className="text-xs font-normal">mL/min</span>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/80">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {lang === 'ar' ? 'حجم البول اليومي' : 'Urine Output'}
                </div>
                <div className="text-lg font-bold font-mono-tabular text-sky-600 dark:text-sky-400">
                  {sim.urineOutputL} <span className="text-xs font-normal">L/day</span>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/80">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {lang === 'ar' ? 'تركيز البول' : 'Urine Osmolality'}
                </div>
                <div className="text-lg font-bold font-mono-tabular text-amber-600 dark:text-amber-400">
                  {sim.osmolality} <span className="text-xs font-normal">mOsm/kg</span>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/80">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {lang === 'ar' ? 'الكثافة النوعية' : 'Specific Gravity'}
                </div>
                <div className="text-lg font-bold font-mono-tabular">
                  {sim.specificGravity}
                </div>
              </div>
            </div>

            <div className="text-xs px-3 py-2 rounded-lg bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/20">
              {sim.autoregStatus[lang]}
            </div>

            {/* Interactive Controls */}
            <div className="space-y-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold">
                  {lang === 'ar' ? 'المتغيرات الفسيولوجية' : 'Physiological Controls'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setMapMmHg(95);
                    setHydration(60);
                    setAdhLevel(50);
                  }}
                  className="text-xs text-teal-600 dark:text-teal-400 flex items-center gap-1 hover:underline"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  {lang === 'ar' ? 'إعادة ضبط' : 'Reset'}
                </button>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>{lang === 'ar' ? 'ضغط الدم الشرياني (MAP)' : 'Mean Arterial Pressure (MAP)'}</span>
                  <span className="font-mono-tabular font-semibold">{mapMmHg} mmHg</span>
                </div>
                <input
                  type="range"
                  min={55}
                  max={175}
                  value={mapMmHg}
                  onChange={(e) => setMapMmHg(Number(e.target.value))}
                  className="w-full accent-teal-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>{lang === 'ar' ? 'مستوى الإماهة (السوائل)' : 'Body Hydration Level'}</span>
                  <span className="font-mono-tabular font-semibold">{hydration}%</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={hydration}
                  onChange={(e) => setHydration(Number(e.target.value))}
                  className="w-full accent-sky-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>{lang === 'ar' ? 'هرمون ADH (القناة الجامعة)' : 'ADH Hormone (Vasopressin)'}</span>
                  <span className="font-mono-tabular font-semibold">{adhLevel}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={adhLevel}
                  onChange={(e) => setAdhLevel(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
            </div>

            {/* Segment Selector + Info */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                {NEPHRON_SEGMENTS.map((seg) => (
                  <button
                    key={seg.id}
                    type="button"
                    onClick={() => setSelectedSegId(seg.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                      selectedSegId === seg.id
                        ? 'bg-teal-600 text-white border-teal-500'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {seg.name[lang].split('(')[0].trim()}
                  </button>
                ))}
              </div>

              <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold text-sm">{selectedSegment.name[lang]}</h3>
                  <span className="text-[11px] font-mono-tabular text-teal-600 dark:text-teal-400">
                    {selectedSegment.osmolality}
                  </span>
                </div>
                <div className="text-xs italic text-slate-500 dark:text-slate-400">
                  {selectedSegment.latinTerm}
                </div>
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {selectedSegment.role[lang]}
                </p>
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
                  <strong className="text-slate-900 dark:text-slate-200">
                    {lang === 'ar' ? 'النقل والتبادل: ' : 'Transport: '}
                  </strong>
                  {selectedSegment.transport[lang]}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
