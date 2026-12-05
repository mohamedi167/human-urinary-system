import * as THREE from 'three';
import {ClinicalVisualOverlay, LayerId, SexMode} from '../types/anatomy';
import {
  createBoneTexture,
  createMuscleStriationTexture,
  createOrganicBumpTexture,
} from './proceduralTextures';

export interface OrganHandle {
  id: string;
  layer: LayerId;
  sexSpecific?: SexMode;
  group: THREE.Group;
  basePos: THREE.Vector3;
  explodeOffset: THREE.Vector3;
  materials: THREE.MeshPhysicalMaterial[];
}

export interface UrinarySceneRig {
  root: THREE.Group;
  organs: OrganHandle[];
  clickableMeshes: THREE.Mesh[];
  clipPlane: THREE.Plane;
  xrayShell: THREE.Mesh;
  clinicalOverlays: {
    stones: THREE.Group;
    hydronephrosis: THREE.Group;
    pkd: THREE.Group;
  };
  applySexMode: (sex: SexMode) => void;
  applyClinicalOverlay: (mode: ClinicalVisualOverlay) => void;
  dispose: () => void;
}

function tagInteractive(obj: THREE.Object3D, structureId: string, layer: LayerId, clickables: THREE.Mesh[]) {
  obj.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      const m = child as THREE.Mesh;
      m.userData.structureId = structureId;
      m.userData.layer = layer;
      m.layers.enable(1);
      clickables.push(m);
    }
  });
}

function makeTissueMaterial(
  color: number,
  opts: {
    roughness?: number;
    clearcoat?: number;
    bumpMap?: THREE.Texture;
    bumpScale?: number;
    transparent?: boolean;
    opacity?: number;
    side?: THREE.Side;
    clippingPlanes?: THREE.Plane[];
    sheen?: number;
    sheenColor?: number;
  } = {},
): THREE.MeshPhysicalMaterial {
  const mat = new THREE.MeshPhysicalMaterial({
    color,
    roughness: opts.roughness ?? 0.36,
    metalness: 0.02,
    clearcoat: opts.clearcoat ?? 0.48,
    clearcoatRoughness: 0.24,
    sheen: opts.sheen ?? 0.25,
    sheenRoughness: 0.55,
    sheenColor: new THREE.Color(opts.sheenColor ?? 0xffd5d5),
    bumpMap: opts.bumpMap ?? null,
    bumpScale: opts.bumpScale ?? 0.015,
    transparent: opts.transparent ?? false,
    opacity: opts.opacity ?? 1,
    side: opts.side ?? THREE.FrontSide,
    clippingPlanes: opts.clippingPlanes ?? [],
    clipShadows: true,
  });
  mat.userData.baseOpacity = opts.opacity ?? 1;
  mat.userData.baseTransparent = opts.transparent ?? false;
  return mat;
}

/**
 * Builds an anatomically sculpted bean-shaped kidney geometry with concave medial hilum.
 */
function createBeanKidneyGeometry(isRight: boolean, scale = 1): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(0.56 * scale, 40, 32);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  const medialSign = isRight ? 1 : -1; // right kidney is at -X, so its medial border faces +X

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    // Elongate vertically (renal length ~11 cm vs width ~6 cm vs thickness ~3.5 cm)
    v.y *= 1.52;
    v.x *= 0.88;
    v.z *= 0.62;

    // Curve superior and inferior poles slightly medially (classic bean curvature)
    const poleCurve = Math.pow(Math.abs(v.y) / (0.85 * scale), 1.8) * 0.14 * scale;
    v.x += medialSign * poleCurve;

    // Carve concave renal hilum along the medial mid-border
    const distY = v.y / (0.42 * scale);
    const onMedial = v.x * medialSign > 0;
    if (onMedial) {
      const hilumFactor = Math.exp(-distY * distY * 1.45);
      v.x -= medialSign * hilumFactor * 0.28 * scale;
    }

    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a single detailed kidney composite group (Capsule, Cortex, Medullary Pyramids,
 * Renal Columns, Calyces & Pelvis) so cross-section clipping reveals internal anatomy!
 */
