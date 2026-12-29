"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { TextGeometry } from "three/examples/jsm/geometries/TextGeometry.js";
import { Font, FontLoader } from "three/examples/jsm/loaders/FontLoader.js";
import { PALETTE_HEX } from "@/lib/palette";

interface Sculpted3DTextProps {
  text: string;
  /** "hero" renders bold sculpted cream+olive letters with shadow; "footer" renders tighter closing script */
  variant?: "hero" | "footer";
  paused?: boolean;
  ariaLabel: string;
  className?: string;
}

// Module-level font cache so Hero + Footer share one fetch & parse
let cachedFontPromise: Promise<Font> | null = null;

function loadHelvetikerFont(): Promise<Font> {
  if (!cachedFontPromise) {
    cachedFontPromise = new Promise<Font>((resolve, reject) => {
      const loader = new FontLoader();
      loader.load("/fonts/helvetiker_bold.typeface.json", resolve, undefined, reject);
    });
  }
  return cachedFontPromise;
}

function createDaylightEnv(renderer: THREE.WebGLRenderer): {
  envRT: THREE.WebGLRenderTarget;
  envTex: THREE.Texture;
} {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0xeae5dc);

  const sky = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 18),
    new THREE.MeshBasicMaterial({ color: 0xfbf9f4, side: THREE.DoubleSide })
  );
  sky.position.set(0, 7, 2);
  sky.rotation.x = Math.PI / 2;
  envScene.add(sky);

  const sakuraBounce = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 7),
    new THREE.MeshBasicMaterial({ color: 0xd98fa6, side: THREE.DoubleSide })
  );
  sakuraBounce.position.set(-7, 2.5, 4);
  sakuraBounce.lookAt(0, 0, 0);
  envScene.add(sakuraBounce);

  const oliveBounce = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 8),
    new THREE.MeshBasicMaterial({ color: 0x3b4410, side: THREE.DoubleSide })
  );
  oliveBounce.position.set(6, -3, 2);
  oliveBounce.lookAt(0, 0, 0);
  envScene.add(oliveBounce);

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

interface LetterEntry {
  mesh: THREE.Mesh;
  baseX: number;
  baseY: number;
  phase: number;
  hopVel: number;
  hopY: number;
  spinBoost: number;
}

