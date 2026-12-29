"use client";

import { useEffect, useRef } from "react";

interface AsciiBridgeLoaderCanvasProps {
  /** Normalized loader progress 0..1 controlling runner crossing the wooden bridge */
  progressRef: React.MutableRefObject<number>;
  /** Static single-frame mode for prefers-reduced-motion */
  reducedMotion?: boolean;
}

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  freq: number;
  glyphOffset: number;
  tone: number;
  onWater: boolean;
}

interface StepSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
}

const PETAL_GLYPHS = ["*", "~", "'", ",", "v", "."] as const;
const PETAL_COLORS = ["#B33E64", "#C9567B", "#DF84A1", "#9B2C52"] as const;
const BLOSSOM_GLYPHS = ["@", "*", "&", "o", "+", ".", ","] as const;
const BLOSSOM_COLORS = ["#9F3056", "#B8436A", "#CF6488", "#E392AE"] as const;
const WATER_GLYPHS = ["~", "~", "-", "_", "=", ".", "~"] as const;
const WATER_COLORS = ["#486B61", "#5F8076", "#7E9C92", "#A2B9B1"] as const;

/**
 * 8-frame articulated ASCII sprint cycle facing right (6 rows high, 7 cols wide).
 * Each frame aligns the lowest foot cleanly at row index 5 (standing on bridge deck).
 */
const RUNNER_FRAMES: readonly (readonly string[])[] = [
  [
    "   _O  ",
    "  /|)  ",
    "  /|   ",
    "  /\\   ",
    " /  \\  ",
    "/    \\ ",
  ],
  [
    "   _O  ",
    "  <|\\  ",
    "   |\\  ",
    "  /|   ",
    " / |\\  ",
    "   | \\ ",
  ],
  [
    "    O  ",
    "   (|> ",
    "   |\\  ",
    "   |\\  ",
    "   | \\ ",
    "  /   \\",
  ],
  [
    "   _O  ",
    "   /|\\ ",
    "   /|  ",
    "  / |  ",
    " <  |  ",
    "    |\\ ",
  ],
  [
    "   _O  ",
    "  (/|> ",
    "   |\\  ",
    "  / \\  ",
    " /   \\ ",
    "<     >",
  ],
  [
    "   _O  ",
    "  /|\\  ",
    "  /|   ",
    "  |\\   ",
    "  | \\  ",
    " /  |  ",
  ],
  [
    "    O  ",
    "  <|\\  ",
    "   /|  ",
    "  / \\  ",
    " /  |  ",
    "    |  ",
  ],
  [
    "   _O  ",
    "  (/|  ",
    "   |\\  ",
    "  /|\\  ",
    " /  \\  ",
    "<    \\ ",
  ],
];

function quadBezier(
  t: number,
  x0: number,
  y0: number,
  cx: number,
  cy: number,
  x1: number,
  y1: number
): [number, number] {
  const mt = 1 - t;
  return [
    mt * mt * x0 + 2 * mt * t * cx + t * t * x1,
    mt * mt * y0 + 2 * mt * t * cy + t * t * y1,
  ];
}

