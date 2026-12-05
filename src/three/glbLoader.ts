import * as THREE from 'three';
import {DRACOLoader} from 'three/addons/loaders/DRACOLoader.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {ANATOMY_MAP} from '../data/anatomyData';
import {MODEL_CONFIG} from '../data/projectInfo';
import {ClinicalVisualOverlay, LayerId, SexMode} from '../types/anatomy';
import {
  createBoneTexture,
  createMuscleStriationTexture,
  createOrganicBumpTexture,
} from './proceduralTextures';
import {OrganHandle, UrinarySceneRig} from './urinaryBuilder';

export interface OrganSpatialAnchor {
  labelAnchor: [number, number, number];
  cameraTarget: [number, number, number];
  cameraPosition: [number, number, number];
}

export interface LoadedGLBRig extends UrinarySceneRig {
  organAnchors: Record<string, OrganSpatialAnchor>;
  isRealAtlasModel: boolean;
}

function resolveStructureId(rawName: string, parentName?: string): string {
  const prefix = rawName.split('__')[0]?.toLowerCase() ?? '';
  if (prefix === 'adrenal_left') return 'adrenal_right';
  if (prefix && ANATOMY_MAP[prefix]) return prefix;

  const candidates = [rawName.toLowerCase(), (parentName ?? '').toLowerCase()];
  for (const name of candidates) {
    if (!name) continue;
    for (const [meshKey, structId] of Object.entries(MODEL_CONFIG.GLB_MESH_NAME_MAP)) {
      if (name.includes(meshKey.toLowerCase())) {
        return structId === 'adrenal_left' ? 'adrenal_right' : structId;
      }
    }
  }
  return 'surrounding_organs';
}

function getMeshLayerAndSex(structId: string): {layer: LayerId; sexSpecific?: SexMode} {
  const info = ANATOMY_MAP[structId];
  if (info) {
    return {layer: info.layer, sexSpecific: info.sexSpecific};
  }
  return {layer: 'surrounding'};
}

/**
 * Loads an optimized .glb urinary anatomy model (supporting Meshopt & Draco compression),
 * maps every mesh to RenalAtlas structure IDs, upgrades materials to wet organic PBR shaders,
 * enables coronal clipping & layer/explode/X-ray/sex/clinical interactions, and computes
 * exact 3D bounding anchors for labels and smooth camera focus.
 */
