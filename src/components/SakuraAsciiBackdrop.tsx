"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface SakuraAsciiBackdropProps {
  /** Visual blend mode: pure live colored ASCII or crisp illustration softly veiled behind live ASCII */
  mode?: "hybrid" | "pure-ascii";
  /** Pause petal & river wave motion (WCAG 2.2.2) */
  paused?: boolean;
  className?: string;
}

interface SceneryCell {
  col: number;
  row: number;
  glyph: string;
  color: string;
  isWater: boolean;
  isPink: boolean;
  phase: number;
}

interface DriftingPetal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  glyph: string;
  size: number;
  alpha: number;
  phase: number;
}

// Wallpaper-inspired scenic ASCII characters: dense olive branches -> sakura petals -> river ripples
const FOLIAGE_RAMP = "@#%WM&xt+*:.";
const SAKURA_GLYPHS = ["*", "%", "+", "~", ".", "x"];
const WATER_GLYPHS = ["=", "~", "-", ":", "."];

export function SakuraAsciiBackdrop({
  mode = "hybrid",
  paused = false,
  className = "",
}: SakuraAsciiBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  const pausedRef = useRef(paused);
  const modeRef = useRef(mode);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let disposed = false;
    let rafId = 0;
    let cells: SceneryCell[] = [];
    let gridCols = 96;
    let gridRows = 48;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPtrX = 0;
    let smoothPtrY = 0;
    let inView = true;
    let tabVisible = document.visibilityState === "visible";

    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = mqReduced.matches;
    const onReducedChange = () => {
      reducedMotion = mqReduced.matches;
    };
    mqReduced.addEventListener("change", onReducedChange);

    const petals: DriftingPetal[] = Array.from({ length: 28 }, (_, i) => ({
      x: (i * 0.037 + 0.05) % 1,
      y: (i * 0.071) % 1,
      vx: 0.012 + (i % 5) * 0.004,
      vy: 0.018 + (i % 4) * 0.006,
      glyph: i % 3 === 0 ? "*" : i % 3 === 1 ? "~" : ".",
      size: 11 + (i % 4) * 2,
      alpha: 0.45 + (i % 4) * 0.12,
      phase: i * 1.13,
    }));

    const buildCellsFromImage = (img: HTMLImageElement) => {
      const mobile = window.innerWidth < 768;
      gridCols = mobile ? 62 : 112;
      gridRows = mobile ? 36 : 56;

      const off = document.createElement("canvas");
      off.width = gridCols;
      off.height = gridRows;
      const offCtx = off.getContext("2d", { willReadFrequently: true });
      if (!offCtx) return;

      offCtx.drawImage(img, 0, 0, gridCols, gridRows);
      const data = offCtx.getImageData(0, 0, gridCols, gridRows).data;
      const built: SceneryCell[] = [];

      for (let r = 0; r < gridRows; r++) {
        const ny = r / gridRows;
        for (let c = 0; c < gridCols; c++) {
          const nx = c / gridCols;
          const offIdx = (r * gridCols + c) * 4;
          const R = data[offIdx];
          const G = data[offIdx + 1];
          const B = data[offIdx + 2];
          const lum = (0.299 * R + 0.587 * G + 0.114 * B) / 255;

          // Keep sunlit central sky airy so display typography & 3D ASCII portrait stay crystal clear
          const centerClear = nx > 0.25 && nx < 0.72 && ny < 0.54;
          if (lum > 0.89 && centerClear) continue;
          if (lum > 0.94) continue;

          // Classify pixel into Ref 1 Botanical Triad: Bougainvillea Pink / Olive Green / River Ripple
          const pinkness = R - G * 0.86 - (255 - B) * 0.08;
          const isPink = pinkness > 18 && R > 155;
          const isWater = ny > 0.62 && nx > 0.26 && nx < 0.78;

          let glyph: string;
          let color: string;
          if (isPink) {
            const pIdx = Math.min(SAKURA_GLYPHS.length - 1, Math.floor((1 - lum) * SAKURA_GLYPHS.length));
            glyph = SAKURA_GLYPHS[pIdx];
            color = lum < 0.58 ? "#D9369C" : lum < 0.76 ? "#DF5CAD" : "#E58BC2";
          } else if (isWater) {
            const wIdx = Math.min(WATER_GLYPHS.length - 1, Math.floor(lum * WATER_GLYPHS.length));
            glyph = WATER_GLYPHS[wIdx];
            color = lum < 0.52 ? "rgba(49, 54, 7, 0.55)" : "rgba(158, 29, 110, 0.44)";
          } else {
            const fIdx = Math.min(FOLIAGE_RAMP.length - 1, Math.floor(lum * FOLIAGE_RAMP.length));
            glyph = FOLIAGE_RAMP[fIdx];
            const alpha = lum < 0.42 ? 0.64 : lum < 0.72 ? 0.44 : 0.26;
            color = `rgba(49, 54, 7, ${alpha})`;
          }

          built.push({
            col: c,
            row: r,
            glyph,
            color,
            isWater,
            isPink,
            phase: (c * 0.31 + r * 0.47) % (Math.PI * 2),
          });
        }
      }
      cells = built;
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(container);

    const onVisibility = () => {
      tabVisible = document.visibilityState === "visible";
    };
    document.addEventListener("visibilitychange", onVisibility);

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      pointerY = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let lastTime = performance.now();
    let elapsed = 0;
    let staticDrawn = false;

    const draw = (now: number) => {
      if (disposed) return;
      rafId = window.requestAnimationFrame(draw);
      if (!inView || !tabVisible || cells.length === 0) return;

      const isStatic = reducedMotion || pausedRef.current;
      if (isStatic && staticDrawn) return;

      const dt = Math.min(0.05, (now - lastTime) * 0.001);
      lastTime = now;
      if (!isStatic) {
        elapsed += dt;
        smoothPtrX += (pointerX - smoothPtrX) * 0.06;
        smoothPtrY += (pointerY - smoothPtrY) * 0.06;
      }

      const rect = container.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const cellW = w / gridCols;
      const cellH = h / gridRows;
      const fontSize = Math.max(8, Math.min(13, Math.round(cellH * 0.88)));
      const computedMono = getComputedStyle(document.documentElement)
        .getPropertyValue("--font-mono")
        .trim();
      ctx.font = `600 ${fontSize}px ${computedMono || "JetBrains Mono"}, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const isPure = modeRef.current === "pure-ascii";
      ctx.globalAlpha = isPure ? 0.94 : 0.72;

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        let x = (cell.col + 0.5) * cellW;
        let y = (cell.row + 0.5) * cellH;

        if (!isStatic) {
          if (cell.isWater) {
            x += Math.sin(elapsed * 2.1 + cell.phase) * 3.4 + smoothPtrX * 5;
          } else if (cell.isPink) {
            x += Math.sin(elapsed * 1.35 + cell.phase) * 1.8 - smoothPtrX * 4;
            y += Math.cos(elapsed * 1.1 + cell.phase) * 1.4 - smoothPtrY * 3;
          }
        }

        ctx.fillStyle = cell.color;
        ctx.fillText(cell.glyph, x, y);
      }

      // Drifting Bougainvillea Sakura ASCII petals
      if (!reducedMotion) {
        for (const petal of petals) {
          if (!isStatic) {
            petal.x += (petal.vx + smoothPtrX * 0.008) * dt;
            petal.y += petal.vy * dt;
            if (petal.x > 1.05) petal.x = -0.05;
            if (petal.x < -0.05) petal.x = 1.05;
            if (petal.y > 1.05) {
              petal.y = -0.05;
              petal.x = (petal.x + 0.31) % 1;
            }
          }
          const px = petal.x * w + Math.sin(elapsed * 1.9 + petal.phase) * 8;
          const py = petal.y * h;
          ctx.globalAlpha = petal.alpha;
          ctx.fillStyle = "#D9369C";
          ctx.font = `700 ${petal.size}px ${computedMono || "JetBrains Mono"}, monospace`;
          ctx.fillText(petal.glyph, px, py);
        }
      }

      ctx.globalAlpha = 1;
      staticDrawn = isStatic;
    };

    const img = new window.Image();
    img.src = "/scenery/tokyo-sakura-sample.png";
    img.onload = () => {
      if (disposed) return;
      buildCellsFromImage(img);
      setReady(true);
      rafId = window.requestAnimationFrame(draw);
    };

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      mqReduced.removeEventListener("change", onReducedChange);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Nano Banana FHD Tokyo Sakura Riverside layer softly harmonized into Whitewash */}
      <Image
        alt=""
        className="object-cover object-center transition-opacity duration-500"
        fill
        priority
        sizes="100vw"
        src="/scenery/tokyo-sakura-fhd.webp"
        style={{
          opacity: mode === "pure-ascii" ? 0.08 : 0.34,
        }}
      />
      {/* Live Colored ASCII Tokyo Sakura & River Ripples Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full transition-opacity duration-300"
        style={{ opacity: ready ? 1 : 0 }}
      />
      {/* Gentle Whitewash atmospheric veil in center so typography & 3D ASCII portrait always stay razor-legible */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 64% at 48% 46%, rgba(235, 231, 226, 0.78) 0%, rgba(235, 231, 226, 0.28) 65%, rgba(235, 231, 226, 0.08) 100%)",
        }}
      />
    </div>
  );
}