function buildKidneyComposite(
  isRight: boolean,
  clipPlane: THREE.Plane,
  bumpTex: THREE.Texture,
  clickables: THREE.Mesh[],
): {
  kidneyGroup: THREE.Group;
  pelvisGroup: THREE.Group;
  kidneyMats: THREE.MeshPhysicalMaterial[];
  pelvisMats: THREE.MeshPhysicalMaterial[];
} {
  const kidneyGroup = new THREE.Group();
  const pelvisGroup = new THREE.Group();
  const kidneyMats: THREE.MeshPhysicalMaterial[] = [];
  const pelvisMats: THREE.MeshPhysicalMaterial[] = [];

  const medialSign = isRight ? 1 : -1;

  // 1. Outer Cortex & Fibrous Capsule (clipped cleanly to show interior when sectioned)
  const outerMat = makeTissueMaterial(0x8e2c38, {
    roughness: 0.3,
    clearcoat: 0.58,
    bumpMap: bumpTex,
    bumpScale: 0.018,
    side: THREE.DoubleSide,
    clippingPlanes: [clipPlane],
  });
  kidneyMats.push(outerMat);
  const outerGeo = createBeanKidneyGeometry(isRight, 1.0);
  const outerMesh = new THREE.Mesh(outerGeo, outerMat);
  outerMesh.castShadow = true;
  outerMesh.receiveShadow = true;
  kidneyGroup.add(outerMesh);

  // 2. Inner Cortex / Corticomedullary Rim (visible on cut surface)
  const innerCortexMat = makeTissueMaterial(0xb44c54, {
    roughness: 0.42,
    clearcoat: 0.3,
    side: THREE.DoubleSide,
    clippingPlanes: [clipPlane],
  });
  kidneyMats.push(innerCortexMat);
  const innerCortexGeo = createBeanKidneyGeometry(isRight, 0.91);
  const innerCortexMesh = new THREE.Mesh(innerCortexGeo, innerCortexMat);
  kidneyGroup.add(innerCortexMesh);

  // 3. Medullary Pyramids (8 triangular cones radiating toward the renal sinus)
  const pyramidMat = makeTissueMaterial(0x611924, {
    roughness: 0.45,
    clearcoat: 0.25,
    side: THREE.DoubleSide,
    clippingPlanes: [clipPlane],
  });
  kidneyMats.push(pyramidMat);

  const pyramidCount = 8;
  for (let i = 0; i < pyramidCount; i++) {
    const t = i / (pyramidCount - 1);
    const angle = THREE.MathUtils.lerp(-Math.PI * 0.42, Math.PI * 0.42, t);
    const pyGeo = new THREE.ConeGeometry(0.11, 0.28, 12);
    const pyMesh = new THREE.Mesh(pyGeo, pyramidMat);

    // Position radially inside cortex, apex pointing medially toward renal pelvis
    const radius = 0.29;
    pyMesh.position.set(
      -medialSign * Math.cos(angle) * radius + medialSign * 0.06,
      Math.sin(angle) * 0.52,
      0,
    );
    // Rotate so cone tip aims medially into the calyx
    pyMesh.rotation.z = isRight
      ? -Math.PI / 2 + angle * 0.72
      : Math.PI / 2 - angle * 0.72;
    pyMesh.scale.set(1, 1, 0.65);
    kidneyGroup.add(pyMesh);
  }

  // 4. Renal Sinus / Calyces / Funnel Pelvis (separate selectable sub-group for 'renal_pelvis')
  const pelvisMat = makeTissueMaterial(0xe5b8b4, {
    roughness: 0.34,
    clearcoat: 0.45,
    side: THREE.DoubleSide,
    clippingPlanes: [clipPlane],
  });
  pelvisMats.push(pelvisMat);

  // Funnel-shaped Renal Pelvis at hilum
  const pelvisCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(medialSign * 0.08, 0.02, 0),
    new THREE.Vector3(medialSign * 0.24, -0.05, 0.01),
    new THREE.Vector3(medialSign * 0.38, -0.22, 0.02),
  ]);
  const pelvisGeo = new THREE.TubeGeometry(pelvisCurve, 18, 0.085, 12, false);
  // Taper radii along curve
  const pPos = pelvisGeo.attributes.position;
  for (let i = 0; i < pPos.count; i++) {
    const x = pPos.getX(i) * medialSign;
    if (x < 0.2) {
      pPos.setY(i, pPos.getY(i) * 1.45);
      pPos.setZ(i, pPos.getZ(i) * 0.75);
    }
  }
  pelvisGeo.computeVertexNormals();
  const pelvisMesh = new THREE.Mesh(pelvisGeo, pelvisMat);
  pelvisMesh.castShadow = true;
  pelvisGroup.add(pelvisMesh);

  // Major & Minor Calyces branching to meet pyramids
  const calyxAngles = [-0.65, -0.22, 0.22, 0.65];
  calyxAngles.forEach((a) => {
    const cCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(medialSign * 0.14, 0, 0),
      new THREE.Vector3(medialSign * 0.02, Math.sin(a) * 0.22, 0),
      new THREE.Vector3(-medialSign * 0.12 * Math.cos(a), Math.sin(a) * 0.38, 0),
    ]);
    const cGeo = new THREE.TubeGeometry(cCurve, 14, 0.042, 10, false);
    const cMesh = new THREE.Mesh(cGeo, pelvisMat);
    pelvisGroup.add(cMesh);

    // Calyceal cup
    const cupGeo = new THREE.CylinderGeometry(0.068, 0.036, 0.08, 12, 1, true);
    const cup = new THREE.Mesh(cupGeo, pelvisMat);
    cup.position.set(-medialSign * 0.14 * Math.cos(a), Math.sin(a) * 0.4, 0);
    cup.rotation.z = isRight ? -Math.PI / 2 + a * 0.6 : Math.PI / 2 - a * 0.6;
    pelvisGroup.add(cup);
  });

  // 5. Microscopic Nephron Visual Cue (on left kidney upper pole for interactive discovery)
  if (!isRight) {
    const nephronCueMat = makeTissueMaterial(0x2dd4bf, {
      roughness: 0.25,
      clearcoat: 0.7,
    });
    const cueMesh = new THREE.Mesh(new THREE.SphereGeometry(0.065, 16, 16), nephronCueMat);
    cueMesh.position.set(0.22, 0.22, 0.28);
    cueMesh.name = 'nephron_marker';
    tagInteractive(cueMesh, 'nephron', 'urinary', clickables);
    kidneyGroup.add(cueMesh);
  }

  return {kidneyGroup, pelvisGroup, kidneyMats, pelvisMats};
}

