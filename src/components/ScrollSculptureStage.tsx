"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { PALETTE, PALETTE_HEX } from "@/lib/palette";

export type SculptureMode = "monolith" | "karya" | "assembly" | "gyroscope" | "beacon";

export interface ScrollSculptureStageProps {
  mode: SculptureMode;
  /** External smoothed scroll progress in [0, 1] driven by GSAP ScrollTrigger */
  progressRef: React.MutableRefObject<number>;
  /** Optional manual explode amount override (0..1) from Bencho-style Workbench */
  explodeOverride?: number | null;
  /** Optional wireframe inspection toggle */
  wireframe?: boolean;
  /** Optional manual pause toggle (WCAG 2.2.2 Pause, Stop, Hide) */
  paused?: boolean;
  /** Optional explicit accent for beacon mode ("olive" | "pink") */
  beaconAccent?: "olive" | "pink";
  /** Accessible label describing the 3D sculpture */
  ariaLabel: string;
  className?: string;
}

/**
 * Procedural Studio Environment Map baked once via PMREMGenerator (zero external HDR download).
 * Casts sunlit Whitewash ceiling bounce, Deep Olive depth, and warm architectural rim light.
 */
function createStudioEnvironment(renderer: THREE.WebGLRenderer): {
  envRT: THREE.WebGLRenderTarget;
  envTex: THREE.Texture;
} {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x242806);

  const ceiling = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 14),
    new THREE.MeshBasicMaterial({ color: 0xf7f4ef, side: THREE.DoubleSide })
  );
  ceiling.position.set(0, 6.5, 0);
  ceiling.rotation.x = Math.PI / 2;
  envScene.add(ceiling);

  const warmPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(9, 7),
    new THREE.MeshBasicMaterial({ color: 0xe6dfd4, side: THREE.DoubleSide })
  );
  warmPanel.position.set(-6.5, 1.8, 3.2);
  warmPanel.lookAt(0, 0, 0);
  envScene.add(warmPanel);

  const sagePanel = new THREE.Mesh(
    new THREE.PlaneGeometry(7, 6),
    new THREE.MeshBasicMaterial({ color: 0x73842d, side: THREE.DoubleSide })
  );
  sagePanel.position.set(6.5, 1.2, -2.5);
  sagePanel.lookAt(0, 0, 0);
  envScene.add(sagePanel);

  const warmBounce = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 12),
    new THREE.MeshBasicMaterial({ color: PALETTE_HEX.whitewash, side: THREE.DoubleSide })
  );
  warmBounce.position.set(0, -5.5, 2.0);
  warmBounce.rotation.x = -Math.PI / 2;
  envScene.add(warmBounce);

  const envRT = pmrem.fromScene(envScene, 0.04);
  envScene.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose();
      (obj.material as THREE.Material).dispose();
    }
  });
  pmrem.dispose();
  return { envRT, envTex: envRT.texture };
}

function createBeveledPlateGeometry(w: number, h: number, d: number, r = 0.14): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const hw = w / 2;
  const hd = d / 2;
  shape.moveTo(-hw + r, -hd);
  shape.lineTo(hw - r, -hd);
  shape.quadraticCurveTo(hw, -hd, hw, -hd + r);
  shape.lineTo(hw, hd - r);
  shape.quadraticCurveTo(hw, hd, hw - r, hd);
  shape.lineTo(-hw + r, hd);
  shape.quadraticCurveTo(-hw, hd, -hw, hd - r);
  shape.lineTo(-hw, -hd + r);
  shape.quadraticCurveTo(-hw, -hd, -hw + r, -hd);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: h,
    bevelEnabled: true,
    bevelThickness: 0.045,
    bevelSize: 0.045,
    bevelSegments: 3,
  });
  geo.rotateX(Math.PI / 2);
  geo.center();
  return geo;
}