function hash2d(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

export function AsciiBridgeLoaderCanvas({
  progressRef,
  reducedMotion = false,
}: AsciiBridgeLoaderCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let cols = 88;
    let rows = 30;
    let cellW = 10;
    let cellH = 16;
    let fontSize = 13;

    let charBuf: string[] = [];
    let colorBuf: string[] = [];
    let canopyAnchors: Array<{ c: number; r: number }> = [];
    let petals: Petal[] = [];
    const sparks: StepSpark[] = [];

    let windCursorBias = 0;
    let lastFootFrame = -1;
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const bridgeNormY = (u: number) => 0.67 - 0.095 * Math.sin(Math.max(0, Math.min(1, u)) * Math.PI);

    const buildCanopyAnchors = () => {
      canopyAnchors = [];
      const clusters = [
        // Main left sakura tree overhanging boughs
        { cx: 0.12, cy: 0.24, rx: 0.15, ry: 0.14 },
        { cx: 0.25, cy: 0.17, rx: 0.16, ry: 0.13 },
        { cx: 0.39, cy: 0.19, rx: 0.13, ry: 0.11 },
        { cx: 0.05, cy: 0.35, rx: 0.11, ry: 0.1 },
        // Companion right sakura bough framing exit
        { cx: 0.87, cy: 0.18, rx: 0.15, ry: 0.12 },
        { cx: 0.96, cy: 0.28, rx: 0.11, ry: 0.11 },
      ];

      for (let r = 0; r < rows; r++) {
        const v = r / Math.max(1, rows - 1);
        for (let c = 0; c < cols; c++) {
          const u = c / Math.max(1, cols - 1);
          for (const cl of clusters) {
            const dx = (u - cl.cx) / cl.rx;
            const dy = (v - cl.cy) / cl.ry;
            const dist = dx * dx + dy * dy;
            const noise = hash2d(c, r) * 0.42;
            if (dist + noise < 1.02) {
              canopyAnchors.push({ c, r });
              break;
            }
          }
        }
      }
    };

    const spawnPetal = (randomY = false): Petal => {
      const anchor =
        canopyAnchors.length > 0
          ? canopyAnchors[Math.floor(Math.random() * canopyAnchors.length)]
          : { c: Math.random() * cols * 0.4, r: 2 };
      return {
        x: randomY ? Math.random() * cols : anchor.c + (Math.random() - 0.5) * 2,
        y: randomY ? Math.random() * rows * 0.88 : anchor.r + Math.random() * 1.5,
        vx: 2.8 + Math.random() * 3.6,
        vy: 1.9 + Math.random() * 2.4,
        phase: Math.random() * Math.PI * 2,
        freq: 1.4 + Math.random() * 2.0,
        glyphOffset: Math.floor(Math.random() * PETAL_GLYPHS.length),
        tone: Math.floor(Math.random() * PETAL_COLORS.length),
        onWater: false,
      };
    };

    const initPetals = () => {
      const targetCount = cols < 68 ? 34 : 58;
      petals = Array.from({ length: targetCount }, () => spawnPetal(true));
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(300, Math.floor(rect.width));
      height = Math.max(240, Math.floor(rect.height));

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Compute balanced ASCII grid dimensions for both Mobile and Desktop
      fontSize = width < 480 ? 10 : width < 900 ? 12 : 14;
      cellW = fontSize * 0.62;
      cellH = fontSize * 1.18;
      cols = Math.max(52, Math.min(126, Math.floor(width / cellW)));
      rows = Math.max(22, Math.min(40, Math.floor(height / cellH)));

      charBuf = new Array<string>(cols * rows).fill(" ");
      colorBuf = new Array<string>(cols * rows).fill("#252A08");

      buildCanopyAnchors();
      initPetals();
    };

    const setCell = (c: number, r: number, ch: string, color: string) => {
      if (c < 0 || c >= cols || r < 0 || r >= rows) return;
      const idx = r * cols + c;
      charBuf[idx] = ch;
      colorBuf[idx] = color;
    };

    const drawBranch = (
      x0: number,
      y0: number,
      cx: number,
      cy: number,
      x1: number,
      y1: number,
      thicknessStart: number,
      thicknessEnd: number,
      swayAmt: number,
      t: number
    ) => {
      const steps = Math.max(24, Math.floor(cols * 0.65));
      for (let i = 0; i <= steps; i++) {
        const s = i / steps;
        const [bx, by] = quadBezier(s, x0, y0, cx, cy, x1, y1);
        const swayX = Math.sin(t * 1.3 + s * 2.2) * swayAmt * s;
        const colCenter = Math.round((bx + swayX) * (cols - 1));
        const rowCenter = Math.round(by * (rows - 1));
        const rad = Math.round(thicknessStart + (thicknessEnd - thicknessStart) * s);

        for (let dc = -rad; dc <= rad; dc++) {
          const ch =
            rad >= 2
              ? Math.abs(dc) === rad
                ? dc < 0
                  ? "("
                  : ")"
                : (i + dc) % 3 === 0
                  ? "@"
                  : "#"
              : s > 0.65
                ? "/"
                : "M";
          const shade = dc <= 0 ? "#252A08" : "#3E4816";
          setCell(colCenter + dc, rowCenter, ch, shade);
        }
      }
    };

    const renderFrame = (dt: number) => {
      elapsed += dt;
      const t = reducedMotion ? 1.4 : elapsed;
      const prog = reducedMotion ? 0.52 : Math.max(0, Math.min(1, progressRef.current));

      charBuf.fill(" ");

      const riverStartRow = Math.floor(rows * 0.72);

      // 1. Distant Kyoto Mountain Ridge & Soft Clouds
      for (let r = 1; r < riverStartRow; r++) {
        const v = r / Math.max(1, rows - 1);
        for (let c = 0; c < cols; c++) {
          const u = c / Math.max(1, cols - 1);

          // Whisper-soft drifting high clouds
          if (v > 0.08 && v < 0.25) {
            const cloudWave =
              Math.sin(u * 10 - t * 0.25 + r * 0.6) * Math.cos(u * 4.5 + r * 0.4);
            if (cloudWave > 0.72 && hash2d(c, r) > 0.35) {
              setCell(c, r, cloudWave > 0.85 ? "~" : "-", "rgba(76, 87, 32, 0.16)");
            }
          }

          // Distant misty mountain ridge
          const ridgeV =
            0.53 - 0.07 * Math.sin(u * 3.8 + 0.55) - 0.03 * Math.cos(u * 9.2 - 0.4);
          if (v >= ridgeV && v < 0.66) {
            const depth = v - ridgeV;
            if (depth < 0.03) {
              setCell(c, r, (c + r) % 2 === 0 ? "^" : "/", "rgba(76, 87, 32, 0.22)");
            } else if (hash2d(c, r) > 0.55) {
              setCell(c, r, depth > 0.08 ? ":" : ".", "rgba(76, 87, 32, 0.13)");
            }
          }
        }
      }

      // 2. Flowing Multi-Layer ASCII River Underneath
      const runnerU = 0.06 + prog * 0.88;
      const runnerColFloat = runnerU * (cols - 1);
      const pierUs = [0.2, 0.4, 0.6, 0.8];

      for (let r = riverStartRow; r < rows; r++) {
        const depthNorm = (r - riverStartRow) / Math.max(1, rows - riverStartRow);
        for (let c = 0; c < cols; c++) {
          const u = c / Math.max(1, cols - 1);

          // Mossy riverbanks left & right top edges
          if (r < riverStartRow + 2 && (u < 0.11 || u > 0.89)) {
            const bankGlyph = hash2d(c, r) > 0.5 ? '"' : ",";
            setCell(c, r, bankGlyph, "#4C5720");
            continue;
          }

          const wave =
            Math.sin(c * 0.32 - t * 3.6 + r * 1.45) +
            0.55 * Math.cos(c * 0.16 - t * 2.1 - r * 0.8);

          // Bridge pier water reflections
          let nearPier = false;
          for (const pu of pierUs) {
            if (Math.abs(u - pu) < 0.015) {
              nearPier = true;
              break;
            }
          }

          // Runner's dynamic shimmer reflection on the river
          const nearRunnerRefl =
            Math.abs(c - runnerColFloat) < 3.2 && depthNorm < 0.62 && wave > -0.2;

          // Sakura canopy pink reflections on the river
          const sakuraRefl =
            (u < 0.42 || u > 0.8) && wave > 1.05 && hash2d(c + Math.floor(t * 2), r) > 0.62;

          if (nearRunnerRefl) {
            setCell(c, r, wave > 0.3 ? "=" : "~", "rgba(37, 42, 8, 0.38)");
          } else if (nearPier && wave > -0.35) {
            setCell(c, r, r === riverStartRow ? "=" : "~", "rgba(37, 42, 8, 0.34)");
          } else if (sakuraRefl) {
            setCell(c, r, "~", "rgba(179, 62, 100, 0.48)");
          } else {
            const wIdx = Math.abs(Math.floor((wave + 2) * 2.2)) % WATER_GLYPHS.length;
            const cIdx = Math.min(
              WATER_COLORS.length - 1,
              Math.floor((1 - depthNorm * 0.55) * WATER_COLORS.length)
            );
            const glyph =
              wave > 0.65
                ? "~"
                : wave > 0.1
                  ? WATER_GLYPHS[wIdx]
                  : wave > -0.5
                    ? "-"
                    : ".";
            setCell(c, r, glyph, WATER_COLORS[cIdx]);
          }
        }
      }

      // 3. Arched Japanese Wooden Footbridge (Piers + Plank Deck + Handrail + Giboshi Posts)
      for (const pu of pierUs) {
        const pc = Math.round(pu * (cols - 1));
        const deckR = Math.round(bridgeNormY(pu) * (rows - 1));
        for (let r = deckR + 1; r <= riverStartRow + 1; r++) {
          const isWaterline = r === riverStartRow + 1;
          setCell(pc - 1, r, isWaterline ? "~" : "|", isWaterline ? "#5F8076" : "#3A3F1A");
          setCell(pc, r, isWaterline ? "=" : "#", isWaterline ? "#F3EFE7" : "#252A08");
          setCell(pc + 1, r, isWaterline ? "~" : "|", isWaterline ? "#5F8076" : "#3A3F1A");
        }
        // Subtle diagonal timber brace under arch
        if (deckR + 2 < riverStartRow) {
          setCell(pc - 2, deckR + 2, "/", "#4E5526");
          setCell(pc + 2, deckR + 2, "\\", "#4E5526");
        }
      }

      const railOffset = rows < 26 ? 2 : 3;
      const majorPostUs = [0.08, 0.28, 0.5, 0.72, 0.92];

      for (let c = 0; c < cols; c++) {
        const u = c / Math.max(1, cols - 1);
        const deckR = Math.round(bridgeNormY(u) * (rows - 1));
        const railR = deckR - railOffset;

        // Main timber deck planks (double layered for architectural solidity)
        setCell(c, deckR, c % 2 === 0 ? "=" : "#", "#252A08");
        setCell(c, deckR + 1, c % 3 === 0 ? "=" : "-", "#4A5220");

        // Curved wooden top handrail
        setCell(c, railR, "_", "#3A4216");
        if (railOffset >= 3) {
          setCell(c, railR + 1, c % 2 === 0 ? "-" : " ", "rgba(58, 66, 22, 0.65)");
        }

        // Vertical wooden balusters between deck and handrail
        if (c % 4 === 0) {
          for (let r = railR + 1; r < deckR; r++) {
            setCell(c, r, "|", "#4C5720");
          }
        }
      }

      // Major bridge posts with crimson-brass giboshi finial caps
      for (const mu of majorPostUs) {
        const mc = Math.round(mu * (cols - 1));
        const deckR = Math.round(bridgeNormY(mu) * (rows - 1));
        const railR = deckR - railOffset;
        setCell(mc, railR - 1, "o", "#B33E64");
        for (let r = railR; r <= deckR; r++) {
          setCell(mc, r, "H", "#252A08");
        }
      }

      // 4. Sculptural Sakura Tree Trunks & Boughs (Left Grand Tree + Right Companion Branch)
      drawBranch(0.05, 0.76, 0.08, 0.48, 0.16, 0.28, 2, 1, 0.004, t);
      drawBranch(0.14, 0.34, 0.24, 0.22, 0.42, 0.19, 1, 0, 0.009, t);
      drawBranch(0.15, 0.3, 0.18, 0.18, 0.29, 0.12, 1, 0, 0.008, t);
      drawBranch(0.11, 0.42, 0.04, 0.34, 0.0, 0.29, 1, 0, 0.006, t);
      // Right companion overhanging sakura bough
      drawBranch(1.01, 0.24, 0.9, 0.2, 0.79, 0.17, 1, 0, 0.008, t);

      // 5. Swaying Sakura Canopy Blossoms
      const swayColShift = Math.round(Math.sin(t * 1.4) * 0.7);
      for (let i = 0; i < canopyAnchors.length; i++) {
        const anchor = canopyAnchors[i];
        const shimmer = Math.sin(t * 2.2 + anchor.c * 0.35 + anchor.r * 0.6);
        if (shimmer < -0.78) continue; // subtle organic breathing gaps
        const gIdx =
          Math.abs(Math.floor(hash2d(anchor.c, anchor.r) * 10 + (shimmer > 0.55 ? 1 : 0))) %
          BLOSSOM_GLYPHS.length;
        const cIdx = Math.min(
          BLOSSOM_COLORS.length - 1,
          Math.floor(((shimmer + 1) * 0.5) * BLOSSOM_COLORS.length)
        );
        setCell(anchor.c + swayColShift, anchor.r, BLOSSOM_GLYPHS[gIdx], BLOSSOM_COLORS[cIdx]);
      }

      // 6. Articulated 8-Frame ASCII Runner Sprinting Across the Arched Wooden Bridge
      const runnerCol = Math.round(runnerColFloat);
      const runnerDeckRow = Math.round(bridgeNormY(runnerU) * (rows - 1));
      const frameIndex = reducedMotion
        ? 0
        : Math.floor(t * 13.5) % RUNNER_FRAMES.length;
      const bounceOffset =
        !reducedMotion && (frameIndex === 0 || frameIndex === 4) ? -1 : 0;
      const sprite = RUNNER_FRAMES[frameIndex];

      // Kick up subtle footstep sparks on ground-contact frames (2 and 6)
      if (!reducedMotion && (frameIndex === 2 || frameIndex === 6) && frameIndex !== lastFootFrame) {
        lastFootFrame = frameIndex;
        for (let k = 0; k < 2; k++) {
          sparks.push({
            x: runnerCol - 1 - Math.random() * 1.5,
            y: runnerDeckRow - 0.4,
            vx: -3.5 - Math.random() * 2.5,
            vy: -1.4 - Math.random() * 1.5,
            life: 0.45 + Math.random() * 0.25,
          });
        }
      }

      // Draw fluttering Sakura Crimson scarf behind the runner's neck
      const scarfRow = runnerDeckRow - sprite.length + bounceOffset;
      const scarfWave = Math.sin(t * 16) > 0 ? "~" : "-";
      setCell(runnerCol - 3, scarfRow, scarfWave, "#B33E64");
      setCell(runnerCol - 2, scarfRow, "=", "#B33E64");
      setCell(runnerCol - 4, scarfRow + (Math.sin(t * 14 + 1) > 0 ? 0 : 1), ".", "#CF6488");

      // Draw 6-row articulated runner sprite cleanly atop the wooden bridge planks
      for (let sr = 0; sr < sprite.length; sr++) {
        const line = sprite[sr];
        const targetR = runnerDeckRow - (sprite.length - sr) + bounceOffset;
        for (let sc = 0; sc < line.length; sc++) {
          const ch = line[sc];
          if (ch === " ") continue;
          const targetC = runnerCol + sc - 3;
          const runnerColor = sr <= 1 ? "#161905" : sr <= 3 ? "#252A08" : "#161905";
          setCell(targetC, targetR, ch, runnerColor);
        }
      }

      // Update & draw footstep dust/petal sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.vy += 4.2 * dt;
        sp.life -= dt;
        if (sp.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        setCell(
          Math.round(sp.x),
          Math.round(sp.y),
          sp.life > 0.25 ? "*" : ".",
          sp.life > 0.25 ? "#B33E64" : "#6D7452"
        );
      }

      // 7. Falling ASCII Sakura Petals + Floating River Petals
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        if (!reducedMotion) {
          if (p.onWater) {
            p.x += (3.8 + windCursorBias * 1.4) * dt;
            p.y += Math.sin(t * 3 + p.phase) * 0.4 * dt;
          } else {
            p.x += (p.vx + Math.sin(t * p.freq + p.phase) * 2.2 + windCursorBias * 4.5) * dt;
            p.y += p.vy * dt;
            if (p.y >= riverStartRow + 0.5) {
              p.onWater = true;
              p.y = riverStartRow + 0.8 + Math.random() * Math.max(1, rows - riverStartRow - 2);
            }
          }

          if (p.x > cols + 2 || p.x < -3 || p.y > rows + 1) {
            petals[i] = spawnPetal(false);
            continue;
          }
        }

        const gIdx =
          (p.glyphOffset + Math.floor(t * 2.4 + p.phase)) % PETAL_GLYPHS.length;
        const ch = p.onWater ? (Math.sin(t * 4 + p.phase) > 0 ? "," : ".") : PETAL_GLYPHS[gIdx];
        setCell(Math.round(p.x), Math.round(p.y), ch, PETAL_COLORS[p.tone]);
      }

      // 8. Paint onto High-DPI Canvas (batched fillStyle for locked 60fps)
      ctx.fillStyle = "#F4F0E8";
      ctx.fillRect(0, 0, width, height);

      // Subtle warm sunlit parchment vignette
      const grad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.44,
        width * 0.12,
        width * 0.5,
        height * 0.5,
        width * 0.72
      );
      grad.addColorStop(0, "rgba(255, 253, 249, 0.42)");
      grad.addColorStop(1, "rgba(220, 213, 198, 0.34)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      ctx.font = `600 ${fontSize}px 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
      ctx.textBaseline = "top";
      ctx.textAlign = "left";

      const offsetX = Math.floor((width - cols * cellW) * 0.5);
      const offsetY = Math.floor((height - rows * cellH) * 0.5);

      let lastColor = "";
      for (let r = 0; r < rows; r++) {
        const py = offsetY + r * cellH;
        const rowStart = r * cols;
        for (let c = 0; c < cols; c++) {
          const idx = rowStart + c;
          const ch = charBuf[idx];
          if (ch === " ") continue;
          const col = colorBuf[idx];
          if (col !== lastColor) {
            ctx.fillStyle = col;
            lastColor = col;
          }
          ctx.fillText(ch, offsetX + c * cellW, py);
        }
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const onPointerMove = (e: PointerEvent) => {
      const normX = e.clientX / Math.max(1, window.innerWidth) - 0.5;
      windCursorBias = normX * 2.4;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    if (reducedMotion) {
      renderFrame(0);
    } else {
      const loop = (now: number) => {
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;
        renderFrame(dt);
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [progressRef, reducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative h-full w-full overflow-hidden rounded-[26px] border border-[rgba(37,42,8,0.16)] bg-[#F4F0E8] shadow-[0_24px_60px_rgba(37,42,8,0.1)]"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
