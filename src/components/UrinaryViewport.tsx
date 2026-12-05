import React, {useEffect, useRef, useState} from 'react';
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {ANATOMY_MAP, ANATOMY_STRUCTURES} from '../data/anatomyData';
import {MODEL_CONFIG} from '../data/projectInfo';
import {LoadedGLBRig, loadUrinaryGLBRig, OrganSpatialAnchor} from '../three/glbLoader';
import {
  createContactShadowTexture,
  isSoftwareWebGL,
  isWebGLAvailable,
} from '../three/proceduralTextures';
import {buildProceduralUrinarySystem, UrinarySceneRig} from '../three/urinaryBuilder';
import {
  ClinicalVisualOverlay,
  Language,
  LayersConfig,
  SexMode,
  ThemeMode,
  ViewPreset,
} from '../types/anatomy';

interface UrinaryViewportProps {
  lang: Language;
  theme: ThemeMode;
  sexMode: SexMode;
  selectedId: string | null;
  layers: LayersConfig;
  isolateMode: boolean;
  xrayMode: boolean;
  showLabels: boolean;
  explodeRatio: number;
  clipRatio: number;
  clinicalOverlay: ClinicalVisualOverlay;
  viewRequest: {preset: ViewPreset; seq: number} | null;
  cameraOverride: {position: [number, number, number]; target: [number, number, number]; seq: number} | null;
  customGlbUrl: string | null;
  onSelectStructure: (id: string | null) => void;
  onIsolateStructure: (id: string | null) => void;
  onFirstInteract: () => void;
  onLoadProgress: (progress: number, ready: boolean) => void;
}

interface LabelScreenItem {
  id: string;
  text: string;
  x: number;
  y: number;
  dotX: number;
  dotY: number;
  visible: boolean;
}

const _projVec = new THREE.Vector3();
const _targetCamPos = new THREE.Vector3();
const _targetCtrl = new THREE.Vector3();

function isLoadedGLBRig(rig: UrinarySceneRig): rig is LoadedGLBRig {
  return 'organAnchors' in rig;
}