interface SculptureMaterials {
  espresso: THREE.MeshPhysicalMaterial;
  sand: THREE.MeshPhysicalMaterial;
  linen: THREE.MeshPhysicalMaterial;
  tealGlass: THREE.MeshPhysicalMaterial;
  coral: THREE.MeshPhysicalMaterial;
  lineTeal: THREE.LineBasicMaterial;
  lineSand: THREE.LineBasicMaterial;
}

interface SculptureFrameState {
  p: number;
  idle: number;
  explodeOverride: number | null;
  beaconAccent: "olive" | "pink";
  ptrX: number;
  ptrY: number;
  dragY: number;
  dragX: number;
}

type SculptureUpdater = (state: SculptureFrameState) => void;

function buildSculpture(
  mode: SculptureMode,
  rootGroup: THREE.Group,
  mats: SculptureMaterials
): SculptureUpdater {
  if (mode === "monolith") {
    const plateGeo = createBeveledPlateGeometry(2.75, 0.28, 2.75, 0.24);
    const plates = [mats.espresso, mats.tealGlass, mats.sand, mats.linen].map((m) => {
      const mesh = new THREE.Mesh(plateGeo, m);
      rootGroup.add(mesh);
      return mesh;
    });
    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.085, 24, 96), mats.sand);
    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(1.92, 0.045, 16, 72), mats.coral);
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.74, 0), mats.tealGlass);
    const axisPin = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 4.3, 24), mats.coral);
    const wireframeShell = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(3.15, 2.8, 3.15)),
      mats.lineSand
    );
    const satellites = new THREE.Group();
    const satGeo = new THREE.BoxGeometry(0.22, 0.22, 0.22);
    for (let i = 0; i < 6; i++) {
      const sat = new THREE.Mesh(satGeo, i % 2 === 0 ? mats.coral : mats.tealGlass);
      const ang = (i / 6) * Math.PI * 2;
      sat.position.set(Math.cos(ang) * 2.75, ((i % 3) - 1) * 0.65, Math.sin(ang) * 2.75);
      satellites.add(sat);
    }
    rootGroup.add(outerRing, innerRing, core, axisPin, wireframeShell, satellites);

    const baseOffsets = [0.68, 0.22, -0.22, -0.68];
    return ({ p, idle, explodeOverride, ptrX, ptrY, dragY, dragX }) => {
      const autoExplode = Math.sin(Math.min(1, p * 1.12) * Math.PI);
      const explode = explodeOverride !== null ? explodeOverride : autoExplode;

      plates.forEach((plate, i) => {
        const spread = (1.5 - i) * 0.96 * explode;
        plate.position.y = baseOffsets[i] * 0.56 + spread;
        const fan = Math.max(0, Math.sin(p * Math.PI)) * (i - 1.5);
        plate.position.x = fan * 0.26;
        plate.rotation.y = p * Math.PI * 1.5 + i * 0.22 * explode + idle * 0.18;
        plate.rotation.z = fan * 0.11;
      });
      outerRing.rotation.x = Math.PI * 0.34 + p * Math.PI * 1.2 + idle * 0.22;
      outerRing.rotation.y = -p * Math.PI * 0.9 + idle * 0.16;
      outerRing.scale.setScalar(0.92 + explode * 0.24);
      innerRing.rotation.x = -Math.PI * 0.28 - p * Math.PI * 1.4;
      innerRing.rotation.z = p * Math.PI + idle * 0.35;
      core.rotation.y = idle * 0.75 + p * Math.PI * 2.2;
      core.rotation.x = idle * 0.45 + p * Math.PI;
      core.scale.setScalar(0.65 + explode * 0.55);
      axisPin.scale.y = 0.68 + explode * 0.58;
      wireframeShell.rotation.y = -p * Math.PI * 0.75;
      wireframeShell.scale.setScalar(0.95 + explode * 0.28);
      satellites.rotation.y = idle * 0.32 + p * Math.PI * 1.8;
      satellites.scale.setScalar(0.85 + explode * 0.32);

      rootGroup.rotation.y = p * Math.PI * 1.35 + ptrX * 0.34 + dragY;
      rootGroup.rotation.x = 0.26 - p * 0.22 + ptrY * 0.24 + dragX;
    };
  }

  if (mode === "karya") {
    const gBite = new THREE.Group();
    const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.08, 0.26, 128, 24, 2, 3), mats.tealGlass);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.075, 20, 80), mats.coral);
    const shield = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.24, 32), mats.linen);
    shield.rotation.x = Math.PI / 2;
    gBite.add(knot, ring, shield);

    const gMatrix = new THREE.Group();
    const voxGeo = new THREE.BoxGeometry(0.36, 0.36, 0.36);
    const voxels: { mesh: THREE.Mesh; row: number; col: number }[] = [];
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 6; c++) {
        const isDiag = (r + c) % 3 === 0;
        const isHot = r === 2 && c === 3;
        const mat = isHot ? mats.coral : isDiag ? mats.tealGlass : mats.sand;
        const m = new THREE.Mesh(voxGeo, mat);
        m.position.set((c - 2.5) * 0.56, (2 - r) * 0.56, 0);
        gMatrix.add(m);
        voxels.push({ mesh: m, row: r, col: c });
      }
    }
    const matrixFrame = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(3.8, 3.2, 1.0)),
      mats.lineTeal
    );
    gMatrix.add(matrixFrame);

    const gDwh = new THREE.Group();
    const slabGeo = createBeveledPlateGeometry(2.5, 0.16, 2.5, 0.2);
    const slabs = [mats.espresso, mats.sand, mats.tealGlass, mats.linen].map((mat, i) => {
      const s = new THREE.Mesh(slabGeo, mat);
      s.position.y = (1.5 - i) * 0.72;
      gDwh.add(s);
      return s;
    });
    const factCol = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 2.8, 24), mats.coral);
    gDwh.add(factCol);
    const dimGeo = new THREE.BoxGeometry(0.34, 0.34, 0.34);
    const dims: THREE.Mesh[] = [];
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const d = new THREE.Mesh(dimGeo, i % 2 === 0 ? mats.coral : mats.tealGlass);
      d.position.set(Math.cos(ang) * 2.1, 0, Math.sin(ang) * 2.1);
      gDwh.add(d);
      dims.push(d);
    }

    rootGroup.add(gBite, gMatrix, gDwh);

    // Smoothly map 5 Karya projects (p in 0..1 -> idx 0..4) to full-scale 3D sculptures
    // 0: BiteSavr (Torus), 1: Proyeksi (5x6 Matrix), 2: DWH (Star Schema), 3: Minecraft (Cluster Matrix), 4: Roblox (Analytics Slabs)
    let cur0 = 1;
    let cur1 = 0;
    let cur2 = 0;

    return ({ p, idle, ptrX, ptrY, dragY, dragX }) => {
      const activeIdx = Math.max(0, Math.min(4, Math.round(p * 4)));
      const targetShape = activeIdx === 0 ? 0 : activeIdx === 1 || activeIdx === 3 ? 1 : 2;
      const t0 = targetShape === 0 ? 1 : 0;
      const t1 = targetShape === 1 ? 1 : 0;
      const t2 = targetShape === 2 ? 1 : 0;

      cur0 += (t0 - cur0) * 0.16;
      cur1 += (t1 - cur1) * 0.16;
      cur2 += (t2 - cur2) * 0.16;

      gBite.visible = cur0 > 0.02;
      gBite.scale.setScalar(Math.max(0.01, cur0));
      knot.rotation.y = idle * 0.45 + p * Math.PI * 2;
      knot.rotation.x = idle * 0.28;
      ring.rotation.x = Math.PI * 0.38 + p * 2.1;

      gMatrix.visible = cur1 > 0.02;
      gMatrix.scale.setScalar(Math.max(0.01, cur1));
      const freq = activeIdx === 3 ? 1.35 : 0.7;
      for (const v of voxels) {
        v.mesh.position.z =
          Math.sin(idle * 2.1 + v.row * freq + v.col * 0.55 + p * 8.0) *
          (activeIdx === 3 ? 0.55 : 0.38);
      }

      gDwh.visible = cur2 > 0.02;
      gDwh.scale.setScalar(Math.max(0.01, cur2));
      slabs.forEach((s, i) => {
        s.rotation.y = idle * 0.2 + i * 0.24 + p * 1.8;
      });
      dims.forEach((d, i) => {
        const ang = idle * 0.55 + (i / 4) * Math.PI * 2 + p * 2.5;
        d.position.set(Math.cos(ang) * 2.15, Math.sin(ang * 2) * 0.45, Math.sin(ang) * 2.15);
        d.rotation.y = ang;
      });

      rootGroup.rotation.y = p * Math.PI * 1.1 + ptrX * 0.35 + dragY;
      rootGroup.rotation.x = 0.22 + ptrY * 0.25 + dragX;
    };
  }

  if (mode === "assembly") {
    const wfCube = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(2.8, 2.8, 2.8)),
      mats.lineTeal
    );
    rootGroup.add(wfCube);

    const blockGeo = new THREE.BoxGeometry(1.18, 1.18, 1.18);
    const offsets: [number, number, number][] = [
      [-0.66, 0.66, 0.66],
      [0.66, 0.66, -0.66],
      [-0.66, -0.66, -0.66],
      [0.66, -0.66, 0.66],
      [0.66, 0.66, 0.66],
      [-0.66, -0.66, 0.66],
      [-0.66, 0.66, -0.66],
      [0.66, -0.66, -0.66],
    ];
    const modMats = [
      mats.espresso,
      mats.tealGlass,
      mats.sand,
      mats.coral,
      mats.linen,
      mats.tealGlass,
      mats.sand,
      mats.espresso,
    ];
    // Precompute normalized direction vectors once (zero hot-loop Vector3 allocations)
    const modules = offsets.map((coords, idx) => {
      const target = new THREE.Vector3(...coords);
      const dir = target.clone().normalize();
      const mesh = new THREE.Mesh(blockGeo, modMats[idx]);
      rootGroup.add(mesh);
      return { mesh, target, dir };
    });

    const centerCore = new THREE.Mesh(new THREE.IcosahedronGeometry(0.62, 0), mats.coral);
    rootGroup.add(centerCore);

    return ({ p, idle, explodeOverride, ptrX, ptrY, dragY, dragX }) => {
      const assembleT = explodeOverride !== null ? 1 - explodeOverride : p;
      const spread = (1 - assembleT) * 2.05;
      modules.forEach(({ mesh, target, dir }, idx) => {
        mesh.position.copy(target).addScaledVector(dir, spread);
        mesh.rotation.x = (1 - assembleT) * (idx % 2 === 0 ? 1.1 : -1.1);
        mesh.rotation.y = (1 - assembleT) * (idx * 0.4);
        mesh.scale.setScalar(0.42 + assembleT * 0.58);
      });
      wfCube.rotation.y = idle * 0.16 + p * Math.PI * 0.6;
      centerCore.rotation.y = -idle * 0.7;
      centerCore.scale.setScalar(1.15 - assembleT * 0.35);

      rootGroup.rotation.y = 0.4 + p * Math.PI * 1.6 + ptrX * 0.32 + dragY;
      rootGroup.rotation.x = 0.32 - p * 0.15 + ptrY * 0.22 + dragX;
    };
  }

  if (mode === "gyroscope") {
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.09, 24, 96), mats.espresso);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.075, 24, 84), mats.sand);
    const ring3 = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.06, 20, 72), mats.tealGlass);
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.62, 0), mats.coral);
    const halo = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(2.45, 0)),
      mats.lineSand
    );
    rootGroup.add(ring1, ring2, ring3, core, halo);

    return ({ p, idle, ptrX, ptrY, dragY, dragX }) => {
      ring1.rotation.x = Math.PI * 0.35 + p * Math.PI * 1.8 + idle * 0.26;
      ring1.rotation.y = p * Math.PI + idle * 0.18;
      ring2.rotation.y = -p * Math.PI * 1.5 - idle * 0.34;
      ring2.rotation.z = Math.PI * 0.25 + p * 1.2;
      ring3.rotation.x = -p * Math.PI * 2.0 + idle * 0.45;
      core.rotation.y = idle * 0.9 + p * Math.PI * 2.4;
      halo.rotation.y = -idle * 0.14;

      rootGroup.rotation.y = ptrX * 0.4 + dragY;
      rootGroup.rotation.x = 0.18 + ptrY * 0.3 + dragX;
    };
  }

  // mode === "beacon"
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.18, 1), mats.tealGlass);
  const cage = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.58, 0)),
    mats.lineSand
  );
  const orbit1 = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.055, 20, 84), mats.coral);
  const orbit2 = new THREE.Mesh(new THREE.TorusGeometry(2.42, 0.04, 16, 84), mats.sand);
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 24), mats.coral);
  dot.position.set(2.05, 0, 0);
  orbit1.add(dot);
  rootGroup.add(core, cage, orbit1, orbit2);

  return ({ p, idle, beaconAccent, ptrX, ptrY, dragY, dragX }) => {
    core.material = beaconAccent === "pink" ? mats.coral : mats.tealGlass;
    core.rotation.y = idle * 0.5 + p * Math.PI * 1.5;
    core.rotation.x = idle * 0.25;
    cage.rotation.y = -idle * 0.22 - p * Math.PI;
    orbit1.rotation.x = Math.PI * 0.36 + p * 1.2;
    orbit1.rotation.z = idle * 0.72;
    orbit2.rotation.x = -Math.PI * 0.42;
    orbit2.rotation.y = -idle * 0.4 + p * 1.5;

    rootGroup.rotation.y = ptrX * 0.46 + dragY;
    rootGroup.rotation.x = 0.14 + ptrY * 0.34 + dragX;
  };
}