export function Sculpted3DText({
  text,
  variant = "hero",
  paused = false,
  ariaLabel,
  className = "",
}: Sculpted3DTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [fallback, setFallback] = useState(false);

  const pausedRef = useRef(paused);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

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
      setFallback(true);
      return;
    }

    let disposed = false;
    let rafId = 0;

    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = mqReduced.matches;
    const onReducedChange = () => {
      reducedMotion = mqReduced.matches;
    };
    mqReduced.addEventListener("change", onReducedChange);

    const isMobile = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    const { envRT, envTex } = createDaylightEnv(renderer);
    scene.environment = envTex;
    scene.environmentIntensity = 1.05;

    const camera = new THREE.PerspectiveCamera(34, 16 / 9, 0.1, 100);
    camera.position.set(0, 1.35, 11.5);
    camera.lookAt(0, -0.1, 0);

    const hemi = new THREE.HemisphereLight(0xfdfbf7, 0x262c08, 0.96);
    const keyLight = new THREE.DirectionalLight(0xfffaf2, 2.8);
    keyLight.position.set(5.5, 9.5, 7.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 28;
    keyLight.shadow.camera.left = -8;
    keyLight.shadow.camera.right = 8;
    keyLight.shadow.camera.top = 5;
    keyLight.shadow.camera.bottom = -5;
    keyLight.shadow.radius = 5;

    const rimLight = new THREE.DirectionalLight(0xd96e90, 1.6);
    rimLight.position.set(-7.0, 3.8, -3.5);
    const fillLight = new THREE.DirectionalLight(0x9cb342, 1.05);
    fillLight.position.set(6.0, -2.5, 4.0);
    scene.add(hemi, keyLight, rimLight, fillLight);

    // Subtle soft contact shadow catcher directly below the sculpted lettering
    const shadowPlaneGeo = new THREE.PlaneGeometry(24, 10);
    const shadowPlaneMat = new THREE.ShadowMaterial({
      color: PALETTE_HEX.oliveDeep,
      opacity: 0.22,
    });
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.84;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    // Glossy Sculpted Architectural Dual-Tone PBR Materials:
    // Front face = Deep Glossy Moss Olive with strong clearcoat catchlights;
    // Extruded beveled side = Warm Ceramic Cream for unmistakable 3D volume!
    const faceMat = new THREE.MeshPhysicalMaterial({
      color: variant === "hero" ? 0x2a3109 : 0x2f370b,
      roughness: 0.14,
      metalness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });
    const bevelMat = new THREE.MeshPhysicalMaterial({
      color: 0xe2dcd0,
      roughness: 0.22,
      metalness: 0.18,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
    });
    const accentFaceMat = new THREE.MeshPhysicalMaterial({
      color: PALETTE_HEX.sakura,
      roughness: 0.14,
      metalness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });

    const wordGroup = new THREE.Group();
    scene.add(wordGroup);

    const letters: LetterEntry[] = [];
    const createdGeos: THREE.BufferGeometry[] = [];
    let totalWordWidth = 8;

    const fitCamera = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);
      const aspect = w / h;
      camera.aspect = aspect;
      const vFovRad = (camera.fov * Math.PI) / 180;
      const hFovRad = 2 * Math.atan(Math.tan(vFovRad / 2) * aspect);
      const padFactor = w < 640 ? 1.16 : 1.24;
      const distW = (totalWordWidth * padFactor) / (2 * Math.tan(hFovRad / 2));
      const distH = (2.6 * 1.65) / (2 * Math.tan(vFovRad / 2));
      camera.position.z = Math.max(6.8, Math.min(22, Math.max(distW, distH)));
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    let inView = true;
    let tabVisible = document.visibilityState === "visible";
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    const onVisibility = () => {
      tabVisible = document.visibilityState === "visible";
    };
    document.addEventListener("visibilitychange", onVisibility);

    let ptrX = 0;
    let ptrY = 0;
    let smoothPtrX = 0;
    let smoothPtrY = 0;
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(99, 99);
    let hoveredIdx = -1;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);
      ptrX = Math.max(-1, Math.min(1, nx));
      ptrY = Math.max(-1, Math.min(1, ny));
      pointerNdc.set(nx, ny);
    };

    const onPointerDown = () => {
      if (hoveredIdx >= 0 && letters[hoveredIdx] && !reducedMotion) {
        letters[hoveredIdx].hopVel = 0.16;
        letters[hoveredIdx].spinBoost = 0.45;
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerdown", onPointerDown);

    const ro = new ResizeObserver(fitCamera);
    ro.observe(container);

    const timer = new THREE.Timer();
    let elapsed = 0;
    let staticDrawn = false;

    const renderLoop = (timestamp?: number) => {
      if (disposed) return;
      rafId = window.requestAnimationFrame(renderLoop);
      if (!inView || !tabVisible || letters.length === 0) return;

      const isStatic = reducedMotion || pausedRef.current;
      if (isStatic && staticDrawn) return;

      timer.update(timestamp);
      const dt = Math.min(0.05, timer.getDelta());

      if (!isStatic) {
        elapsed += dt;
        smoothPtrX += (ptrX - smoothPtrX) * 0.07;
        smoothPtrY += (ptrY - smoothPtrY) * 0.07;

        // Raycast hover hop on individual sculpted letters
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(
          letters.map((l) => l.mesh),
          false
        );
        const hitMesh = hits[0]?.object;
        const newHover = hitMesh ? letters.findIndex((l) => l.mesh === hitMesh) : -1;
        if (newHover !== hoveredIdx) {
          if (newHover >= 0 && letters[newHover]) {
            letters[newHover].hopVel = Math.max(letters[newHover].hopVel, 0.1);
          }
          hoveredIdx = newHover;
        }
      }

      wordGroup.rotation.y = smoothPtrX * 0.18 - 0.08;
      wordGroup.rotation.x = -smoothPtrY * 0.1 + 0.14;

      for (let i = 0; i < letters.length; i++) {
        const entry = letters[i];
        if (!isStatic) {
          entry.hopVel = (entry.hopVel - entry.hopY * 0.22) * 0.82;
          entry.hopY += entry.hopVel;
          entry.spinBoost *= 0.9;
        } else {
          entry.hopY = 0;
          entry.spinBoost = 0;
        }

        const wave = isStatic ? 0 : Math.sin(elapsed * 1.9 + entry.phase) * 0.065;
        entry.mesh.position.y = entry.baseY + wave + entry.hopY;
        entry.mesh.rotation.y = entry.spinBoost + (isStatic ? 0 : Math.sin(elapsed * 1.1 + entry.phase) * 0.04);
        entry.mesh.rotation.z = isStatic ? 0 : Math.cos(elapsed * 1.4 + entry.phase) * 0.018;
      }

      renderer.render(scene, camera);
      staticDrawn = isStatic;
    };

    loadHelvetikerFont()
      .then((font) => {
        if (disposed) return;

        const chars = Array.from(text);
        const fontSize = variant === "hero" ? 1.55 : 1.32;
        const letterGap = variant === "hero" ? 0.12 : 0.1;
        const spaceWidth = fontSize * 0.42;

        // First pass: measure total width so we center cleanly at X=0
        const tempGeos: Array<{ char: string; geo: TextGeometry | null; w: number; h: number; minX: number; minY: number }> = [];
        let cursor = 0;

        chars.forEach((ch) => {
          if (ch === " ") {
            tempGeos.push({ char: ch, geo: null, w: spaceWidth, h: 0, minX: 0, minY: 0 });
            cursor += spaceWidth;
            return;
          }
          const geo = new TextGeometry(ch, {
            font,
            size: fontSize,
            depth: variant === "hero" ? 0.64 : 0.48,
            curveSegments: 18,
            bevelEnabled: true,
            bevelThickness: variant === "hero" ? 0.2 : 0.15,
            bevelSize: variant === "hero" ? 0.095 : 0.072,
            bevelSegments: 8,
          });
          geo.computeBoundingBox();
          const bb = geo.boundingBox!;
          const w = bb.max.x - bb.min.x;
          const h = bb.max.y - bb.min.y;
          // Center geometry locally around its own X/Z center and baseline Y
          geo.translate(-(bb.min.x + w / 2), -bb.min.y, -(variant === "hero" ? 0.32 : 0.24));
          createdGeos.push(geo);
          tempGeos.push({ char: ch, geo, w, h, minX: bb.min.x, minY: bb.min.y });
          cursor += w + letterGap;
        });

        totalWordWidth = Math.max(4, cursor - letterGap);
        let runX = -totalWordWidth / 2;

        // Subtle signature Sakura seal accent strictly on the single 'i' in Portofolio
        const accentCharIdx = variant === "hero" ? text.indexOf("i") : -1;

        tempGeos.forEach((item, idx) => {
          if (!item.geo) {
            runX += item.w;
            return;
          }
          const cx = runX + item.w / 2;
          const useAccent = idx === accentCharIdx;
          const mesh = new THREE.Mesh(item.geo, [useAccent ? accentFaceMat : faceMat, bevelMat]);
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          const baseY = -fontSize * 0.42;
          mesh.position.set(cx, baseY, 0);
          wordGroup.add(mesh);
          letters.push({
            mesh,
            baseX: cx,
            baseY,
            phase: idx * 0.52,
            hopVel: 0,
            hopY: 0,
            spinBoost: 0,
          });
          runX += item.w + letterGap;
        });

        fitCamera();
        renderer.render(scene, camera);
        setReady(true);
        rafId = window.requestAnimationFrame(renderLoop);
      })
      .catch(() => {
        if (!disposed) setFallback(true);
      });

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      mqReduced.removeEventListener("change", onReducedChange);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerdown", onPointerDown);
      createdGeos.forEach((g) => g.dispose());
      shadowPlaneGeo.dispose();
      shadowPlaneMat.dispose();
      faceMat.dispose();
      bevelMat.dispose();
      accentFaceMat.dispose();
      envRT.dispose();
      renderer.dispose();
    };
  }, [text, variant]);

  return (
    <div ref={containerRef} className={`relative h-full w-full select-none ${className}`}>
      {!fallback && (
        <canvas
          ref={canvasRef}
          aria-label={ariaLabel}
          className="block h-full w-full cursor-pointer"
          role="img"
          style={{ opacity: ready ? 1 : 0, transition: "opacity 320ms ease-out" }}
        />
      )}

      {(fallback || !ready) && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-4">
          <span
            className="font-display text-center font-extrabold tracking-[-0.04em] text-[var(--bg-olive)]"
            style={{
              fontSize: variant === "hero" ? "clamp(3.2rem, 11vw, 8.2rem)" : "clamp(2.4rem, 7.5vw, 5.6rem)",
              textShadow: "0 10px 24px rgba(37, 42, 8, 0.16)",
            }}
          >
            {text}
          </span>
        </div>
      )}
    </div>
  );
}