export async function loadUrinaryGLBRig(
  url: string,
  maxAnisotropy = 4,
  onProgress?: (percent: number) => void,
): Promise<LoadedGLBRig> {
  await MeshoptDecoder.ready;

  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath(MODEL_CONFIG.DRACO_DECODER_PATH);
  dracoLoader.preload();

  const gltfLoader = new GLTFLoader();
  gltfLoader.setDRACOLoader(dracoLoader);
  gltfLoader.setMeshoptDecoder(MeshoptDecoder);

  const gltf = await new Promise<{scene: THREE.Group}>((resolve, reject) => {
    gltfLoader.load(
      url,
      (res) => resolve(res),
      (xhr) => {
        if (xhr.total > 0 && onProgress) {
          onProgress(Math.min(95, Math.round((xhr.loaded / xhr.total) * 90)));
        }
      },
      (err) => reject(err),
    );
  }).finally(() => {
    dracoLoader.dispose();
  });

  const importedScene = gltf.scene;
  importedScene.updateMatrixWorld(true);

  const isPreNormalized = importedScene.children.some(
    (c) => c.name === 'RenalAtlas_OpenSource_Root',
  ) || importedScene.name === 'RenalAtlas_OpenSource_Root';

  // If user uploaded an external unnormalized .glb, fit cleanly into atlas viewport space
  if (!isPreNormalized) {
    const rawBox = new THREE.Box3().setFromObject(importedScene);
    const rawCenter = rawBox.getCenter(new THREE.Vector3());
    const rawSize = rawBox.getSize(new THREE.Vector3());
    const maxDim = Math.max(rawSize.x, rawSize.y, rawSize.z) || 1;
    const scale = 5.0 / maxDim;
    importedScene.position.sub(rawCenter).multiplyScalar(scale);
    importedScene.position.y += 0.72;
    importedScene.scale.setScalar(scale);
    importedScene.updateMatrixWorld(true);
  }

  const root = new THREE.Group();
  root.name = 'UrinaryGLBRigRoot';

  const clipPlane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 10);

  const organicBump = createOrganicBumpTexture(maxAnisotropy);
  const muscleBump = createMuscleStriationTexture(maxAnisotropy);
  const boneTex = createBoneTexture(maxAnisotropy);
  const disposableTexs: THREE.Texture[] = [organicBump, muscleBump, boneTex];
  const disposableMats: THREE.Material[] = [];
  const disposableGeos: THREE.BufferGeometry[] = [];

  const clickableMeshes: THREE.Mesh[] = [];
  const organMap = new Map<
    string,
    {
      group: THREE.Group;
      layer: LayerId;
      sexSpecific?: SexMode;
      materials: THREE.MeshPhysicalMaterial[];
      box: THREE.Box3;
      focusBox: THREE.Box3;
    }
  >();

  // Collect all meshes first so we don't mutate scene tree while traversing
  const rawMeshes: THREE.Mesh[] = [];
  importedScene.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      rawMeshes.push(child as THREE.Mesh);
    }
  });

  for (const mesh of rawMeshes) {
    mesh.updateMatrixWorld(true);
    const structId = resolveStructureId(mesh.name, mesh.parent?.name);
    const {layer, sexSpecific} = getMeshLayerAndSex(structId);

    // Bake world transform cleanly into geometry if not already identity
    const geo = mesh.geometry.clone();
    geo.applyMatrix4(mesh.matrixWorld);
    geo.computeBoundingBox();
    geo.computeBoundingSphere();
    disposableGeos.push(geo);

    const srcMat = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
    const srcStd = srcMat as THREE.MeshStandardMaterial | undefined;
    const baseColor = srcStd?.color ? srcStd.color.clone() : new THREE.Color(0xc85a52);
    const nameLow = mesh.name.toLowerCase();
    const isCapsule = nameLow.includes('__capsule');
    const isSurrounding = layer === 'surrounding';
    const isBone = layer === 'skeleton';
    const isMuscle = layer === 'muscles';
    const isNerve = layer === 'nerves';
    const isInternalKidney =
      nameLow.includes('pyramids') ||
      nameLow.includes('columns') ||
      nameLow.includes('papillae') ||
      nameLow.includes('pelvis') ||
      nameLow.includes('calices') ||
      nameLow.includes('intrarenal');

    const baseOpacity = isCapsule ? 0.2 : isSurrounding ? 0.24 : srcStd?.opacity ?? 1;
    const baseTransparent = baseOpacity < 0.99;

    const physMat = new THREE.MeshPhysicalMaterial({
      color: baseColor,
      map: srcStd?.map ?? null,
      roughness: isBone ? 0.72 : isMuscle ? 0.56 : isCapsule ? 0.16 : 0.36,
      metalness: 0.03,
      clearcoat: isBone ? 0.06 : isMuscle ? 0.22 : isCapsule ? 1.0 : isNerve ? 0.28 : 0.58,
      clearcoatRoughness: isCapsule ? 0.12 : 0.24,
      sheen: isBone || isNerve ? 0 : 0.24,
      sheenRoughness: 0.52,
      sheenColor: new THREE.Color(isSurrounding ? 0xe2e8f0 : 0xffd6d6),
      bumpMap: isBone ? boneTex : isMuscle ? muscleBump : organicBump,
      bumpScale: isBone ? 0.012 : isMuscle ? 0.018 : isCapsule ? 0.004 : 0.009,
      transparent: baseTransparent,
      opacity: baseOpacity,
      depthWrite: !isCapsule && !isSurrounding,
      side: THREE.DoubleSide,
      clippingPlanes: isInternalKidney ? [] : [clipPlane],
      clipShadows: true,
    });
    physMat.userData.baseOpacity = baseOpacity;
    physMat.userData.baseTransparent = baseTransparent;
    physMat.userData.isCapsule = isCapsule;
    disposableMats.push(physMat);

    const newMesh = new THREE.Mesh(geo, physMat);
    newMesh.name = mesh.name;
    newMesh.castShadow = !isSurrounding && !isCapsule;
    newMesh.receiveShadow = !isCapsule;
    newMesh.userData.structureId = structId;
    newMesh.userData.layer = layer;
    newMesh.layers.enable(1);
    clickableMeshes.push(newMesh);

    let entry = organMap.get(structId);
    if (!entry) {
      const group = new THREE.Group();
      group.name = `organ_${structId}`;
      root.add(group);
      entry = {
        group,
        layer,
        sexSpecific,
        materials: [],
        box: new THREE.Box3(),
        focusBox: new THREE.Box3(),
      };
      organMap.set(structId, entry);
    }
    entry.group.add(newMesh);
    entry.materials.push(physMat);
    if (geo.boundingBox) {
      entry.box.union(geo.boundingBox);
      // For bilateral shared entries (renal_pelvis, adrenal_right, renal_vessels), focus on one crisp side
      const c = geo.boundingBox.getCenter(new THREE.Vector3());
      const useFocus =
        (structId === 'renal_pelvis' && c.x >= 0) ||
        (structId === 'adrenal_right' && c.x <= 0) ||
        (structId === 'renal_vessels' && c.x >= -0.15) ||
        (structId !== 'renal_pelvis' && structId !== 'adrenal_right' && structId !== 'renal_vessels');
      if (useFocus) {
        entry.focusBox.union(geo.boundingBox);
      }
    }
  }

  // Register OrganHandles with radial exploded offsets & dynamic camera/label anchors
  const organs: OrganHandle[] = [];
  const organAnchors: Record<string, OrganSpatialAnchor> = {};
  const sceneAnchorCenter = new THREE.Vector3(0, 0.72, -0.15);

  for (const [id, entry] of organMap.entries()) {
    const fBox = entry.focusBox.isEmpty() ? entry.box : entry.focusBox;
    const center = fBox.getCenter(new THREE.Vector3());
    const size = fBox.getSize(new THREE.Vector3());

    // Radial explosion vector away from central torso axis
    const explodeOffset = new THREE.Vector3();
    if (id === 'kidney_right') explodeOffset.set(-0.85, 0.18, 0.12);
    else if (id === 'kidney_left') explodeOffset.set(0.85, 0.18, 0.12);
    else if (id === 'renal_pelvis') explodeOffset.set(0, 0.12, 0.52);
    else if (id === 'adrenal_right') explodeOffset.set(0, 0.48, 0.15);
    else if (id === 'ureter_right') explodeOffset.set(-0.42, 0, 0.25);
    else if (id === 'ureter_left') explodeOffset.set(0.42, 0, 0.25);
    else if (id === 'bladder') explodeOffset.set(0, -0.22, 0.65);
    else if (id === 'prostate') explodeOffset.set(0, -0.45, 0.5);
    else if (id === 'urethra_male' || id === 'urethra_female') explodeOffset.set(0, -0.58, 0.75);
    else if (id === 'uterus') explodeOffset.set(0, -0.18, -0.55);
    else if (id === 'abdominal_aorta') explodeOffset.set(0.16, 0.08, 0.38);
    else if (id === 'inferior_vena_cava') explodeOffset.set(-0.18, 0.05, 0.42);
    else if (id === 'renal_vessels') explodeOffset.set(0, 0.15, 0.48);
    else if (id === 'skeleton_landmarks') explodeOffset.set(0, 0, -0.85);
    else if (id === 'muscles_landmarks') explodeOffset.set(0, 0, -0.45);
    else if (id === 'surrounding_organs') explodeOffset.set(0, 0.25, 0.9);
    else if (id === 'autonomic_nerves') explodeOffset.set(0, 0, -0.35);
    else {
      explodeOffset.copy(center).sub(sceneAnchorCenter).normalize().multiplyScalar(0.5);
    }

    organs.push({
      id,
      layer: entry.layer,
      sexSpecific: entry.sexSpecific,
      group: entry.group,
      basePos: new THREE.Vector3(),
      explodeOffset,
      materials: entry.materials,
    });

    const maxExtent = Math.max(size.x, size.y, size.z, 0.35);
    const camDist = THREE.MathUtils.clamp(maxExtent * 2.55, 1.85, 5.4);
    const sideShift = center.x < -0.18 ? -0.45 : center.x > 0.18 ? 0.45 : 0.25;

    organAnchors[id] = {
      labelAnchor: [
        center.x + (center.x < 0 ? -size.x * 0.2 : size.x * 0.2),
        center.y + size.y * 0.22,
        center.z + size.z * 0.35,
      ],
      cameraTarget: [center.x, center.y, center.z],
      cameraPosition: [center.x + sideShift, center.y + Math.min(0.45, size.y * 0.25), center.z + camDist],
    };
  }

  // Anchor 'nephron' callout right onto the upper lateral cortex of the real left kidney
  const leftKidneyEntry = organMap.get('kidney_left');
  if (leftKidneyEntry) {
    const lkBox = leftKidneyEntry.box;
    const lkC = lkBox.getCenter(new THREE.Vector3());
    const lkS = lkBox.getSize(new THREE.Vector3());
    organAnchors.nephron = {
      labelAnchor: [lkC.x + lkS.x * 0.42, lkC.y + lkS.y * 0.28, lkC.z + 0.12],
      cameraTarget: [lkC.x + 0.1, lkC.y + 0.15, lkC.z],
      cameraPosition: [lkC.x + 0.9, lkC.y + 0.3, lkC.z + 1.85],
    };
  }

  // X-Ray translucent torso shell sized cleanly around the real body landmarks
  const torsoPts = [
    new THREE.Vector2(0.01, -1.9),
    new THREE.Vector2(1.18, -1.45),
    new THREE.Vector2(1.42, -0.55),
    new THREE.Vector2(1.26, 0.75),
    new THREE.Vector2(1.52, 2.25),
    new THREE.Vector2(1.55, 3.0),
    new THREE.Vector2(0.01, 3.2),
  ];
  const torsoGeo = new THREE.LatheGeometry(torsoPts, 36);
  torsoGeo.scale(1.12, 1, 0.64);
  const torsoMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    roughness: 0.2,
    metalness: 0.05,
    transparent: true,
    opacity: 0.12,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const xrayShell = new THREE.Mesh(torsoGeo, torsoMat);
  xrayShell.position.set(0, 0, -0.1);
  xrayShell.visible = false;
  xrayShell.renderOrder = 20;
  root.add(xrayShell);
  disposableGeos.push(torsoGeo);
  disposableMats.push(torsoMat);

  // Clinical visual overlays anchored accurately to the real GLB kidneys/ureter/bladder
  const rkCenter = organMap.get('kidney_right')?.box.getCenter(new THREE.Vector3()) ?? new THREE.Vector3(-0.64, 1.66, -0.31);
  const lkCenter = organMap.get('kidney_left')?.box.getCenter(new THREE.Vector3()) ?? new THREE.Vector3(0.63, 1.84, -0.31);
  const lkSize = organMap.get('kidney_left')?.box.getSize(new THREE.Vector3()) ?? new THREE.Vector3(0.58, 0.86, 0.6);
  const ruBox = organMap.get('ureter_right')?.box;
  const ruMin = ruBox?.min ?? new THREE.Vector3(-0.45, -0.55, -0.25);
  const ruMax = ruBox?.max ?? new THREE.Vector3(-0.1, 1.5, 0.1);

  const stonesOverlay = new THREE.Group();
  const stoneMat = new THREE.MeshPhysicalMaterial({
    color: 0xfbbf24,
    roughness: 0.6,
    clearcoat: 0.25,
    emissive: 0x92400e,
    emissiveIntensity: 0.35,
  });
  const stonePoints = [
    new THREE.Vector3(rkCenter.x + 0.12, rkCenter.y - 0.12, rkCenter.z + 0.08), // UPJ
    new THREE.Vector3((ruMin.x + ruMax.x) * 0.5, (ruMin.y + ruMax.y) * 0.45, (ruMin.z + ruMax.z) * 0.5 + 0.05), // Iliac crossing
    new THREE.Vector3(ruMax.x - 0.04, ruMin.y + 0.12, ruMax.z), // UVJ
  ];
  stonePoints.forEach((pt, idx) => {
    const stGeo = new THREE.DodecahedronGeometry(0.068 - idx * 0.006, 1);
    const st = new THREE.Mesh(stGeo, stoneMat);
    st.position.copy(pt);
    stonesOverlay.add(st);
    disposableGeos.push(stGeo);
  });
  stonesOverlay.visible = false;
  root.add(stonesOverlay);

  const hydroOverlay = new THREE.Group();
  const hydroMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    roughness: 0.15,
    clearcoat: 0.85,
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
  });
  const hydroGeo = new THREE.SphereGeometry(0.24, 24, 20);
  const hydroPelvis = new THREE.Mesh(hydroGeo, hydroMat);
  hydroPelvis.position.set(rkCenter.x + 0.14, rkCenter.y - 0.06, rkCenter.z + 0.06);
  hydroPelvis.scale.set(1.15, 1.32, 0.82);
  hydroOverlay.add(hydroPelvis);
  hydroOverlay.visible = false;
  root.add(hydroOverlay);
  disposableGeos.push(hydroGeo);

  const pkdOverlay = new THREE.Group();
  const cystMat = new THREE.MeshPhysicalMaterial({
    color: 0xeab308,
    roughness: 0.2,
    clearcoat: 0.85,
    transparent: true,
    opacity: 0.72,
  });
  const cystOffsets: [number, number, number, number][] = [
    [0.18, 0.24, 0.16, 0.11],
    [0.24, -0.02, 0.12, 0.13],
    [0.1, -0.26, 0.14, 0.11],
    [-0.12, 0.26, 0.14, 0.095],
    [0.2, -0.18, -0.12, 0.12],
    [0.02, 0.04, 0.22, 0.1],
  ];
  cystOffsets.forEach(([ox, oy, oz, r]) => {
    const cystGeo = new THREE.SphereGeometry(r, 18, 14);
    const cyst = new THREE.Mesh(cystGeo, cystMat);
    cyst.position.set(
      lkCenter.x + ox * (lkSize.x / 0.58),
      lkCenter.y + oy * (lkSize.y / 0.86),
      lkCenter.z + oz,
    );
    pkdOverlay.add(cyst);
    disposableGeos.push(cystGeo);
  });
  pkdOverlay.visible = false;
  root.add(pkdOverlay);

  disposableMats.push(stoneMat, hydroMat, cystMat);

  const applySexMode = (sex: SexMode) => {
    organs.forEach((o) => {
      if (o.sexSpecific) {
        o.group.visible = o.sexSpecific === sex;
      }
    });
  };

  const applyClinicalOverlay = (mode: ClinicalVisualOverlay) => {
    stonesOverlay.visible = mode === 'stones';
    hydroOverlay.visible = mode === 'hydronephrosis';
    pkdOverlay.visible = mode === 'pkd';
  };

  applySexMode('male');

  const dispose = () => {
    disposableGeos.forEach((g) => g.dispose());
    disposableMats.forEach((m) => m.dispose());
    disposableTexs.forEach((t) => t.dispose());
  };

  return {
    root,
    organs,
    clickableMeshes,
    clipPlane,
    xrayShell,
    clinicalOverlays: {
      stones: stonesOverlay,
      hydronephrosis: hydroOverlay,
      pkd: pkdOverlay,
    },
    applySexMode,
    applyClinicalOverlay,
    dispose,
    organAnchors,
    isRealAtlasModel: isPreNormalized,
  };
}