export const UrinaryViewport: React.FC<UrinaryViewportProps> = ({
  lang,
  theme,
  sexMode,
  selectedId,
  layers,
  isolateMode,
  xrayMode,
  showLabels,
  explodeRatio,
  clipRatio,
  clinicalOverlay,
  viewRequest,
  cameraOverride,
  customGlbUrl,
  onSelectStructure,
  onIsolateStructure,
  onFirstInteract,
  onLoadProgress,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglOk, setWebglOk] = useState(true);
  const [hoverInfo, setHoverInfo] = useState<{name: string; latin: string; x: number; y: number} | null>(null);
  const [screenLabels, setScreenLabels] = useState<LabelScreenItem[]>([]);

  // Live refs so React prop changes update 3D scene smoothly without tearing down WebGL
  const stateRef = useRef({
    lang,
    theme,
    sexMode,
    selectedId,
    layers,
    isolateMode,
    xrayMode,
    showLabels,
    explodeRatio,
    clipRatio,
    clinicalOverlay,
    onSelectStructure,
    onIsolateStructure,
    onFirstInteract,
  });
  stateRef.current = {
    lang,
    theme,
    sexMode,
    selectedId,
    layers,
    isolateMode,
    xrayMode,
    showLabels,
    explodeRatio,
    clipRatio,
    clinicalOverlay,
    onSelectStructure,
    onIsolateStructure,
    onFirstInteract,
  };

  const sceneRefs = useRef<{
    scene?: THREE.Scene;
    camera?: THREE.PerspectiveCamera;
    controls?: OrbitControls;
    renderer?: THREE.WebGLRenderer;
    rig?: UrinarySceneRig;
    organAnchors?: Record<string, OrganSpatialAnchor>;
    organMap?: Map<string, {group: THREE.Group}>;
    isGlbActive: boolean;
    flyActive: boolean;
    flyPos: THREE.Vector3;
    flyTarget: THREE.Vector3;
  }>({
    isGlbActive: false,
    flyActive: false,
    flyPos: new THREE.Vector3(0, 1.1, 5.7),
    flyTarget: new THREE.Vector3(0, 0.68, -0.1),
  });

  // Trigger camera flight on ViewPreset change
  useEffect(() => {
    if (!viewRequest) return;
    const isGlb = sceneRefs.current.isGlbActive;
    const target = isGlb ? new THREE.Vector3(0, 0.68, -0.1) : new THREE.Vector3(0, 0.7, 0);
    const pos = isGlb ? new THREE.Vector3(0, 1.1, 5.7) : new THREE.Vector3(0, 1.5, 6.2);
    switch (viewRequest.preset) {
      case 'front':
        pos.set(0, 0.75, 5.7);
        break;
      case 'back':
        pos.set(0, 0.75, -5.7);
        break;
      case 'left':
        pos.set(5.7, 0.75, 0.1);
        break;
      case 'right':
        pos.set(-5.7, 0.75, 0.1);
        break;
      case 'top':
        pos.set(0, 5.9, 1.0);
        break;
      case 'bottom':
        pos.set(0, -4.5, 2.0);
        break;
      case 'reset':
      default:
        pos.set(0, isGlb ? 1.1 : 1.45, isGlb ? 5.7 : 6.2);
        target.set(0, isGlb ? 0.68 : 0.7, isGlb ? -0.1 : 0);
        break;
    }
    sceneRefs.current.flyPos.copy(pos);
    sceneRefs.current.flyTarget.copy(target);
    sceneRefs.current.flyActive = true;
  }, [viewRequest]);

  // Trigger camera flight on explicit override (Guided Tour / Selected Organ)
  useEffect(() => {
    if (!cameraOverride) return;
    const anchors = sceneRefs.current.organAnchors;
    const sel = stateRef.current.selectedId;
    if (sel && anchors && anchors[sel]) {
      sceneRefs.current.flyPos.set(...anchors[sel].cameraPosition);
      sceneRefs.current.flyTarget.set(...anchors[sel].cameraTarget);
    } else {
      sceneRefs.current.flyPos.set(...cameraOverride.position);
      sceneRefs.current.flyTarget.set(...cameraOverride.target);
    }
    sceneRefs.current.flyActive = true;
  }, [cameraOverride]);

  // Update scene background & fog when theme changes
  useEffect(() => {
    const scene = sceneRefs.current.scene;
    if (!scene) return;
    const bgHex = theme === 'dark' ? 0x09111a : 0xf1f5f9;
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.FogExp2(bgHex, 0.032);
  }, [theme]);

  // Apply sex mode & clinical overlays immediately
  useEffect(() => {
    sceneRefs.current.rig?.applySexMode(sexMode);
  }, [sexMode]);

  useEffect(() => {
    sceneRefs.current.rig?.applyClinicalOverlay(clinicalOverlay);
  }, [clinicalOverlay]);

  // Load runtime custom .glb file uploaded by user via About Modal
  useEffect(() => {
    if (!customGlbUrl) return;
    const scene = sceneRefs.current.scene;
    const renderer = sceneRefs.current.renderer;
    if (!scene || !renderer) return;

    let cancelled = false;
    loadUrinaryGLBRig(customGlbUrl, renderer.capabilities.getMaxAnisotropy())
      .then((newRig) => {
        if (cancelled || !sceneRefs.current.scene) {
          newRig.dispose();
          return;
        }
        if (sceneRefs.current.rig) {
          sceneRefs.current.scene.remove(sceneRefs.current.rig.root);
          sceneRefs.current.rig.dispose();
        }
        newRig.applySexMode(stateRef.current.sexMode);
        newRig.applyClinicalOverlay(stateRef.current.clinicalOverlay);
        sceneRefs.current.scene.add(newRig.root);
        sceneRefs.current.rig = newRig;
        sceneRefs.current.organAnchors = newRig.organAnchors;
        sceneRefs.current.organMap = new Map(newRig.organs.map((o) => [o.id, o]));
        sceneRefs.current.isGlbActive = true;
      })
      .catch(() => {
        // Keep currently active anatomy rig if invalid file was chosen
      });

    return () => {
      cancelled = true;
    };
  }, [customGlbUrl]);

  // Main WebGL initialization (runs once)
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    if (!isWebGLAvailable()) {
      setWebglOk(false);
      onLoadProgress(100, true);
      return;
    }

    onLoadProgress(18, false);
    const softwareGl = isSoftwareWebGL();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const renderer = new THREE.WebGLRenderer({
      antialias: !softwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(softwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.localClippingEnabled = true;
    renderer.shadowMap.enabled = !softwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const initialBg = stateRef.current.theme === 'dark' ? 0x09111a : 0xf1f5f9;
    scene.background = new THREE.Color(initialBg);
    scene.fog = new THREE.FogExp2(initialBg, 0.032);

    // Mandatory studio environment reflection
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 80);
    camera.position.set(0, 1.1, 5.7);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0.68, -0.1);
    controls.enableDamping = !softwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 1.45;
    controls.maxDistance = 11.5;
    controls.autoRotate = !softwareGl;
    controls.autoRotateSpeed = 0.42;
    controls.touches = {
      ONE: THREE.TOUCH.ROTATE,
      TWO: THREE.TOUCH.DOLLY_PAN,
    };

    // Stop auto-rotate & scripted camera flight on user interaction
    const handleControlsStart = () => {
      controls.autoRotate = false;
      sceneRefs.current.flyActive = false;
      stateRef.current.onFirstInteract();
    };
    controls.addEventListener('start', handleControlsStart);

    // 3-Point Anatomical Studio Lighting Rig
    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x332222, 0.85);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff5ea, 1.65);
    keyLight.position.set(3.5, 5.5, 4.8);
    keyLight.castShadow = !softwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 18;
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 5;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xe0f2fe, 0.55);
    fillLight.position.set(-3.2, 1.8, 3.6);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x5eead4, 0.7);
    rimLight.position.set(-4.0, 2.5, -4.5);
    scene.add(rimLight);

    // Soft contact shadow plane grounding the pelvis
    const shadowTex = createContactShadowTexture();
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 5.6),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
      }),
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, -2.05, 0.1);
    scene.add(shadowPlane);

    sceneRefs.current.scene = scene;
    sceneRefs.current.camera = camera;
    sceneRefs.current.controls = controls;
    sceneRefs.current.renderer = renderer;

    let disposed = false;
    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    const mountRig = (rig: UrinarySceneRig) => {
      if (disposed) {
        rig.dispose();
        return;
      }
      if (sceneRefs.current.rig) {
        scene.remove(sceneRefs.current.rig.root);
        sceneRefs.current.rig.dispose();
      }
      rig.applySexMode(stateRef.current.sexMode);
      rig.applyClinicalOverlay(stateRef.current.clinicalOverlay);
      scene.add(rig.root);
      sceneRefs.current.rig = rig;
      sceneRefs.current.organMap = new Map(rig.organs.map((o) => [o.id, o]));

      if (isLoadedGLBRig(rig)) {
        sceneRefs.current.organAnchors = rig.organAnchors;
        sceneRefs.current.isGlbActive = true;
        camera.position.set(0, 1.1, 5.7);
        controls.target.set(0, 0.68, -0.1);
      } else {
        sceneRefs.current.organAnchors = undefined;
        sceneRefs.current.isGlbActive = false;
        camera.position.set(0, 1.45, 6.2);
        controls.target.set(0, 0.7, 0);
        shadowPlane.position.set(0, -2.55, 0.25);
      }

      if (!softwareGl) {
        renderer.compile(scene, camera);
      }
      onLoadProgress(100, true);
    };

    // Primary load: Real Open-Source Z-Anatomy + HRA Urinary System .glb
    if (MODEL_CONFIG.ENABLE_GLB_MODEL) {
      loadUrinaryGLBRig(MODEL_CONFIG.GLB_MODEL_URL, maxAnisotropy, (pct) => {
        if (!disposed) onLoadProgress(Math.max(25, pct), false);
      })
        .then((glbRig) => mountRig(glbRig))
        .catch(() => {
          // Silent safety fallback only if GLB fails to load
          const fallbackRig = buildProceduralUrinarySystem(maxAnisotropy);
          mountRig(fallbackRig);
        });
    } else {
      const procRig = buildProceduralUrinarySystem(maxAnisotropy);
      mountRig(procRig);
    }

    // Raycasting (Tap/Click, Double-Click Isolate, Long-Press Isolate, & Throttled Hover)
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;
    let lastHover = 0;
    let longPressTimer: number | null = null;
    let longPressTriggered = false;

    const clearLongPress = () => {
      if (longPressTimer !== null) {
        window.clearTimeout(longPressTimer);
        longPressTimer = null;
      }
    };

    const getPointerTargets = () => {
      const rig = sceneRefs.current.rig;
      if (!rig) return [];
      return rig.clickableMeshes.filter((m) => {
        let cur: THREE.Object3D | null = m;
        while (cur) {
          if (!cur.visible) return false;
          cur = cur.parent;
        }
        return true;
      });
    };

    const pickStructureAt = (clientX: number, clientY: number): string | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(getPointerTargets(), false);
      if (hits.length > 0) {
        const structId = hits[0].object.userData.structureId as string | undefined;
        if (structId && ANATOMY_MAP[structId]) {
          return structId;
        }
      }
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      downX = e.clientX;
      downY = e.clientY;
      longPressTriggered = false;
      clearLongPress();

      // Long press (~460ms) isolates the pressed organ and hides everything else
      const startX = e.clientX;
      const startY = e.clientY;
      longPressTimer = window.setTimeout(() => {
        longPressTimer = null;
        const structId = pickStructureAt(startX, startY);
        if (structId) {
          longPressTriggered = true;
          try {
            navigator.vibrate?.(18);
          } catch {
            // Ignore vibration errors on unsupported browsers
          }
          stateRef.current.onFirstInteract();
          stateRef.current.onIsolateStructure(structId);
        }
      }, 460);
    };

    const onPointerUp = (e: PointerEvent) => {
      clearLongPress();
      if (longPressTriggered) {
        longPressTriggered = false;
        return;
      }
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (dist > 7) return; // user dragged to orbit
      const structId = pickStructureAt(e.clientX, e.clientY);
      if (structId) {
        stateRef.current.onFirstInteract();
        stateRef.current.onSelectStructure(structId);
      }
    };

    const onPointerCancel = () => {
      clearLongPress();
      longPressTriggered = false;
    };

    const onDoubleClick = (e: MouseEvent) => {
      clearLongPress();
      const structId = pickStructureAt(e.clientX, e.clientY);
      stateRef.current.onFirstInteract();
      if (structId) {
        stateRef.current.onIsolateStructure(structId);
      } else if (stateRef.current.isolateMode) {
        stateRef.current.onIsolateStructure(null);
      }
    };

    const onContextMenu = (e: MouseEvent) => {
      // Prevent mobile long-press browser context menu on 3D canvas
      e.preventDefault();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (longPressTimer !== null && Math.hypot(e.clientX - downX, e.clientY - downY) > 8) {
        clearLongPress();
      }
      if (e.pointerType === 'touch') return;
      const now = performance.now();
      if (now - lastHover < 48) return;
      lastHover = now;

      const rect = renderer.domElement.getBoundingClientRect();
      const structId = pickStructureAt(e.clientX, e.clientY);
      const info = structId ? ANATOMY_MAP[structId] : undefined;
      if (info) {
        renderer.domElement.style.cursor = 'pointer';
        setHoverInfo({
          name: info.name[stateRef.current.lang],
          latin: info.latinTerm,
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
        return;
      }
      renderer.domElement.style.cursor = 'grab';
      setHoverInfo(null);
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointercancel', onPointerCancel);
    renderer.domElement.addEventListener('dblclick', onDoubleClick);
    renderer.domElement.addEventListener('contextmenu', onContextMenu);
    renderer.domElement.addEventListener('pointermove', onPointerMove);

    // WebGL context loss safety
    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglOk(false);
    };
    const onContextRestored = () => setWebglOk(true);
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // ResizeObserver for crisp layout across portrait/landscape/4K
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(1, entry.contentRect.width);
      const h = Math.max(1, entry.contentRect.height);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Animation & Render Loop (pauses when tab is hidden; paced on software WebGL)
    let frameId = 0;
    let lastTime = performance.now();
    let labelTick = 0;
    const currentExplode = {value: 0};

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (status === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function updateSceneState(dt: number) {
      const st = stateRef.current;
      const rig = sceneRefs.current.rig;

      // Smooth Explode Damping
      currentExplode.value = THREE.MathUtils.damp(currentExplode.value, st.explodeRatio, 7, dt);

      if (rig) {
        // Cross-section coronal clipping plane tuned cleanly for GLB depth vs procedural
        if (sceneRefs.current.isGlbActive) {
          rig.clipPlane.constant =
            st.clipRatio <= 0.01 ? 10 : THREE.MathUtils.lerp(0.45, -0.36, st.clipRatio);
        } else {
          rig.clipPlane.constant =
            st.clipRatio <= 0.01 ? 10 : THREE.MathUtils.lerp(0.9, -0.1, st.clipRatio);
        }

        // X-ray torso outline (hidden during single-organ isolation so only the isolated organ remains)
        rig.xrayShell.visible = st.xrayMode && !st.isolateMode;

        // Update organ visibility, opacity, highlight emissive, and exploded offsets
        rig.organs.forEach((organ) => {
          const layerCfg = st.layers[organ.layer];
          const sexMatch = !organ.sexSpecific || organ.sexSpecific === st.sexMode;
          const isolateHidden = Boolean(st.isolateMode && st.selectedId && organ.id !== st.selectedId);

          organ.group.visible = Boolean(layerCfg.visible && sexMatch && !isolateHidden);

          // Apply exploded offset
          organ.group.position.copy(organ.basePos).addScaledVector(organ.explodeOffset, currentExplode.value);

          const isSelected = st.selectedId === organ.id;
          const dimFactor = st.selectedId && !isSelected && !st.isolateMode ? 0.55 : 1.0;
          const xrayFactor = st.xrayMode && organ.layer !== 'urinary' ? 0.25 : 1.0;

          organ.materials.forEach((mat) => {
            const baseOp = mat.userData.baseOpacity ?? 1;
            const targetOp = baseOp * (st.isolateMode && isSelected ? 1 : layerCfg.opacity) * dimFactor * xrayFactor;
            mat.opacity = targetOp;
            mat.transparent = targetOp < 0.99 || Boolean(mat.userData.baseTransparent);

            if (isSelected && !st.isolateMode) {
              mat.emissive.setHex(0x0d9488);
              mat.emissiveIntensity = mat.userData.isCapsule ? 0.12 : 0.42;
            } else {
              mat.emissive.setHex(0x000000);
              mat.emissiveIntensity = 0;
            }
          });
        });
      }

      // Smooth camera preset / selection flight
      if (sceneRefs.current.flyActive) {
        _targetCamPos.copy(sceneRefs.current.flyPos);
        _targetCtrl.copy(sceneRefs.current.flyTarget);
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetCamPos.x, 5.5, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetCamPos.y, 5.5, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetCamPos.z, 5.5, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetCtrl.x, 5.5, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetCtrl.y, 5.5, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetCtrl.z, 5.5, dt);

        if (
          camera.position.distanceTo(_targetCamPos) < 0.025 &&
          controls.target.distanceTo(_targetCtrl) < 0.025
        ) {
          sceneRefs.current.flyActive = false;
        }
      }

      controls.update();
    }

    function updateProjectedLabels() {
      const st = stateRef.current;
      if (!st.showLabels || !sceneRefs.current.rig) {
        setScreenLabels((prev) => (prev.length ? [] : prev));
        return;
      }

      const anchors = sceneRefs.current.organAnchors;
      const organMap = sceneRefs.current.organMap;
      const w = container?.clientWidth || window.innerWidth;
      const h = container?.clientHeight || window.innerHeight;
      const placedBoxes: Array<{x: number; y: number; w: number; h: number}> = [];
      const items: LabelScreenItem[] = [];

      for (const s of ANATOMY_STRUCTURES) {
        if (s.sexSpecific && s.sexSpecific !== st.sexMode) continue;
        if (!st.layers[s.layer].visible) continue;
        if (st.isolateMode && st.selectedId && s.id !== st.selectedId) continue;

        const baseAnchor = anchors?.[s.id]?.labelAnchor ?? s.labelPosition;
        _projVec.set(...baseAnchor);
        // Track exploded organ displacement cleanly
        const organGroup = organMap?.get(s.id)?.group;
        if (organGroup) {
          _projVec.add(organGroup.position);
        }
        _projVec.project(camera);
        if (_projVec.z > 1 || _projVec.z < -1) continue;

        const dotX = ((_projVec.x + 1) / 2) * w;
        const dotY = ((-_projVec.y + 1) / 2) * h;
        const offsetX = dotX < w / 2 ? -18 : 18;
        const labelX = Math.max(75, Math.min(w - 75, dotX + offsetX));
        const labelY = Math.max(70, Math.min(h - 110, dotY - 12));

        // Cull overlapping labels cleanly
        const box = {x: labelX - 64, y: labelY - 14, w: 128, h: 28};
        const overlaps = placedBoxes.some(
          (b) =>
            box.x < b.x + b.w &&
            box.x + box.w > b.x &&
            box.y < b.y + b.h &&
            box.y + box.h > b.y,
        );
        if (overlaps && st.selectedId !== s.id) continue;
        placedBoxes.push(box);

        items.push({
          id: s.id,
          text: s.name[st.lang],
          x: labelX,
          y: labelY,
          dotX,
          dotY,
          visible: true,
        });
      }
      setScreenLabels(items);
    }

    function tick() {
      if (disposed) return;
      if (document.hidden) {
        frameId = requestAnimationFrame(tick);
        return;
      }

      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      updateSceneState(dt);
      renderer.render(scene, camera);

      labelTick++;
      if (labelTick % 3 === 0) {
        updateProjectedLabels();
      }

      if (softwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      clearLongPress();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', handleControlsStart);
      controls.dispose();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointercancel', onPointerCancel);
      renderer.domElement.removeEventListener('dblclick', onDoubleClick);
      renderer.domElement.removeEventListener('contextmenu', onContextMenu);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      sceneRefs.current.rig?.dispose();
      shadowPlane.geometry.dispose();
      (shadowPlane.material as THREE.Material).dispose();
      shadowTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onLoadProgress]);

  if (!webglOk) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-100 dark:bg-[#09111a]">
        <div className="max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <h2 className="text-lg font-semibold mb-2">
            {lang === 'ar' ? 'تعذر تشغيل العرض ثلاثي الأبعاد (WebGL)' : '3D WebGL Renderer Unavailable'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {lang === 'ar'
              ? 'يرجى تفعيل تسريع الرسوميات في المتصفح أو استخدام متصفح حديث، ويمكنك الاستمرار في تصفح المحتوى التشريحي والاختبار والفسيولوجيا.'
              : 'Please enable hardware acceleration or use a modern browser. All anatomy sheets, physiology lab, histology, and quiz modules remain fully accessible.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden select-none">
      {/* Dedicated isolated WebGL canvas mount */}
      <div ref={mountRef} className="w-full h-full" />

      {/* 3D Floating Labels + Leader Lines Overlay */}
      {showLabels && screenLabels.length > 0 && (
        <svg className="pointer-events-none absolute inset-0 w-full h-full z-10">
          {screenLabels.map((lbl) => (
            <g key={`line-${lbl.id}`}>
              <line
                x1={lbl.dotX}
                y1={lbl.dotY}
                x2={lbl.x}
                y2={lbl.y}
                stroke={selectedId === lbl.id ? '#2dd4bf' : 'rgba(148,163,184,0.65)'}
                strokeWidth={selectedId === lbl.id ? 1.8 : 1.1}
              />
              <circle
                cx={lbl.dotX}
                cy={lbl.dotY}
                r={selectedId === lbl.id ? 4 : 2.8}
                fill={selectedId === lbl.id ? '#2dd4bf' : '#f8fafc'}
              />
            </g>
          ))}
        </svg>
      )}

      {showLabels &&
        screenLabels.map((lbl) => {
          const isSel = selectedId === lbl.id;
          return (
            <button
              key={`btn-${lbl.id}`}
              type="button"
              onClick={() => onSelectStructure(lbl.id)}
              onDoubleClick={() => onIsolateStructure(lbl.id)}
              style={{
                transform: `translate3d(${lbl.x}px, ${lbl.y}px, 0) translate(-50%, -50%)`,
              }}
              className={`absolute top-0 left-0 z-10 px-2.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap transition-colors border shadow-sm ${
                isSel
                  ? 'bg-teal-600 text-white border-teal-400'
                  : 'bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-slate-100 border-slate-300 dark:border-slate-700 hover:border-teal-500'
              }`}
            >
              {lbl.text}
            </button>
          );
        })}

      {/* Desktop Hover Tooltip */}
      {hoverInfo && (
        <div
          style={{
            transform: `translate3d(${hoverInfo.x + 14}px, ${hoverInfo.y + 14}px, 0)`,
          }}
          className="pointer-events-none fixed top-0 left-0 z-20 px-3 py-1.5 rounded-lg bg-slate-900/95 text-white border border-slate-700 shadow-lg text-xs"
        >
          <div className="font-semibold">{hoverInfo.name}</div>
          <div className="text-[11px] text-teal-300 italic">{hoverInfo.latin}</div>
        </div>
      )}
    </div>
  );
};