export function buildProceduralUrinarySystem(maxAnisotropy = 4): UrinarySceneRig {
  const root = new THREE.Group();
  const organs: OrganHandle[] = [];
  const clickableMeshes: THREE.Mesh[] = [];
  const disposableGeos: THREE.BufferGeometry[] = [];
  const disposableMats: THREE.Material[] = [];
  const disposableTexs: THREE.Texture[] = [];

  const clipPlane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 10);

  const organicBump = createOrganicBumpTexture(maxAnisotropy);
  const muscleTex = createMuscleStriationTexture(maxAnisotropy);
  const boneTex = createBoneTexture(maxAnisotropy);
  disposableTexs.push(organicBump, muscleTex, boneTex);

  const registerOrgan = (
    id: string,
    layer: LayerId,
    group: THREE.Group,
    explodeOffset: THREE.Vector3,
    materials: THREE.MeshPhysicalMaterial[],
    sexSpecific?: SexMode,
  ) => {
    tagInteractive(group, id, layer, clickableMeshes);
    root.add(group);
    organs.push({
      id,
      layer,
      sexSpecific,
      group,
      basePos: group.position.clone(),
      explodeOffset,
      materials,
    });
    materials.forEach((m) => disposableMats.push(m));
  };

  // =========================================================================
  // 1. RIGHT & LEFT KIDNEYS + RENAL PELVIS/CALYCES
  // Right kidney at -X (anatomical right faces viewer's left), lower by ~0.22 units
  // =========================================================================
  const rightComposite = buildKidneyComposite(true, clipPlane, organicBump, clickableMeshes);
  rightComposite.kidneyGroup.position.set(-1.18, 1.82, 0);
  rightComposite.kidneyGroup.rotation.set(0.05, 0.14, 0.12);
  registerOrgan('kidney_right', 'urinary', rightComposite.kidneyGroup, new THREE.Vector3(-0.9, 0.2, 0.15), rightComposite.kidneyMats);

  rightComposite.pelvisGroup.position.set(-1.18, 1.82, 0);
  rightComposite.pelvisGroup.rotation.set(0.05, 0.14, 0.12);
  registerOrgan('renal_pelvis', 'urinary', rightComposite.pelvisGroup, new THREE.Vector3(-0.65, 0.15, 0.35), rightComposite.pelvisMats);

  const leftComposite = buildKidneyComposite(false, clipPlane, organicBump, clickableMeshes);
  leftComposite.kidneyGroup.position.set(1.18, 2.04, 0);
  leftComposite.kidneyGroup.rotation.set(0.05, -0.14, -0.12);
  registerOrgan('kidney_left', 'urinary', leftComposite.kidneyGroup, new THREE.Vector3(0.9, 0.2, 0.15), leftComposite.kidneyMats);

  leftComposite.pelvisGroup.position.set(1.18, 2.04, 0);
  leftComposite.pelvisGroup.rotation.set(0.05, -0.14, -0.12);
  registerOrgan('renal_pelvis', 'urinary', leftComposite.pelvisGroup, new THREE.Vector3(0.65, 0.15, 0.35), leftComposite.pelvisMats);

  // =========================================================================
  // 2. ADRENAL (SUPRARENAL) GLANDS (Right pyramidal, Left crescentic)
  // =========================================================================
  const adrenalGroup = new THREE.Group();
  const adrenalMat = makeTissueMaterial(0xd9a13b, {
    roughness: 0.42,
    clearcoat: 0.38,
    bumpMap: organicBump,
    bumpScale: 0.02,
  });

  // Right pyramidal gland
  const rAdrenalGeo = new THREE.ConeGeometry(0.24, 0.34, 5);
  rAdrenalGeo.scale(1.15, 0.85, 0.65);
  const rAdrenal = new THREE.Mesh(rAdrenalGeo, adrenalMat);
  rAdrenal.position.set(-1.02, 2.74, 0.04);
  rAdrenal.rotation.set(0.1, 0.2, 0.18);
  rAdrenal.castShadow = true;
  adrenalGroup.add(rAdrenal);

  // Left semilunar crescentic gland
  const lAdrenalGeo = new THREE.SphereGeometry(0.24, 20, 16);
  lAdrenalGeo.scale(1.1, 0.72, 0.55);
  const lAdrenal = new THREE.Mesh(lAdrenalGeo, adrenalMat);
  lAdrenal.position.set(0.98, 2.94, 0.04);
  lAdrenal.rotation.set(0.1, -0.2, -0.45);
  lAdrenal.castShadow = true;
  adrenalGroup.add(lAdrenal);

  registerOrgan('adrenal_right', 'urinary', adrenalGroup, new THREE.Vector3(0, 0.85, 0.2), [adrenalMat]);

  // =========================================================================
  // 3. URETERS (Right & Left with gentle S-curve + 3 constrictions)
  // =========================================================================
  const buildUreter = (isRight: boolean) => {
    const s = isRight ? -1 : 1;
    const startY = isRight ? 1.58 : 1.78;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(s * 0.82, startY, 0.02),       // PUJ constriction #1
      new THREE.Vector3(s * 0.78, 0.92, -0.05),        // Descending on psoas
      new THREE.Vector3(s * 0.84, 0.25, 0.04),         // Crossing pelvic brim / iliacs (#2)
      new THREE.Vector3(s * 0.72, -0.58, 0.14),        // Pelvic curve posteriorly
      new THREE.Vector3(s * 0.34, -1.16, 0.42),        // Oblique VUJ entry into trigone (#3)
    ]);
    const geo = new THREE.TubeGeometry(curve, 56, 0.048, 14, false);
    const mat = makeTissueMaterial(0xd8888d, {
      roughness: 0.32,
      clearcoat: 0.52,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    const grp = new THREE.Group();
    grp.add(mesh);

    // Subtle constriction collars (anatomical reference points)
    const ringMat = makeTissueMaterial(0xef4444, {roughness: 0.4, transparent: true, opacity: 0.35});
    [0.02, 0.5, 0.96].forEach((t) => {
      const pt = curve.getPoint(t);
      const tan = curve.getTangent(t);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.056, 0.011, 8, 20), ringMat);
      ring.position.copy(pt);
      ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tan);
      grp.add(ring);
    });

    registerOrgan(
      isRight ? 'ureter_right' : 'ureter_left',
      'urinary',
      grp,
      new THREE.Vector3(s * 0.45, 0, 0.4),
      [mat, ringMat],
    );
    return curve;
  };

  const rightUreterCurve = buildUreter(true);
  buildUreter(false);

  // =========================================================================
  // 4. URINARY BLADDER (Detrusor wall, mucosa, trigone, orifices)
  // =========================================================================
  const bladderGroup = new THREE.Group();
  bladderGroup.position.set(0, -1.24, 0.54);

  const bladderOuterMat = makeTissueMaterial(0xc4636c, {
    roughness: 0.34,
    clearcoat: 0.5,
    bumpMap: organicBump,
    bumpScale: 0.014,
    side: THREE.DoubleSide,
    clippingPlanes: [clipPlane],
  });
  const bladderInnerMat = makeTissueMaterial(0xe08d93, {
    roughness: 0.42,
    clearcoat: 0.35,
    side: THREE.DoubleSide,
    clippingPlanes: [clipPlane],
  });
  const trigoneMat = makeTissueMaterial(0xf2b5b8, {
    roughness: 0.3,
    clearcoat: 0.45,
    side: THREE.DoubleSide,
  });

  // Outer muscular dome
  const bOuterGeo = new THREE.SphereGeometry(0.52, 36, 28);
  bOuterGeo.scale(1.06, 0.92, 0.95);
  const bOuterMesh = new THREE.Mesh(bOuterGeo, bladderOuterMat);
  bOuterMesh.castShadow = true;
  bOuterMesh.receiveShadow = true;
  bladderGroup.add(bOuterMesh);

  // Inner urothelial cavity (slightly smaller, visible when sectioned!)
  const bInnerGeo = new THREE.SphereGeometry(0.43, 32, 24);
  bInnerGeo.scale(1.04, 0.88, 0.92);
  const bInnerMesh = new THREE.Mesh(bInnerGeo, bladderInnerMat);
  bladderGroup.add(bInnerMesh);

  // Smooth triangular Trigone on posterior-inferior internal wall
  const trigoneShape = new THREE.Shape();
  trigoneShape.moveTo(-0.18, 0.1);
  trigoneShape.lineTo(0.18, 0.1);
  trigoneShape.lineTo(0, -0.24);
  trigoneShape.closePath();
  const trigoneGeo = new THREE.ShapeGeometry(trigoneShape);
  const trigoneMesh = new THREE.Mesh(trigoneGeo, trigoneMat);
  trigoneMesh.position.set(0, -0.06, -0.28);
  trigoneMesh.rotation.x = -0.35;
  bladderGroup.add(trigoneMesh);

  // Urachus / Median umbilical ligament apex
  const urachusGeo = new THREE.CylinderGeometry(0.025, 0.045, 0.35, 10);
  const urachusMesh = new THREE.Mesh(urachusGeo, bladderOuterMat);
  urachusMesh.position.set(0, 0.56, 0.08);
  urachusMesh.rotation.x = 0.25;
  bladderGroup.add(urachusMesh);

  registerOrgan(
    'bladder',
    'urinary',
    bladderGroup,
    new THREE.Vector3(0, -0.4, 0.85),
    [bladderOuterMat, bladderInnerMat, trigoneMat],
  );

  // =========================================================================
  // 5. MALE PELVIC ANATOMY (Prostate, Seminal Vesicles, Long S-curved Urethra)
  // =========================================================================
  const prostateGroup = new THREE.Group();
  const prostateMat = makeTissueMaterial(0xb9686f, {
    roughness: 0.38,
    clearcoat: 0.42,
    bumpMap: organicBump,
  });
  const svMat = makeTissueMaterial(0xc88a7d, {roughness: 0.4, clearcoat: 0.35});

  const prostateGeo = new THREE.SphereGeometry(0.24, 24, 20);
  prostateGeo.scale(1.12, 0.88, 0.95);
  const prostateMesh = new THREE.Mesh(prostateGeo, prostateMat);
  prostateMesh.position.set(0, -1.78, 0.52);
  prostateMesh.castShadow = true;
  prostateGroup.add(prostateMesh);

  [-1, 1].forEach((side) => {
    const svGeo = new THREE.CapsuleGeometry(0.075, 0.22, 8, 14);
    const svMesh = new THREE.Mesh(svGeo, svMat);
    svMesh.position.set(side * 0.24, -1.52, 0.22);
    svMesh.rotation.set(0.55, 0, side * -0.52);
    prostateGroup.add(svMesh);
  });
  registerOrgan('prostate', 'urinary', prostateGroup, new THREE.Vector3(0, -0.65, 0.7), [prostateMat, svMat], 'male');

  const maleUrethraGroup = new THREE.Group();
  const maleUrethraMat = makeTissueMaterial(0xda7f88, {roughness: 0.32, clearcoat: 0.5});
  const mCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -1.62, 0.52), // Prostatic
    new THREE.Vector3(0, -1.96, 0.52), // Membranous (narrowest)
    new THREE.Vector3(0, -2.2, 0.68),  // Bulbar
    new THREE.Vector3(0, -2.14, 1.08), // Spongy/Penile
    new THREE.Vector3(0, -2.36, 1.38), // Navicular / Meatus
  ]);
  const mTubeGeo = new THREE.TubeGeometry(mCurve, 40, 0.044, 14, false);
  const mTube = new THREE.Mesh(mTubeGeo, maleUrethraMat);
  mTube.castShadow = true;
  maleUrethraGroup.add(mTube);
  registerOrgan('urethra_male', 'urinary', maleUrethraGroup, new THREE.Vector3(0, -0.85, 0.95), [maleUrethraMat], 'male');

  // =========================================================================
  // 6. FEMALE PELVIC ANATOMY (Short Urethra, Uterus, Vagina, Ovaries/Tubes)
  // =========================================================================
  const femaleUrethraGroup = new THREE.Group();
  const femaleUrethraMat = makeTissueMaterial(0xdc828a, {roughness: 0.32, clearcoat: 0.5});
  const fCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -1.64, 0.52),
    new THREE.Vector3(0, -1.88, 0.58),
    new THREE.Vector3(0, -2.04, 0.65),
  ]);
  const fTube = new THREE.Mesh(new THREE.TubeGeometry(fCurve, 20, 0.046, 14, false), femaleUrethraMat);
  femaleUrethraGroup.add(fTube);
  registerOrgan('urethra_female', 'urinary', femaleUrethraGroup, new THREE.Vector3(0, -0.75, 0.9), [femaleUrethraMat], 'female');

  const uterusGroup = new THREE.Group();
  const uterusMat = makeTissueMaterial(0xb95363, {roughness: 0.38, clearcoat: 0.4, bumpMap: organicBump});
  const ovaryMat = makeTissueMaterial(0xe2b887, {roughness: 0.42, clearcoat: 0.3});

  // Anteverted Uterus body + fundus
  const uBodyGeo = new THREE.SphereGeometry(0.32, 24, 20);
  uBodyGeo.scale(1.05, 1.25, 0.72);
  const uBody = new THREE.Mesh(uBodyGeo, uterusMat);
  uBody.position.set(0, -1.04, 0.14);
  uBody.rotation.x = 0.68;
  uBody.castShadow = true;
  uterusGroup.add(uBody);

  // Vaginal canal posterior to female urethra
  const vagCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -1.35, 0.06),
    new THREE.Vector3(0, -1.75, 0.25),
    new THREE.Vector3(0, -2.05, 0.42),
  ]);
  const vagMesh = new THREE.Mesh(new THREE.TubeGeometry(vagCurve, 20, 0.12, 14, false), uterusMat);
  uterusGroup.add(vagMesh);

  // Fallopian tubes & Ovaries
  [-1, 1].forEach((s) => {
    const tCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(s * 0.25, -0.84, 0.22),
      new THREE.Vector3(s * 0.56, -0.82, 0.12),
      new THREE.Vector3(s * 0.68, -0.96, 0.02),
    ]);
    uterusGroup.add(new THREE.Mesh(new THREE.TubeGeometry(tCurve, 16, 0.032, 10, false), uterusMat));
    const ov = new THREE.Mesh(new THREE.SphereGeometry(0.1, 14, 12), ovaryMat);
    ov.scale.set(1.2, 0.85, 0.75);
    ov.position.set(s * 0.66, -1.05, 0.02);
    uterusGroup.add(ov);
  });

  registerOrgan('uterus', 'urinary', uterusGroup, new THREE.Vector3(0, -0.5, -0.45), [uterusMat, ovaryMat], 'female');

  // =========================================================================
  // 7. VASCULATURE (Abdominal Aorta, IVC, Renal Arteries & Veins, Iliacs)
  // =========================================================================
  const arteryMat = makeTissueMaterial(0xc8232c, {roughness: 0.3, clearcoat: 0.52});
  const veinMat = makeTissueMaterial(0x28569c, {roughness: 0.32, clearcoat: 0.5});

  // Abdominal Aorta + Iliac bifurcation
  const aortaGroup = new THREE.Group();
  const aortaMainCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.1, 3.25, -0.1),
    new THREE.Vector3(0.11, 2.0, -0.08),
    new THREE.Vector3(0.08, 0.65, -0.05),
  ]);
  aortaGroup.add(new THREE.Mesh(new THREE.TubeGeometry(aortaMainCurve, 32, 0.12, 16, false), arteryMat));

  // Common + External/Internal Iliac Arteries
  [-1, 1].forEach((s) => {
    const iliacCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.08, 0.68, -0.05),
      new THREE.Vector3(s * 0.52, 0.18, 0.0),
      new THREE.Vector3(s * 0.92, -0.45, 0.12),
    ]);
    aortaGroup.add(new THREE.Mesh(new THREE.TubeGeometry(iliacCurve, 24, 0.072, 12, false), arteryMat));
    const intIliac = new THREE.CatmullRomCurve3([
      new THREE.Vector3(s * 0.52, 0.18, 0.0),
      new THREE.Vector3(s * 0.48, -0.48, -0.04),
      new THREE.Vector3(s * 0.35, -1.08, 0.32),
    ]);
    aortaGroup.add(new THREE.Mesh(new THREE.TubeGeometry(intIliac, 18, 0.042, 10, false), arteryMat));
  });
  registerOrgan('abdominal_aorta', 'vessels', aortaGroup, new THREE.Vector3(0.15, 0.1, 0.35), [arteryMat]);

  // Inferior Vena Cava (IVC) + Iliac veins
  const ivcGroup = new THREE.Group();
  const ivcCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.2, 3.28, -0.06),
    new THREE.Vector3(-0.2, 2.0, -0.05),
    new THREE.Vector3(-0.18, 0.52, -0.08),
  ]);
  ivcGroup.add(new THREE.Mesh(new THREE.TubeGeometry(ivcCurve, 32, 0.145, 16, false), veinMat));

  [-1, 1].forEach((s) => {
    const iliacV = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.18, 0.54, -0.08),
      new THREE.Vector3(s * 0.56, 0.08, -0.06),
      new THREE.Vector3(s * 0.95, -0.52, 0.06),
    ]);
    ivcGroup.add(new THREE.Mesh(new THREE.TubeGeometry(iliacV, 24, 0.08, 12, false), veinMat));
  });
  registerOrgan('inferior_vena_cava', 'vessels', ivcGroup, new THREE.Vector3(-0.2, 0.1, 0.45), [veinMat]);

  // Renal Arteries & Veins (Vein anterior, Artery middle, Pelvis posterior!)
  const renalVesselsGroup = new THREE.Group();
  const rArtCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.08, 1.92, -0.08),
    new THREE.Vector3(-0.35, 1.9, -0.14), // passes POSTERIOR to IVC
    new THREE.Vector3(-0.82, 1.85, 0.0),
  ]);
  renalVesselsGroup.add(new THREE.Mesh(new THREE.TubeGeometry(rArtCurve, 22, 0.056, 12, false), arteryMat));

  const lArtCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.12, 2.08, -0.08),
    new THREE.Vector3(0.48, 2.06, -0.04),
    new THREE.Vector3(0.84, 2.04, 0.0),
  ]);
  renalVesselsGroup.add(new THREE.Mesh(new THREE.TubeGeometry(lArtCurve, 20, 0.056, 12, false), arteryMat));

  // Right Renal Vein (short, anterior)
  const rVeinCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.2, 1.88, -0.02),
    new THREE.Vector3(-0.55, 1.86, 0.08),
    new THREE.Vector3(-0.84, 1.84, 0.09),
  ]);
  renalVesselsGroup.add(new THREE.Mesh(new THREE.TubeGeometry(rVeinCurve, 18, 0.066, 12, false), veinMat));

  // Left Renal Vein (longer, crosses ANTERIOR to aorta)
  const lVeinCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.18, 2.02, -0.01),
    new THREE.Vector3(0.14, 2.04, 0.12), // anterior to aorta!
    new THREE.Vector3(0.84, 2.04, 0.09),
  ]);
  renalVesselsGroup.add(new THREE.Mesh(new THREE.TubeGeometry(lVeinCurve, 24, 0.066, 12, false), veinMat));

  // Gonadal vessels descending across ureters
  [-1, 1].forEach((s) => {
    const gArt = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.1, 1.55, 0.02),
      new THREE.Vector3(s * 0.55, 0.9, 0.12),
      new THREE.Vector3(s * 0.72, -0.35, 0.16),
    ]);
    renalVesselsGroup.add(new THREE.Mesh(new THREE.TubeGeometry(gArt, 24, 0.022, 8, false), arteryMat));
  });

  registerOrgan('renal_vessels', 'vessels', renalVesselsGroup, new THREE.Vector3(0, 0.25, 0.6), [arteryMat, veinMat]);

  // =========================================================================
  // 8. SKELETON LANDMARKS (Lumbar Spine, 11th/12th Ribs, Pelvis)
  // =========================================================================
  const skeletonGroup = new THREE.Group();
  const boneMat = makeTissueMaterial(0xe3dccb, {
    roughness: 0.68,
    clearcoat: 0.08,
    bumpMap: boneTex,
    bumpScale: 0.012,
  });
  const discMat = makeTissueMaterial(0xa3b8c2, {roughness: 0.55, clearcoat: 0.2});

  // T11–L5 Vertebral Bodies + Discs + Processes
  for (let i = 0; i < 7; i++) {
    const y = 3.15 - i * 0.44;
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.29, 0.32, 16), boneMat);
    body.position.set(0, y, -0.45);
    body.scale.set(1.15, 1, 0.92);
    body.castShadow = true;
    body.receiveShadow = true;
    skeletonGroup.add(body);

    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.09, 16), discMat);
    disc.position.set(0, y - 0.22, -0.45);
    disc.scale.set(1.12, 1, 0.9);
    skeletonGroup.add(disc);

    // Spinous & transverse processes
    const spinous = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.16, 0.34), boneMat);
    spinous.position.set(0, y - 0.04, -0.82);
    skeletonGroup.add(spinous);

    [-1, 1].forEach((s) => {
      const tp = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.08, 0.08), boneMat);
      tp.position.set(s * 0.36, y + 0.02, -0.62);
      skeletonGroup.add(tp);
    });
  }

  // Sacrum
  const sacrum = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.05, 8), boneMat);
  sacrum.rotation.x = Math.PI;
  sacrum.scale.set(1.1, 1, 0.42);
  sacrum.position.set(0, -0.38, -0.58);
  skeletonGroup.add(sacrum);

  // 11th and 12th Floating Ribs
  [-1, 1].forEach((s) => {
    [0, 1].forEach((rIdx) => {
      const y = 3.15 - rIdx * 0.42;
      const reach = rIdx === 0 ? 1.52 : 1.25;
      const ribCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(s * 0.24, y, -0.55),
        new THREE.Vector3(s * (reach * 0.65), y - 0.18, -0.58),
        new THREE.Vector3(s * reach, y - 0.48, -0.22),
      ]);
      const ribMesh = new THREE.Mesh(new THREE.TubeGeometry(ribCurve, 20, 0.042, 10, false), boneMat);
      skeletonGroup.add(ribMesh);
    });
  });

  // Pelvic Girdle (Iliac wings + Pubic arch)
  [-1, 1].forEach((s) => {
    const iliumCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(s * 0.45, -0.35, -0.55),
      new THREE.Vector3(s * 1.48, -0.22, -0.18),
      new THREE.Vector3(s * 1.38, -0.85, 0.55),
      new THREE.Vector3(s * 0.52, -1.48, 0.85),
      new THREE.Vector3(s * 0.08, -1.62, 0.98),
    ]);
    const iliumTube = new THREE.Mesh(new THREE.TubeGeometry(iliumCurve, 32, 0.12, 12, false), boneMat);
    iliumTube.scale.set(1, 1.15, 0.72);
    skeletonGroup.add(iliumTube);

    const ischium = new THREE.CatmullRomCurve3([
      new THREE.Vector3(s * 1.15, -1.1, 0.12),
      new THREE.Vector3(s * 0.75, -1.95, 0.18),
      new THREE.Vector3(s * 0.16, -1.78, 0.92),
    ]);
    skeletonGroup.add(new THREE.Mesh(new THREE.TubeGeometry(ischium, 20, 0.085, 10, false), boneMat));
  });

  // Pubic Symphysis disc
  const symphysis = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, 0.18), discMat);
  symphysis.position.set(0, -1.65, 0.98);
  skeletonGroup.add(symphysis);

  registerOrgan('skeleton_landmarks', 'skeleton', skeletonGroup, new THREE.Vector3(0, 0, -1.1), [boneMat, discMat]);

  // =========================================================================
  // 9. MUSCLES LAYER (Psoas Major, Quadratus Lumborum, Diaphragm)
  // =========================================================================
  const muscleGroup = new THREE.Group();
  const muscleMat = makeTissueMaterial(0x983a3e, {
    roughness: 0.46,
    clearcoat: 0.22,
    bumpMap: muscleTex,
    bumpScale: 0.02,
  });

  // Psoas Major (bilateral fusiform muscles beside lumbar spine)
  [-1, 1].forEach((s) => {
    const psoasCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(s * 0.35, 2.35, -0.34),
      new THREE.Vector3(s * 0.62, 1.0, -0.22),
      new THREE.Vector3(s * 0.98, -0.45, 0.04),
    ]);
    const psoasGeo = new THREE.TubeGeometry(psoasCurve, 24, 0.24, 14, false);
    psoasGeo.scale(1, 1, 0.78);
    const psoas = new THREE.Mesh(psoasGeo, muscleMat);
    psoas.receiveShadow = true;
    muscleGroup.add(psoas);

    // Quadratus Lumborum lateral to psoas
    const qlGeo = new THREE.BoxGeometry(0.68, 1.65, 0.14);
    const ql = new THREE.Mesh(qlGeo, muscleMat);
    ql.position.set(s * 1.15, 1.55, -0.42);
    ql.rotation.z = s * -0.14;
    muscleGroup.add(ql);
  });

  // Diaphragm Dome superior to kidneys
  const diaGeo = new THREE.SphereGeometry(1.95, 32, 18, 0, Math.PI * 2, 0, Math.PI * 0.34);
  diaGeo.scale(1.1, 0.48, 0.72);
  const diaMat = makeTissueMaterial(0xaa474c, {
    roughness: 0.44,
    clearcoat: 0.24,
    transparent: true,
    opacity: 0.85,
    side: THREE.DoubleSide,
  });
  const dia = new THREE.Mesh(diaGeo, diaMat);
  dia.position.set(0, 2.75, -0.05);
  muscleGroup.add(dia);

  registerOrgan('muscles_landmarks', 'muscles', muscleGroup, new THREE.Vector3(0, 0.25, -0.75), [muscleMat, diaMat]);

  // =========================================================================
  // 10. SURROUNDING ORGANS CONTEXT (Ghosted Liver, Spleen, Duodenum, Colon)
  // =========================================================================
  const surroundingGroup = new THREE.Group();
  const liverMat = makeTissueMaterial(0x7c342e, {
    roughness: 0.45,
    transparent: true,
    opacity: 0.25,
    side: THREE.DoubleSide,
  });
  const spleenMat = makeTissueMaterial(0x6d2b4e, {
    roughness: 0.45,
    transparent: true,
    opacity: 0.28,
  });
  const gutMat = makeTissueMaterial(0xd4a482, {
    roughness: 0.5,
    transparent: true,
    opacity: 0.24,
  });

  // Liver (right upper quadrant pressing down on right kidney)
  const liverGeo = new THREE.SphereGeometry(0.95, 24, 18);
  liverGeo.scale(1.35, 0.75, 0.78);
  const liver = new THREE.Mesh(liverGeo, liverMat);
  liver.position.set(-1.05, 3.02, 0.45);
  liver.rotation.z = 0.24;
  surroundingGroup.add(liver);

  // Spleen (left upper quadrant)
  const spleenGeo = new THREE.SphereGeometry(0.42, 20, 16);
  spleenGeo.scale(0.8, 1.15, 0.65);
  const spleen = new THREE.Mesh(spleenGeo, spleenMat);
  spleen.position.set(1.68, 2.72, 0.25);
  surroundingGroup.add(spleen);

  // Duodenum C-loop + Pancreas
  const duoCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.35, 2.38, 0.42),
    new THREE.Vector3(-0.68, 2.02, 0.42),
    new THREE.Vector3(-0.42, 1.55, 0.36),
    new THREE.Vector3(0.28, 1.68, 0.32),
  ]);
  surroundingGroup.add(new THREE.Mesh(new THREE.TubeGeometry(duoCurve, 24, 0.14, 12, false), gutMat));

  // Ascending & Descending Colon outlines
  [-1, 1].forEach((s) => {
    const colCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(s * 1.48, 0.2, 0.48),
      new THREE.Vector3(s * 1.55, 1.75, 0.46),
      new THREE.Vector3(s * 1.18, 2.25, 0.55),
    ]);
    surroundingGroup.add(new THREE.Mesh(new THREE.TubeGeometry(colCurve, 22, 0.18, 12, false), gutMat));
  });

  registerOrgan('surrounding_organs', 'surrounding', surroundingGroup, new THREE.Vector3(0, 0.5, 1.15), [liverMat, spleenMat, gutMat]);

  // =========================================================================
  // 11. AUTONOMIC & SOMATIC NERVES LAYER
  // =========================================================================
  const nervesGroup = new THREE.Group();
  const nerveMat = makeTissueMaterial(0xebd267, {roughness: 0.45, clearcoat: 0.3});

  // Bilateral sympathetic trunks + renal plexus + pelvic splanchnics (S2-S4)
  [-1, 1].forEach((s) => {
    const trunk = new THREE.CatmullRomCurve3([
      new THREE.Vector3(s * 0.34, 3.1, -0.25),
      new THREE.Vector3(s * 0.36, 1.6, -0.22),
      new THREE.Vector3(s * 0.32, -0.2, -0.3),
      new THREE.Vector3(s * 0.28, -1.15, 0.22),
    ]);
    nervesGroup.add(new THREE.Mesh(new THREE.TubeGeometry(trunk, 28, 0.022, 8, false), nerveMat));

    // Renal plexus spiraling toward hilum
    const rPlex = new THREE.CatmullRomCurve3([
      new THREE.Vector3(s * 0.35, 2.02, -0.15),
      new THREE.Vector3(s * 0.62, 1.98, 0.04),
      new THREE.Vector3(s * 0.88, 1.95, 0.05),
    ]);
    nervesGroup.add(new THREE.Mesh(new THREE.TubeGeometry(rPlex, 14, 0.016, 8, false), nerveMat));

    // Pelvic Splanchnic (S2-S4) to bladder
    const splanchnic = new THREE.CatmullRomCurve3([
      new THREE.Vector3(s * 0.26, -0.58, -0.45),
      new THREE.Vector3(s * 0.36, -0.95, 0.12),
      new THREE.Vector3(s * 0.25, -1.25, 0.45),
    ]);
    nervesGroup.add(new THREE.Mesh(new THREE.TubeGeometry(splanchnic, 16, 0.018, 8, false), nerveMat));
  });

  registerOrgan('autonomic_nerves', 'nerves', nervesGroup, new THREE.Vector3(0, 0, -0.5), [nerveMat]);

  // =========================================================================
  // 12. X-RAY TRANSLUCENT TORSO SHELL (hidden unless X-Ray mode enabled)
  // =========================================================================
  const torsoPts = [
    new THREE.Vector2(0.01, -2.55),
    new THREE.Vector2(1.42, -2.1),
    new THREE.Vector2(1.75, -0.9),
    new THREE.Vector2(1.52, 0.65),
    new THREE.Vector2(1.88, 2.45),
    new THREE.Vector2(1.92, 3.45),
    new THREE.Vector2(0.01, 3.65),
  ];
  const torsoGeo = new THREE.LatheGeometry(torsoPts, 36);
  torsoGeo.scale(1.18, 1, 0.66);
  const torsoMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    roughness: 0.2,
    metalness: 0.05,
    transparent: true,
    opacity: 0.13,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const xrayShell = new THREE.Mesh(torsoGeo, torsoMat);
  xrayShell.visible = false;
  xrayShell.renderOrder = 20;
  root.add(xrayShell);
  disposableGeos.push(torsoGeo);
  disposableMats.push(torsoMat);

  // =========================================================================
  // 13. CLINICAL VISUAL OVERLAYS (Stones at 3 constrictions, Hydronephrosis, PKD)
  // =========================================================================
  const stonesOverlay = new THREE.Group();
  const stoneMat = makeTissueMaterial(0xfbbf24, {roughness: 0.65, clearcoat: 0.2});
  [0.04, 0.5, 0.94].forEach((t, idx) => {
    const pt = rightUreterCurve.getPoint(t);
    const st = new THREE.Mesh(new THREE.DodecahedronGeometry(0.088 - idx * 0.008, 1), stoneMat);
    st.position.copy(pt).add(new THREE.Vector3(0, 0, 0.04));
    stonesOverlay.add(st);
  });
  stonesOverlay.visible = false;
  root.add(stonesOverlay);

  const hydroOverlay = new THREE.Group();
  const hydroMat = makeTissueMaterial(0x38bdf8, {
    roughness: 0.15,
    clearcoat: 0.8,
    transparent: true,
    opacity: 0.55,
  });
  const hydroPelvis = new THREE.Mesh(new THREE.SphereGeometry(0.32, 24, 20), hydroMat);
  hydroPelvis.position.set(-0.96, 1.82, 0.05);
  hydroPelvis.scale.set(1.2, 1.35, 0.8);
  hydroOverlay.add(hydroPelvis);
  hydroOverlay.visible = false;
  root.add(hydroOverlay);

  const pkdOverlay = new THREE.Group();
  const cystMat = makeTissueMaterial(0xeab308, {
    roughness: 0.22,
    clearcoat: 0.8,
    transparent: true,
    opacity: 0.72,
  });
  const cystOffsets: [number, number, number, number][] = [
    [1.38, 2.38, 0.18, 0.17],
    [1.48, 1.98, 0.14, 0.2],
    [1.12, 1.62, 0.22, 0.16],
    [0.95, 2.48, 0.18, 0.14],
    [1.36, 1.72, -0.14, 0.18],
    [1.08, 2.08, 0.24, 0.15],
  ];
  cystOffsets.forEach(([x, y, z, r]) => {
    const cyst = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), cystMat);
    cyst.position.set(x, y, z);
    pkdOverlay.add(cyst);
  });
  pkdOverlay.visible = false;
  root.add(pkdOverlay);

  disposableMats.push(stoneMat, hydroMat, cystMat);

  // =========================================================================
  // Helpers for Sex Toggle, Clinical Overlay & Resource Cleanup
  // =========================================================================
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
    root.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        (child as THREE.Mesh).geometry.dispose();
      }
    });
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
  };
}