export function ScrollSculptureStage({
  mode,
  progressRef,
  explodeOverride = null,
  wireframe = false,
  paused = false,
  beaconAccent = "olive",
  ariaLabel,
  className = "",
}: ScrollSculptureStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const explodeRef = useRef<number | null>(explodeOverride);
  const wireframeRef = useRef<boolean>(wireframe);
  const pausedRef = useRef<boolean>(paused);
  const beaconAccentRef = useRef<"olive" | "pink">(beaconAccent);
  const dirtyRef = useRef<boolean>(true);

  useEffect(() => {
    explodeRef.current = explodeOverride;
    dirtyRef.current = true;
  }, [explodeOverride]);

  useEffect(() => {
    wireframeRef.current = wireframe;
    dirtyRef.current = true;
  }, [wireframe]);

  useEffect(() => {
    pausedRef.current = paused;
    dirtyRef.current = true;
  }, [paused]);

  useEffect(() => {
    beaconAccentRef.current = beaconAccent;
    dirtyRef.current = true;
  }, [beaconAccent]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = mqReduced.matches;
    const onReducedChange = () => {
      reducedMotion = mqReduced.matches;
      dirtyRef.current = true;
    };
    mqReduced.addEventListener("change", onReducedChange);

    const isMobile = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    const scene = new THREE.Scene();
    const { envRT, envTex } = createStudioEnvironment(renderer);
    scene.environment = envTex;
    scene.environmentIntensity = 1.15;

    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0.45, 7.6);
    camera.lookAt(0, 0, 0);

    const hemi = new THREE.HemisphereLight(PALETTE_HEX.paper, PALETTE_HEX.oliveDeep, 0.82);
    const keyLight = new THREE.DirectionalLight(PALETTE_HEX.paper, 2.6);
    keyLight.position.set(4.5, 6.2, 5.5);
    const warmRim = new THREE.DirectionalLight(0xd9ceb8, 1.9);
    warmRim.position.set(-5.5, 2.2, -3.5);
    const oliveRim = new THREE.DirectionalLight(0x889c36, 1.7);
    oliveRim.position.set(4.2, -3.5, -4.0);
    scene.add(hemi, keyLight, warmRim, oliveRim);

    const mats: SculptureMaterials = {
      espresso: new THREE.MeshPhysicalMaterial({
        color: 0x2a300a,
        roughness: 0.28,
        metalness: 0.42,
        clearcoat: 0.72,
        clearcoatRoughness: 0.18,
      }),
      sand: new THREE.MeshPhysicalMaterial({
        color: PALETTE_HEX.whitewash,
        roughness: 0.34,
        metalness: 0.12,
        clearcoat: 0.42,
        clearcoatRoughness: 0.24,
      }),
      linen: new THREE.MeshPhysicalMaterial({
        color: PALETTE_HEX.stone,
        roughness: 0.26,
        metalness: 0.18,
        clearcoat: 0.65,
        clearcoatRoughness: 0.16,
      }),
      tealGlass: new THREE.MeshPhysicalMaterial({
        color: 0x4d5a1c,
        roughness: 0.18,
        metalness: 0.26,
        clearcoat: 0.95,
        clearcoatRoughness: 0.1,
        iridescence: 0.4,
        iridescenceIOR: 1.32,
        iridescenceThicknessMinimum: 120,
        iridescenceThicknessMaximum: 340,
      }),
      coral: new THREE.MeshPhysicalMaterial({
        color: PALETTE_HEX.sakura,
        roughness: 0.24,
        metalness: 0.28,
        clearcoat: 0.84,
        clearcoatRoughness: 0.14,
      }),
      lineTeal: new THREE.LineBasicMaterial({
        color: PALETTE_HEX.stone,
        transparent: true,
        opacity: 0.52,
      }),
      lineSand: new THREE.LineBasicMaterial({
        color: PALETTE_HEX.whitewash,
        transparent: true,
        opacity: 0.42,
      }),
    };
    const pbrMaterials = [mats.espresso, mats.sand, mats.linen, mats.tealGlass, mats.coral];

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);
    const updateSculpture = buildSculpture(mode, rootGroup, mats);

    let pointerX = 0;
    let pointerY = 0;
    let smoothPtrX = 0;
    let smoothPtrY = 0;
    let isDragging = false;
    let lastClientX = 0;
    let lastClientY = 0;
    let dragRotY = 0;
    let dragRotX = 0;
    let smoothDragY = 0;
    let smoothDragX = 0;
    let smoothProgress = progressRef.current;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
      pointerX = Math.max(-1, Math.min(1, nx));
      pointerY = Math.max(-1, Math.min(1, ny));

      if (isDragging) {
        dragRotY += (e.clientX - lastClientX) * 0.009;
        dragRotX = Math.max(-0.85, Math.min(0.85, dragRotX + (e.clientY - lastClientY) * 0.007));
        lastClientX = e.clientX;
        lastClientY = e.clientY;
        dirtyRef.current = true;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      container.setPointerCapture?.(e.pointerId);
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      if (container.hasPointerCapture?.(e.pointerId)) {
        container.releasePointerCapture(e.pointerId);
      }
    };

    const onPointerLeave = () => {
      pointerX = 0;
      pointerY = 0;
      isDragging = false;
    };

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("pointerup", onPointerUp);
    container.addEventListener("pointercancel", onPointerUp);
    container.addEventListener("pointerleave", onPointerLeave, { passive: true });

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);
      const mobileNow = window.innerWidth < 768;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobileNow ? 1.5 : 2));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = mobileNow ? 8.6 : 7.5;
      camera.updateProjectionMatrix();
      dirtyRef.current = true;
    };
    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    let inView = true;
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView) dirtyRef.current = true;
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(container);

    let tabVisible = document.visibilityState === "visible";
    const onVisibilityChange = () => {
      tabVisible = document.visibilityState === "visible";
      if (tabVisible) dirtyRef.current = true;
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    canvas.addEventListener("webglcontextlost", onContextLost);

    // Three.js r188 Timer (THREE.Clock deprecated in r183)
    const timer = new THREE.Timer();
    timer.connect(document);
    let elapsed = 0;

    const renderScene = () => {
      timer.update();
      const dt = Math.min(0.05, timer.getDelta());
      if (!inView || !tabVisible) return;

      const targetProg = Math.max(0, Math.min(1, progressRef.current));
      const isStatic = reducedMotion || pausedRef.current;

      // On-demand render when paused or reduced-motion: responds immediately to Workbench,
      // Wireframe, Project switch, Drag, or Resize without spinning idle GPU frames.
      if (isStatic) {
        const progChanged = Math.abs(targetProg - smoothProgress) > 0.0005;
        const dragChanged =
          Math.abs(dragRotY - smoothDragY) > 0.0005 || Math.abs(dragRotX - smoothDragX) > 0.0005;
        if (!dirtyRef.current && !progChanged && !dragChanged) return;

        smoothProgress = targetProg;
        smoothDragY = dragRotY;
        smoothDragX = dragRotX;
        dirtyRef.current = false;
      } else {
        elapsed += dt;
        smoothProgress += (targetProg - smoothProgress) * 0.11;
        smoothPtrX += (pointerX - smoothPtrX) * 0.08;
        smoothPtrY += (pointerY - smoothPtrY) * 0.08;
        smoothDragY += (dragRotY - smoothDragY) * 0.12;
        smoothDragX += (dragRotX - smoothDragX) * 0.12;
      }

      const wf = wireframeRef.current;
      for (const m of pbrMaterials) {
        if (m.wireframe !== wf) m.wireframe = wf;
      }

      updateSculpture({
        p: smoothProgress,
        idle: isStatic ? 0 : elapsed,
        explodeOverride: explodeRef.current,
        beaconAccent: beaconAccentRef.current,
        ptrX: reducedMotion ? 0 : smoothPtrX,
        ptrY: reducedMotion ? 0 : smoothPtrY,
        dragY: smoothDragY,
        dragX: smoothDragX,
      });

      renderer.render(scene, camera);
    };

    renderer.setAnimationLoop(renderScene);

    return () => {
      renderer.setAnimationLoop(null);
      timer.dispose();
      mqReduced.removeEventListener("change", onReducedChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointerup", onPointerUp);
      container.removeEventListener("pointercancel", onPointerUp);
      container.removeEventListener("pointerleave", onPointerLeave);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      const disposedGeos = new Set<THREE.BufferGeometry>();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
          if (!disposedGeos.has(obj.geometry)) {
            disposedGeos.add(obj.geometry);
            obj.geometry.dispose();
          }
        }
      });
      pbrMaterials.forEach((m) => m.dispose());
      mats.lineTeal.dispose();
      mats.lineSand.dispose();
      envRT.dispose();
      renderer.dispose();
    };
  }, [mode, progressRef]);

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full select-none overflow-hidden ${className}`}
      style={{ touchAction: "pan-y", cursor: webglFailed ? "default" : "grab" }}
    >
      {webglFailed ? (
        <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
          <svg
            aria-label={ariaLabel}
            className="h-44 w-44"
            fill="none"
            role="img"
            viewBox="0 0 200 200"
          >
            <rect height="34" rx="8" stroke={PALETTE.stone} strokeWidth="2.5" width="124" x="38" y="34" />
            <rect height="34" rx="8" stroke={PALETTE.whitewash} strokeWidth="2.5" width="124" x="38" y="83" />
            <rect height="34" rx="8" stroke={PALETTE.sakura} strokeWidth="2.5" width="124" x="38" y="132" />
            <line
              stroke={PALETTE.sakura}
              strokeDasharray="4 4"
              strokeWidth="2"
              x1="100"
              x2="100"
              y1="16"
              y2="184"
            />
          </svg>
          <p className="font-code mt-4 text-xs text-[var(--bg-canvas)]">
            Fallback arsitektur 2D aktif saat akselerasi WebGL tidak tersedia.
          </p>
        </div>
      ) : (
        <canvas
          ref={canvasRef}
          aria-label={ariaLabel}
          className="block h-full w-full"
          role="img"
        />
      )}
    </div>
  );
}
