import * as THREE from 'three';

export interface NephronSimParams {
  mapMmHg: number;
  hydration: number;
  adhLevel: number;
  playing: boolean;
}

export interface NephronRig {
  root: THREE.Group;
  clickableMeshes: THREE.Mesh[];
  updateAnimation: (delta: number, elapsed: number, params: NephronSimParams) => void;
  dispose: () => void;
}

interface ParticleAgent {
  mesh: THREE.Mesh;
  type: 'water' | 'sodium' | 'glucose' | 'urea' | 'creatinine' | 'hk';
  t: number;
  speed: number;
  phaseOffset: number;
  reabsorbT: number;
}

export function buildNephronScene(): NephronRig {
  const root = new THREE.Group();
  const clickableMeshes: THREE.Mesh[] = [];
  const disposableGeos: THREE.BufferGeometry[] = [];
  const disposableMats: THREE.Material[] = [];

  const registerClickable = (obj: THREE.Object3D, segmentId: string) => {
    obj.traverse((c) => {
      if ((c as THREE.Mesh).isMesh) {
        const m = c as THREE.Mesh;
        m.userData.segmentId = segmentId;
        clickableMeshes.push(m);
      }
    });
  };

  // =========================================================================
  // 1. RENAL CORPUSCLE (Bowman's Capsule + Glomerulus + Podocytes)
  // =========================================================================
  const corpuscleGroup = new THREE.Group();
  corpuscleGroup.position.set(-2.35, 1.45, 0);

  // Bowman's translucent parietal capsule
  const bowmanGeo = new THREE.SphereGeometry(0.68, 32, 24, 0, Math.PI * 2, 0.25, Math.PI - 0.5);
  const bowmanMat = new THREE.MeshPhysicalMaterial({
    color: 0xfde68a,
    roughness: 0.2,
    metalness: 0.0,
    transparent: true,
    opacity: 0.36,
    clearcoat: 0.65,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const bowmanMesh = new THREE.Mesh(bowmanGeo, bowmanMat);
  bowmanMesh.rotation.z = -Math.PI / 2;
  corpuscleGroup.add(bowmanMesh);

  // Glomerular capillary tuft (tortuous red knot)
  const glomMat = new THREE.MeshPhysicalMaterial({
    color: 0xdc2626,
    roughness: 0.28,
    clearcoat: 0.55,
  });
  const glomPts: THREE.Vector3[] = [];
  for (let i = 0; i <= 36; i++) {
    const a = (i / 36) * Math.PI * 6;
    const r = 0.24 + Math.sin(a * 1.7) * 0.1;
    glomPts.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a * 0.8) * 0.26, Math.sin(a) * r));
  }
  const glomCurve = new THREE.CatmullRomCurve3(glomPts);
  const glomGeo = new THREE.TubeGeometry(glomCurve, 96, 0.055, 10, false);
  corpuscleGroup.add(new THREE.Mesh(glomGeo, glomMat));

  // Podocyte cells & foot processes wrapping glomerulus
  const podoMat = new THREE.MeshPhysicalMaterial({color: 0x34d399, roughness: 0.38, clearcoat: 0.3});
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const podo = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), podoMat);
    podo.position.set(Math.cos(a) * 0.33, Math.sin(a * 2) * 0.16, Math.sin(a) * 0.33);
    podo.scale.set(1.3, 0.8, 1.0);
    corpuscleGroup.add(podo);
  }

  // Afferent Arteriole (wider) & Efferent Arteriole (narrower for glomerular pressure)
  const affCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.35, 0.35, 0.12),
    new THREE.Vector3(-0.7, 0.22, 0.08),
    new THREE.Vector3(-0.25, 0.05, 0),
  ]);
  const affGeo = new THREE.TubeGeometry(affCurve, 20, 0.095, 12, false);
  corpuscleGroup.add(new THREE.Mesh(affGeo, glomMat));

  const effCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.2, -0.08, 0),
    new THREE.Vector3(-0.68, -0.35, -0.1),
    new THREE.Vector3(-1.1, -0.85, -0.25),
  ]);
  const effGeo = new THREE.TubeGeometry(effCurve, 20, 0.062, 12, false);
  corpuscleGroup.add(new THREE.Mesh(effGeo, glomMat));

  registerClickable(corpuscleGroup, 'corpuscle');
  root.add(corpuscleGroup);

  // =========================================================================
  // 2. TUBULAR SYSTEM CURVE (PCT -> Descending Henle -> Ascending -> DCT -> Collecting Duct)
  // =========================================================================
  const pctPoints = [
    new THREE.Vector3(-1.72, 1.45, 0),
    new THREE.Vector3(-1.2, 1.72, 0.28),
    new THREE.Vector3(-0.75, 1.25, -0.22),
    new THREE.Vector3(-0.35, 1.78, 0.22),
    new THREE.Vector3(0.05, 1.28, -0.15),
    new THREE.Vector3(0.25, 0.85, 0),
  ];
  const pctCurve = new THREE.CatmullRomCurve3(pctPoints);
  const pctMat = new THREE.MeshPhysicalMaterial({color: 0xd97706, roughness: 0.36, clearcoat: 0.4});
  const pctMesh = new THREE.Mesh(new THREE.TubeGeometry(pctCurve, 56, 0.11, 14, false), pctMat);
  registerClickable(pctMesh, 'pct');
  root.add(pctMesh);

  // Descending Limb of Loop of Henle
  const descCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.25, 0.85, 0),
    new THREE.Vector3(0.22, -0.25, 0),
    new THREE.Vector3(0.28, -1.65, 0),
    new THREE.Vector3(0.58, -1.95, 0), // Hairpin bend in deep medulla
  ]);
  const descMat = new THREE.MeshPhysicalMaterial({color: 0x0ea5e9, roughness: 0.32, clearcoat: 0.45});
  const descMesh = new THREE.Mesh(new THREE.TubeGeometry(descCurve, 40, 0.068, 12, false), descMat);
  registerClickable(descMesh, 'henle_desc');
  root.add(descMesh);

  // Ascending Limb of Loop of Henle (Thin -> Thick ascending limb returning to JGA)
  const ascThinCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.58, -1.95, 0),
    new THREE.Vector3(0.88, -1.65, 0),
    new THREE.Vector3(0.92, -0.45, 0),
  ]);
  const ascThickCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.92, -0.45, 0),
    new THREE.Vector3(0.94, 0.65, 0.05),
    new THREE.Vector3(0.75, 1.38, 0.08),
    new THREE.Vector3(-0.35, 1.55, -0.35), // Passes near vascular pole (JGA)
  ]);
  const ascMat = new THREE.MeshPhysicalMaterial({color: 0x2563eb, roughness: 0.34, clearcoat: 0.45});
  const ascThinMesh = new THREE.Mesh(new THREE.TubeGeometry(ascThinCurve, 28, 0.068, 12, false), ascMat);
  const ascThickMesh = new THREE.Mesh(new THREE.TubeGeometry(ascThickCurve, 36, 0.105, 14, false), ascMat);
  registerClickable(ascThinMesh, 'henle_asc');
  registerClickable(ascThickMesh, 'henle_asc');
  root.add(ascThinMesh, ascThickMesh);

  // Juxtaglomerular Apparatus (Macula Densa + JG cells)
  const jgaGroup = new THREE.Group();
  jgaGroup.position.set(-2.52, 1.62, 0.08);
  const jgaMat = new THREE.MeshPhysicalMaterial({color: 0x10b981, roughness: 0.35, clearcoat: 0.5});
  const jgaNode = new THREE.Mesh(new THREE.SphereGeometry(0.16, 18, 14), jgaMat);
  jgaNode.scale.set(1.3, 0.85, 0.9);
  jgaGroup.add(jgaNode);
  registerClickable(jgaGroup, 'jga');
  root.add(jgaGroup);

  // Distal Convoluted Tubule (DCT)
  const dctCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.35, 1.55, -0.35),
    new THREE.Vector3(0.45, 1.85, -0.25),
    new THREE.Vector3(1.15, 1.48, 0.25),
    new THREE.Vector3(1.65, 1.72, 0),
    new THREE.Vector3(2.15, 1.35, 0),
  ]);
  const dctMat = new THREE.MeshPhysicalMaterial({color: 0x8b5cf6, roughness: 0.35, clearcoat: 0.45});
  const dctMesh = new THREE.Mesh(new THREE.TubeGeometry(dctCurve, 40, 0.095, 14, false), dctMat);
  registerClickable(dctMesh, 'dct');
  root.add(dctMesh);

  // Collecting Duct (descending vertically to papillary tip)
  const cdCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(2.15, 1.65, 0),
    new THREE.Vector3(2.15, 0.45, 0),
    new THREE.Vector3(2.15, -0.85, 0),
    new THREE.Vector3(2.15, -2.05, 0),
  ]);
  const cdMat = new THREE.MeshPhysicalMaterial({color: 0x14b8a6, roughness: 0.32, clearcoat: 0.48});
  const cdMesh = new THREE.Mesh(new THREE.TubeGeometry(cdCurve, 36, 0.14, 16, false), cdMat);
  registerClickable(cdMesh, 'collecting_duct');
  root.add(cdMesh);

  // Side tributary stubs on Collecting Duct
  [0.85, 0.15, -0.55].forEach((y, idx) => {
    const stub = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.35, 10), cdMat);
    stub.position.set(2.34, y, idx % 2 === 0 ? 0.08 : -0.08);
    stub.rotation.z = -Math.PI / 3;
    registerClickable(stub, 'collecting_duct');
    root.add(stub);
  });

  // =========================================================================
  // 3. PERITUBULAR CAPILLARIES & VASA RECTA (Surrounding vasculature)
  // =========================================================================
  const vasaCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-3.45, 0.6, -0.25),
    new THREE.Vector3(-1.1, 0.9, -0.35),
    new THREE.Vector3(0.15, -0.5, -0.25),
    new THREE.Vector3(0.45, -1.75, -0.22),
    new THREE.Vector3(0.95, -1.75, -0.22),
    new THREE.Vector3(1.1, 0.5, -0.3),
    new THREE.Vector3(1.85, 0.9, -0.35),
  ]);
  const vasaMat = new THREE.MeshPhysicalMaterial({
    color: 0x9333ea,
    roughness: 0.38,
    transparent: true,
    opacity: 0.65,
  });
  const vasaMesh = new THREE.Mesh(new THREE.TubeGeometry(vasaCurve, 64, 0.038, 10, false), vasaMat);
  root.add(vasaMesh);

  // Corticomedullary Boundary Plane hint (Cortex above y=0.45, Medulla below)
  const boundaryGeo = new THREE.PlaneGeometry(7.2, 1.8);
  const boundaryMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.08,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const boundary = new THREE.Mesh(boundaryGeo, boundaryMat);
  boundary.rotation.x = Math.PI / 2;
  boundary.position.set(-0.2, 0.45, 0);
  root.add(boundary);

  // =========================================================================
  // 4. MASTER FLOW CURVE + LIVE ANIMATED SOLUTE PARTICLES
  // =========================================================================
  const fullPath = new THREE.CatmullRomCurve3([
    ...pctPoints,
    new THREE.Vector3(0.22, -0.25, 0),
    new THREE.Vector3(0.28, -1.65, 0),
    new THREE.Vector3(0.58, -1.95, 0),
    new THREE.Vector3(0.88, -1.65, 0),
    new THREE.Vector3(0.92, -0.45, 0),
    new THREE.Vector3(0.94, 0.65, 0.05),
    new THREE.Vector3(0.75, 1.38, 0.08),
    new THREE.Vector3(-0.35, 1.55, -0.35),
    new THREE.Vector3(0.45, 1.85, -0.25),
    new THREE.Vector3(1.15, 1.48, 0.25),
    new THREE.Vector3(1.65, 1.72, 0),
    new THREE.Vector3(2.15, 1.35, 0),
    new THREE.Vector3(2.15, 0.0, 0),
    new THREE.Vector3(2.15, -2.05, 0),
  ]);

  const particleSpecs: Array<{
    type: ParticleAgent['type'];
    color: number;
    count: number;
    reabsorbMin: number;
    reabsorbMax: number;
  }> = [
    {type: 'water', color: 0x38bdf8, count: 22, reabsorbMin: 0.14, reabsorbMax: 0.94},
    {type: 'sodium', color: 0xfacc15, count: 16, reabsorbMin: 0.1, reabsorbMax: 0.85},
    {type: 'glucose', color: 0x4ade80, count: 10, reabsorbMin: 0.08, reabsorbMax: 0.22},
    {type: 'urea', color: 0xfb923c, count: 10, reabsorbMin: 0.88, reabsorbMax: 1.05},
    {type: 'creatinine', color: 0xc084fc, count: 8, reabsorbMin: 1.05, reabsorbMax: 1.05},
    {type: 'hk', color: 0xf43f5e, count: 10, reabsorbMin: 1.05, reabsorbMax: 1.05},
  ];

  const particleGeo = new THREE.SphereGeometry(0.058, 10, 10);
  disposableGeos.push(particleGeo);
  const particles: ParticleAgent[] = [];

  particleSpecs.forEach((spec) => {
    const pMat = new THREE.MeshBasicMaterial({color: spec.color});
    disposableMats.push(pMat);
    for (let i = 0; i < spec.count; i++) {
      const m = new THREE.Mesh(particleGeo, pMat);
      root.add(m);
      particles.push({
        mesh: m,
        type: spec.type,
        t: i / spec.count,
        speed: 0.085 + Math.random() * 0.025,
        phaseOffset: Math.random() * Math.PI * 2,
        reabsorbT: THREE.MathUtils.lerp(spec.reabsorbMin, spec.reabsorbMax, Math.random()),
      });
    }
  });

  disposableMats.push(bowmanMat, glomMat, podoMat, pctMat, descMat, ascMat, jgaMat, dctMat, cdMat, vasaMat, boundaryMat);

  const _pos = new THREE.Vector3();

  const updateAnimation = (delta: number, elapsed: number, params: NephronSimParams) => {
    // Flow velocity scales with MAP / GFR
    const gfrDrive = THREE.MathUtils.clamp((params.mapMmHg - 45) / 55, 0.35, 1.65);
    const adhRatio = params.adhLevel / 100;

    particles.forEach((p) => {
      if (params.playing) {
        p.t += delta * p.speed * gfrDrive;
        if (p.t > 1) p.t -= 1;
      }

      fullPath.getPointAt(THREE.MathUtils.clamp(p.t, 0, 1), _pos);
      // Slight radial scatter inside tubule lumen
      const wobble = 0.035;
      _pos.x += Math.cos(elapsed * 3 + p.phaseOffset) * wobble;
      _pos.z += Math.sin(elapsed * 3 + p.phaseOffset) * wobble;

      // Reabsorption visual: Glucose exits in PCT; Water exits more in Collecting Duct when ADH is high!
      let scale = 1;
      if (p.type === 'glucose' && p.t > p.reabsorbT) {
        // Exits laterally into peritubular space and fades out
        const exitAmt = Math.min(1, (p.t - p.reabsorbT) * 9);
        _pos.y -= exitAmt * 0.42;
        scale = Math.max(0.01, 1 - exitAmt);
      } else if (p.type === 'water') {
        const effectiveExit = p.t > 0.78 ? 1 - adhRatio * 0.65 : p.reabsorbT;
        if (p.t > effectiveExit && p.reabsorbT < 0.96) {
          const exitAmt = Math.min(1, (p.t - effectiveExit) * 7);
          _pos.x -= exitAmt * 0.36;
          scale = Math.max(0.01, 1 - exitAmt * 0.85);
        }
      } else if (p.type === 'sodium' && p.t > p.reabsorbT) {
        const exitAmt = Math.min(1, (p.t - p.reabsorbT) * 7);
        _pos.x -= exitAmt * 0.32;
        scale = Math.max(0.01, 1 - exitAmt * 0.9);
      } else if (p.type === 'hk' && p.t < 0.72) {
        // Tubular secretion: H+/K+ enter from peritubular capillaries in DCT/CD!
        _pos.x += (0.72 - p.t) * 0.15;
        scale = p.t > 0.65 ? 1 : 0.45;
      }

      p.mesh.position.copy(_pos);
      p.mesh.scale.setScalar(scale);
    });
  };

  const dispose = () => {
    root.traverse((c) => {
      if ((c as THREE.Mesh).isMesh) {
        (c as THREE.Mesh).geometry.dispose();
      }
    });
    disposableGeos.forEach((g) => g.dispose());
    disposableMats.forEach((m) => m.dispose());
  };

  return {
    root,
    clickableMeshes,
    updateAnimation,
    dispose,
  };
}
