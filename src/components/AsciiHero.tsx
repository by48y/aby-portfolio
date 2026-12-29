"use client";

import { ArrowDown, ArrowRight, ArrowUpRight, Eye, Pause, Play, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { IDENTITY, PROJECTS } from "@/data/profile";
import { SakuraAsciiBackdrop } from "./SakuraAsciiBackdrop";

// Exact approved ASCII glyph ramp from Stage 1 (shape, silhouette, and mapping preserved verbatim):
// 0..16  : Dense dark (hair/brows/eyes) -> mid -> Open light (skin/shirt)
// 17..20 : Directional contour strokes (tepi wajah tegas)
// 21     : Eye sclera / highlight accent
const GLYPHS = [
  "@",
  "#",
  "%",
  "W",
  "M",
  "8",
  "&",
  "B",
  "x",
  "v",
  "=",
  "+",
  "*",
  "~",
  ":",
  "-",
  ".",
  "|",
  "/",
  "_",
  "\\",
  "o",
];

const RAMP_COUNT = 17;
const ATLAS_COLS = 8;
const ATLAS_ROWS = 3;
const GLYPH_PX = 64;

const GLAZE_VERT = `#version 300 es
precision highp float;
layout(location = 0) in vec2 aPos;
uniform float uYaw;
uniform float uPitch;
uniform float uScroll;
uniform vec2 uScale;
out vec2 vUv;

void main() {
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  float sc = 1.0 - uScroll * 0.16;
  vec2 bust = vec2(aPos.x * 0.80, aPos.y * 1.00) * sc;
  bust.x += sin(uYaw) * 0.14 * sc;
  bust.y += sin(uPitch) * 0.11 * sc + uScroll * 0.12;
  gl_Position = vec4(bust * uScale, 0.0, 1.0);
}
`;

// Soft sculptural paper relief shade tuned for Whitewash (#EBE7E2) + Olive Green (#313607)
const GLAZE_FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uDataTex;
uniform sampler2D uNormTex;
uniform vec2 uMouse;
uniform float uScroll;
out vec4 fragColor;

void main() {
  vec4 data = texture(uDataTex, vUv);
  float alpha = data.a;
  float edgeMask = smoothstep(0.32, 0.88, alpha);
  if (edgeMask < 0.005) discard;

  vec3 n = normalize(texture(uNormTex, vUv).rgb * 2.0 - 1.0);
  n.y = -n.y;
  vec3 lightDir = normalize(vec3(-0.22 + uMouse.x * 0.45, 0.28 - uMouse.y * 0.35, 0.92));
  float ndotl = max(0.0, dot(n, lightDir));
  float shade = (1.0 - ndotl) * edgeMask;

  vec3 shadowTint = vec3(0.192, 0.212, 0.027);
  float outAlpha = shade * 0.08 * (1.0 - smoothstep(0.20, 0.92, uScroll));
  fragColor = vec4(shadowTint, outAlpha);
}
`;

const ASCII_VERT = `#version 300 es
precision highp float;

layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec3 aCellPos;
layout(location = 2) in vec3 aNormal;
layout(location = 3) in vec4 aMeta;   // r=lum, g=edge, b=glyphIdx, a=alpha
layout(location = 4) in vec4 aSeed;   // xyz=scatter dir, w=rand01
layout(location = 5) in vec4 aDyn;    // xyz=cursor disp, w=energy

uniform float uYaw;
uniform float uPitch;
uniform float uScroll;
uniform vec2 uMouse;
uniform vec2 uScale;
uniform vec2 uCellSize;
uniform float uTime;

out vec2 vLocalUv;
out float vGlyphIdx;
out vec3 vColor;
out float vAlpha;

void main() {
  float lum = aMeta.x;
  float edge = aMeta.y;
  float baseGlyph = aMeta.z;
  float cellAlpha = aMeta.w;
  float energy = aDyn.w;

  // Exact approved 3D perspective head rotation (yaw +-6.2 deg, pitch +-5.0 deg)
  vec3 pivot = vec3(0.0, 0.04, 0.18);
  vec3 p = aCellPos - pivot;

  float cy = cos(uYaw);
  float sy = sin(uYaw);
  float cx = cos(uPitch);
  float sx = sin(uPitch);

  vec3 p1 = vec3(p.x * cy + p.z * sy, p.y, -p.x * sy + p.z * cy);
  vec3 p2 = vec3(p1.x, p1.y * cx - p1.z * sx, p1.y * sx + p1.z * cx);

  vec3 pos3d = p2 + pivot + aDyn.xyz;

  // Native scroll-driven shrink & gentle outer dissolve (zero scroll-jacking)
  float scrollFade = 1.0 - smoothstep(0.18, 0.98, uScroll);
  float sc = 1.0 - uScroll * 0.16;
  pos3d.xy *= sc;
  float edgeWeight = 0.35 + (1.0 - clamp(aCellPos.z * 2.1, 0.0, 1.0)) * 0.85;
  pos3d += aSeed.xyz * (uScroll * uScroll * 0.42 * edgeWeight);
  pos3d.y += uScroll * 0.14;

  float camZ = 2.55;
  float persp = camZ / max(0.55, camZ - pos3d.z);
  vec2 ndcCenter = pos3d.xy * persp * uScale;

  // Real-time 3D normal lighting on Warm Architectural Sand (#F6F3EC)
  vec3 n1 = vec3(aNormal.x * cy + aNormal.z * sy, aNormal.y, -aNormal.x * sy + aNormal.z * cy);
  vec3 N = normalize(vec3(n1.x, n1.y * cx - n1.z * sx, n1.y * sx + n1.z * cx));

  vec3 L = normalize(vec3(-0.22 + uMouse.x * 0.46, 0.28 - uMouse.y * 0.34, 0.92));
  vec3 V = vec3(0.0, 0.0, 1.0);
  vec3 H = normalize(L + V);

  float ndotl = max(0.0, dot(N, L));
  float spec = pow(max(0.0, dot(N, H)), 14.0);
  float rim = pow(1.0 - max(0.0, N.z), 2.3);

  float calmBreath = 0.98 + 0.02 * sin(uTime * 1.05 + aSeed.w * 6.2831);

  // Tokyo Ink & Botanical Olive Calibration on Whitewash (#EBE7E2):
  // Dense hair/brows/pupils -> Deep Moss Olive (#252A08)
  // Facial contours -> Crisp Architectural Olive-Charcoal (#383F10)
  // Cursor dispersion spark -> Restrained Sakura Seal Crimson (#B83D65)
  vec3 color;
  float inkStrength = 1.0;

  if (lum < 0.30) {
    float t = lum / 0.30;
    color = mix(vec3(0.115, 0.135, 0.022), vec3(0.205, 0.235, 0.055), t);
    color = mix(color, vec3(0.32, 0.37, 0.13), clamp(spec * 0.42 + rim * 0.22, 0.0, 0.36));
    inkStrength = 0.97;
  } else if (edge > 0.45 && lum < 0.76) {
    color = mix(vec3(0.175, 0.200, 0.038), vec3(0.32, 0.36, 0.12), clamp(ndotl * 0.55, 0.0, 0.55));
    inkStrength = 0.94;
  } else if (lum > 0.89) {
    color = vec3(0.58, 0.57, 0.52);
    inkStrength = 0.42;
  } else {
    float t = clamp((lum - 0.30) / 0.70, 0.0, 1.0);
    float lightLift = (0.14 * ndotl + 0.12 * spec + 0.06 * aCellPos.z);
    float shirtCalm = aCellPos.y < -0.46 ? 0.06 : 0.0;
    color = mix(vec3(0.24, 0.27, 0.10), vec3(0.52, 0.52, 0.43), clamp(t + lightLift + shirtCalm, 0.0, 1.0)) * calmBreath;
    inkStrength = mix(0.90, 0.66, t);
  }

  // Cursor dispersion spark: restrained Sakura Crimson (#B33E64) only on active disturbance
  vec3 sparkCol = mix(vec3(0.32, 0.38, 0.13), vec3(0.702, 0.243, 0.392), clamp(energy * 1.1, 0.0, 1.0));
  color = mix(color, sparkCol, clamp(energy * 0.88, 0.0, 0.88));
  inkStrength = mix(inkStrength, 1.0, clamp(energy * 0.85, 0.0, 0.85));

  float glyphOut = baseGlyph;
  if (energy > 0.22) {
    glyphOut = mod(floor(baseGlyph + energy * 7.0 + aSeed.w * 5.0), 17.0);
  }

  float popScale = (1.0 + energy * 0.22) * sc;
  vec2 quadSize = uCellSize * persp * uScale * popScale;
  vec2 pos2d = ndcCenter + aCorner * quadSize;

  gl_Position = vec4(pos2d, 0.0, 1.0);
  vLocalUv = aCorner + 0.5;
  vGlyphIdx = glyphOut;
  vColor = clamp(color, 0.0, 1.0);
  vAlpha = cellAlpha * inkStrength * scrollFade;
}
`;

const ASCII_FRAG = `#version 300 es
precision highp float;

in vec2 vLocalUv;
in float vGlyphIdx;
in vec3 vColor;
in float vAlpha;

uniform sampler2D uAtlas;
uniform vec2 uAtlasGrid;

out vec4 fragColor;

void main() {
  float idx = floor(vGlyphIdx + 0.5);
  float col = mod(idx, uAtlasGrid.x);
  float row = floor(idx / uAtlasGrid.x);

  vec2 uv = (vec2(col, row) + vec2(vLocalUv.x, 1.0 - vLocalUv.y)) / uAtlasGrid;
  float mask = texture(uAtlas, uv).a;

  float glyphAlpha = smoothstep(0.10, 0.46, mask) * vAlpha;
  if (glyphAlpha < 0.03) discard;

  fragColor = vec4(vColor, glyphAlpha);
}
`;

function compileShader(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(gl: WebGL2RenderingContext, vertSrc: string, fragSrc: string): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vertSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fragSrc);
  if (!vs || !fs) return null;
  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return null;
  }
  return prog;
}

function buildGlyphAtlasCanvas(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = ATLAS_COLS * GLYPH_PX;
  canvas.height = ATLAS_ROWS * GLYPH_PX;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const computedMono = getComputedStyle(document.documentElement)
    .getPropertyValue("--font-mono")
    .trim();
  const monoStack = computedMono
    ? `${computedMono}, "JetBrains Mono", "Cascadia Mono", Consolas, monospace`
    : `"JetBrains Mono", "Cascadia Mono", Consolas, monospace`;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 1.6;
  ctx.lineJoin = "round";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `700 ${Math.round(GLYPH_PX * 0.8)}px ${monoStack}`;

  GLYPHS.forEach((glyph, i) => {
    const col = i % ATLAS_COLS;
    const row = Math.floor(i / ATLAS_COLS);
    const cx = col * GLYPH_PX + GLYPH_PX * 0.5;
    const cy = row * GLYPH_PX + GLYPH_PX * 0.53;
    ctx.strokeText(glyph, cx, cy);
    ctx.fillText(glyph, cx, cy);
  });

  return canvas;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function getTierConfig(width: number): { cols: number; rows: number; maxDpr: number } {
  if (width < 768) return { cols: 58, rows: 68, maxDpr: 1.5 };
  if (width < 1024) return { cols: 78, rows: 90, maxDpr: 1.75 };
  return { cols: 92, rows: 106, maxDpr: 2 };
}

export function AsciiHero() {
  const router = useRouter();
  const heroSectionRef = useRef<HTMLElement>(null);
  const stageContainerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [webglReady, setWebglReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [viewMode, setViewMode] = useState<"ascii" | "clean">("ascii");
  const [sceneryMode, setSceneryMode] = useState<"hybrid" | "pure-ascii">("hybrid");
  const [heroProjectIdx, setHeroProjectIdx] = useState(0);

  const heroFeaturedProjects = PROJECTS.slice(0, 3);
  const activePreview = heroFeaturedProjects[heroProjectIdx] ?? heroFeaturedProjects[0];

  const pausedRef = useRef(false);
  const reducedMotionRef = useRef(false);
  const inViewRef = useRef(true);

  const showWebgl = viewMode === "ascii" && !webglFailed;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      reducedMotionRef.current = mq.matches;
      setReducedMotion(mq.matches);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    pausedRef.current = userPaused;
  }, [userPaused]);

  // Keyboard shortcut: press K to open /karya directly
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (event.key.toLowerCase() === "k") {
        router.push("/karya");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [router]);

  useEffect(() => {
    if (!showWebgl) {
      setWebglReady(false);
      return;
    }

    const canvas = canvasRef.current;
    const container = stageContainerRef.current;
    if (!canvas || !container) return;

    const gl = canvas.getContext("webgl2", {
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
      premultipliedAlpha: false,
    });
    if (!gl) {
      setWebglFailed(true);
      return;
    }

    let disposed = false;
    let rafId = 0;

    const glazeProg = createProgram(gl, GLAZE_VERT, GLAZE_FRAG);
    const asciiProg = createProgram(gl, ASCII_VERT, ASCII_FRAG);
    if (!glazeProg || !asciiProg) {
      setWebglFailed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        inViewRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    if (heroSectionRef.current) observer.observe(heroSectionRef.current);

    let tabVisible = document.visibilityState === "visible";
    const handleVisibility = () => {
      tabVisible = document.visibilityState === "visible";
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      setWebglFailed(true);
    };
    canvas.addEventListener("webglcontextlost", handleContextLost);

    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;
    let pointerActive = false;
    let pointerBustX = 99;
    let pointerBustY = 99;
    let prevPointerBustX = 99;
    let prevPointerBustY = 99;
    let scrollProgress = 0;

    let scaleX = 1;
    let scaleY = 1;
    let activeTier = getTierConfig(window.innerWidth);
    let instanceCount = 0;

    let cellOriginX = new Float32Array(0);
    let cellOriginY = new Float32Array(0);
    let cellSeedX = new Float32Array(0);
    let cellSeedY = new Float32Array(0);
    let dynData = new Float32Array(0);
    let velData = new Float32Array(0);

    const quadVerts = new Float32Array([
      -0.5, -0.5, 0.5, -0.5, -0.5, 0.5,
      -0.5, 0.5, 0.5, -0.5, 0.5, 0.5,
    ]);
    const fullQuadVerts = new Float32Array([
      -1, -1, 1, -1, -1, 1,
      -1, 1, 1, -1, 1, 1,
    ]);

    const glazeVao = gl.createVertexArray();
    const glazeVbo = gl.createBuffer();
    gl.bindVertexArray(glazeVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, glazeVbo);
    gl.bufferData(gl.ARRAY_BUFFER, fullQuadVerts, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const asciiVao = gl.createVertexArray();
    const quadVbo = gl.createBuffer();
    const staticInstVbo = gl.createBuffer();
    const dynInstVbo = gl.createBuffer();

    gl.bindVertexArray(asciiVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, quadVbo);
    gl.bufferData(gl.ARRAY_BUFFER, quadVerts, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const atlasTex = gl.createTexture();
    const dataTex = gl.createTexture();
    const normTex = gl.createTexture();

    const uploadTexture = (tex: WebGLTexture | null, source: TexImageSource) => {
      if (!tex) return;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    };

    const gUniforms = {
      uYaw: gl.getUniformLocation(glazeProg, "uYaw"),
      uPitch: gl.getUniformLocation(glazeProg, "uPitch"),
      uScroll: gl.getUniformLocation(glazeProg, "uScroll"),
      uScale: gl.getUniformLocation(glazeProg, "uScale"),
      uMouse: gl.getUniformLocation(glazeProg, "uMouse"),
      uDataTex: gl.getUniformLocation(glazeProg, "uDataTex"),
      uNormTex: gl.getUniformLocation(glazeProg, "uNormTex"),
    };

    const aUniforms = {
      uYaw: gl.getUniformLocation(asciiProg, "uYaw"),
      uPitch: gl.getUniformLocation(asciiProg, "uPitch"),
      uScroll: gl.getUniformLocation(asciiProg, "uScroll"),
      uMouse: gl.getUniformLocation(asciiProg, "uMouse"),
      uScale: gl.getUniformLocation(asciiProg, "uScale"),
      uCellSize: gl.getUniformLocation(asciiProg, "uCellSize"),
      uTime: gl.getUniformLocation(asciiProg, "uTime"),
      uAtlas: gl.getUniformLocation(asciiProg, "uAtlas"),
      uAtlasGrid: gl.getUniformLocation(asciiProg, "uAtlasGrid"),
    };

    let dataPixels: Uint8ClampedArray | null = null;
    let normPixels: Uint8ClampedArray | null = null;
    let imgW = 0;
    let imgH = 0;
    let cellW = 0.018;
    let cellH = 0.019;

    const rebuildInstanceBuffers = (cols: number, rows: number) => {
      if (!dataPixels || !normPixels || imgW === 0 || imgH === 0) return;

      const bustW = 1.6;
      const bustH = 2.0;
      cellW = (bustW / cols) * 1.18;
      cellH = (bustH / rows) * 1.18;

      type CellItem = {
        x: number;
        y: number;
        z: number;
        nx: number;
        ny: number;
        nz: number;
        lum: number;
        edge: number;
        glyph: number;
        alpha: number;
        sx: number;
        sy: number;
        sz: number;
        rand: number;
      };

      const items: CellItem[] = [];
      for (let r = 0; r < rows; r++) {
        const v = (r + 0.5) / rows;
        const py = Math.min(imgH - 1, Math.floor(v * imgH));
        for (let c = 0; c < cols; c++) {
          const u = (c + 0.5) / cols;
          const px = Math.min(imgW - 1, Math.floor(u * imgW));
          const off = (py * imgW + px) * 4;
          const a = dataPixels[off + 3] / 255;
          if (a < 0.16) continue;

          const lum = dataPixels[off] / 255;
          const depth = dataPixels[off + 1] / 255;
          const edge = dataPixels[off + 2] / 255;

          const nx = (normPixels[off] / 255) * 2 - 1;
          const ny = -((normPixels[off + 1] / 255) * 2 - 1);
          const nz = (normPixels[off + 2] / 255) * 2 - 1;

          let glyph = 0;
          if (edge > 0.45 && lum < 0.76) {
            const ang = Math.atan2(-ny, nx);
            const sector = Math.floor(((ang + Math.PI) / (Math.PI * 2)) * 8 + 0.5) % 4;
            glyph = 17 + ((sector + 4) % 4);
          } else if (lum > 0.9) {
            glyph = lum > 0.95 ? 16 : 14;
          } else {
            glyph = Math.min(RAMP_COUNT - 1, Math.floor(lum * RAMP_COUNT));
          }

          const x = (u - 0.5) * bustW;
          const y = (0.5 - v) * bustH;
          const z = depth * 0.44;

          const h1 = Math.sin(c * 12.9898 + r * 78.233) * 43758.5453;
          const rand = h1 - Math.floor(h1);
          const ang = rand * Math.PI * 2;
          const len = Math.hypot(x, y) + 0.001;
          const sx = (x / len) * 0.72 + Math.cos(ang) * 0.45;
          const sy = (y / len) * 0.72 + Math.sin(ang) * 0.45;
          const sz = (rand - 0.35) * 0.7;

          items.push({ x, y, z, nx, ny, nz, lum, edge, glyph, alpha: a, sx, sy, sz, rand });
        }
      }

      items.sort((a, b) => a.z - b.z);

      instanceCount = items.length;
      const strideFloats = 14;
      const staticBuf = new Float32Array(instanceCount * strideFloats);
      cellOriginX = new Float32Array(instanceCount);
      cellOriginY = new Float32Array(instanceCount);
      cellSeedX = new Float32Array(instanceCount);
      cellSeedY = new Float32Array(instanceCount);
      dynData = new Float32Array(instanceCount * 4);
      velData = new Float32Array(instanceCount * 3);

      for (let i = 0; i < instanceCount; i++) {
        const it = items[i];
        const b = i * strideFloats;
        staticBuf[b + 0] = it.x;
        staticBuf[b + 1] = it.y;
        staticBuf[b + 2] = it.z;
        staticBuf[b + 3] = it.nx;
        staticBuf[b + 4] = it.ny;
        staticBuf[b + 5] = it.nz;
        staticBuf[b + 6] = it.lum;
        staticBuf[b + 7] = it.edge;
        staticBuf[b + 8] = it.glyph;
        staticBuf[b + 9] = it.alpha;
        staticBuf[b + 10] = it.sx;
        staticBuf[b + 11] = it.sy;
        staticBuf[b + 12] = it.sz;
        staticBuf[b + 13] = it.rand;

        cellOriginX[i] = it.x;
        cellOriginY[i] = it.y;
        cellSeedX[i] = it.sx;
        cellSeedY[i] = it.sy;
      }

      gl.bindVertexArray(asciiVao);
      gl.bindBuffer(gl.ARRAY_BUFFER, staticInstVbo);
      gl.bufferData(gl.ARRAY_BUFFER, staticBuf, gl.STATIC_DRAW);

      const byteStride = strideFloats * 4;
      gl.enableVertexAttribArray(1);
      gl.vertexAttribPointer(1, 3, gl.FLOAT, false, byteStride, 0);
      gl.vertexAttribDivisor(1, 1);

      gl.enableVertexAttribArray(2);
      gl.vertexAttribPointer(2, 3, gl.FLOAT, false, byteStride, 3 * 4);
      gl.vertexAttribDivisor(2, 1);

      gl.enableVertexAttribArray(3);
      gl.vertexAttribPointer(3, 4, gl.FLOAT, false, byteStride, 6 * 4);
      gl.vertexAttribDivisor(3, 1);

      gl.enableVertexAttribArray(4);
      gl.vertexAttribPointer(4, 4, gl.FLOAT, false, byteStride, 10 * 4);
      gl.vertexAttribDivisor(4, 1);

      gl.bindBuffer(gl.ARRAY_BUFFER, dynInstVbo);
      gl.bufferData(gl.ARRAY_BUFFER, dynData, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(5);
      gl.vertexAttribPointer(5, 4, gl.FLOAT, false, 0, 0);
      gl.vertexAttribDivisor(5, 1);
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const nextTier = getTierConfig(window.innerWidth);
      const dpr = Math.min(window.devicePixelRatio || 1, nextTier.maxDpr);

      const pxW = Math.max(1, Math.round(rect.width * dpr));
      const pxH = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== pxW || canvas.height !== pxH) {
        canvas.width = pxW;
        canvas.height = pxH;
      }
      gl.viewport(0, 0, pxW, pxH);

      const aspect = rect.width / Math.max(1, rect.height);
      const bustSpanX = 1.56;
      const bustSpanY = 1.94;
      if (aspect > bustSpanX / bustSpanY) {
        scaleY = 2.0 / bustSpanY;
        scaleX = scaleY / aspect;
      } else {
        scaleX = 2.0 / bustSpanX;
        scaleY = scaleX * aspect;
      }

      if (nextTier.cols !== activeTier.cols && dataPixels) {
        activeTier = nextTier;
        rebuildInstanceBuffers(activeTier.cols, activeTier.rows);
      } else {
        activeTier = nextTier;
      }
    };

    const updateScroll = () => {
      const section = heroSectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const total = Math.max(1, rect.height * 0.92);
      scrollProgress = Math.min(1, Math.max(0, -rect.top / total));
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = ((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
      targetMouseX = Math.max(-1, Math.min(1, nx));
      targetMouseY = Math.max(-1, Math.min(1, ny));

      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      pointerActive = inside;
      if (inside) {
        const bx = nx / Math.max(0.001, scaleX);
        const by = -ny / Math.max(0.001, scaleY);
        if (prevPointerBustX > 50) {
          prevPointerBustX = bx;
          prevPointerBustY = by;
        }
        pointerBustX = bx;
        pointerBustY = by;
      }
    };

    const handlePointerLeave = () => {
      pointerActive = false;
      targetMouseX = 0;
      targetMouseY = 0;
      prevPointerBustX = 99;
      prevPointerBustY = 99;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    container.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", resize, { passive: true });

    const drawFrame = (timeSec: number, staticMode: boolean) => {
      gl.clearColor(0.9216, 0.9059, 0.8863, 0.0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

      const maxYawRad = (6.2 * Math.PI) / 180;
      const maxPitchRad = (5.0 * Math.PI) / 180;
      const yaw = staticMode ? 0 : currentMouseX * maxYawRad;
      const pitch = staticMode ? 0 : -currentMouseY * maxPitchRad;
      const scProg = staticMode ? 0 : scrollProgress;
      const mx = staticMode ? 0 : currentMouseX;
      const my = staticMode ? 0 : currentMouseY;

      gl.useProgram(glazeProg);
      gl.bindVertexArray(glazeVao);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, dataTex);
      gl.uniform1i(gUniforms.uDataTex, 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, normTex);
      gl.uniform1i(gUniforms.uNormTex, 1);
      gl.uniform1f(gUniforms.uYaw, yaw);
      gl.uniform1f(gUniforms.uPitch, pitch);
      gl.uniform1f(gUniforms.uScroll, scProg);
      gl.uniform2f(gUniforms.uScale, scaleX, scaleY);
      gl.uniform2f(gUniforms.uMouse, mx, my);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      gl.useProgram(asciiProg);
      gl.bindVertexArray(asciiVao);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, atlasTex);
      gl.uniform1i(aUniforms.uAtlas, 0);
      gl.uniform2f(aUniforms.uAtlasGrid, ATLAS_COLS, ATLAS_ROWS);
      gl.uniform1f(aUniforms.uYaw, yaw);
      gl.uniform1f(aUniforms.uPitch, pitch);
      gl.uniform1f(aUniforms.uScroll, scProg);
      gl.uniform2f(aUniforms.uMouse, mx, my);
      gl.uniform2f(aUniforms.uScale, scaleX, scaleY);
      gl.uniform2f(aUniforms.uCellSize, cellW, cellH);
      gl.uniform1f(aUniforms.uTime, staticMode ? 0 : timeSec);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, instanceCount);
    };

    const stepParticles = () => {
      const radius = 0.28;
      const rSq = radius * radius;
      const pvx = pointerActive ? Math.max(-0.18, Math.min(0.18, pointerBustX - prevPointerBustX)) : 0;
      const pvy = pointerActive ? Math.max(-0.18, Math.min(0.18, pointerBustY - prevPointerBustY)) : 0;
      const speedBoost = 1.0 + Math.min(2.6, Math.hypot(pvx, pvy) * 18.0);
      prevPointerBustX = pointerBustX;
      prevPointerBustY = pointerBustY;

      const stiffness = 0.092;
      const damping = 0.79;
      let dirty = false;

      for (let i = 0; i < instanceCount; i++) {
        const d4 = i * 4;
        const v3 = i * 3;
        let dx = dynData[d4];
        let dy = dynData[d4 + 1];
        let dz = dynData[d4 + 2];
        let en = dynData[d4 + 3];
        let vx = velData[v3];
        let vy = velData[v3 + 1];
        let vz = velData[v3 + 2];

        if (pointerActive) {
          const rx = cellOriginX[i] + dx - pointerBustX;
          const ry = cellOriginY[i] + dy - pointerBustY;
          const distSq = rx * rx + ry * ry;
          if (distSq < rSq) {
            const dist = Math.sqrt(distSq) + 0.0001;
            const falloff = 1.0 - dist / radius;
            const push = falloff * falloff * 0.022 * speedBoost;
            vx +=
              (rx / dist) * push +
              (-ry / dist) * push * 0.32 +
              pvx * falloff * 0.14 +
              cellSeedX[i] * push * 0.35;
            vy +=
              (ry / dist) * push +
              (rx / dist) * push * 0.32 +
              pvy * falloff * 0.14 +
              cellSeedY[i] * push * 0.35;
            vz += falloff * 0.026 * speedBoost;
            en = Math.min(1.0, en + falloff * 0.36 * speedBoost);
          }
        }

        if (
          Math.abs(dx) > 0.0002 ||
          Math.abs(dy) > 0.0002 ||
          Math.abs(dz) > 0.0002 ||
          Math.abs(vx) > 0.0002 ||
          Math.abs(vy) > 0.0002 ||
          Math.abs(vz) > 0.0002 ||
          en > 0.002
        ) {
          vx = (vx - dx * stiffness) * damping;
          vy = (vy - dy * stiffness) * damping;
          vz = (vz - dz * stiffness) * damping;
          dx += vx;
          dy += vy;
          dz += vz;
          en *= 0.905;
          if (en < 0.001) en = 0;

          dynData[d4] = dx;
          dynData[d4 + 1] = dy;
          dynData[d4 + 2] = dz;
          dynData[d4 + 3] = en;
          velData[v3] = vx;
          velData[v3 + 1] = vy;
          velData[v3 + 2] = vz;
          dirty = true;
        }
      }

      if (dirty) {
        gl.bindBuffer(gl.ARRAY_BUFFER, dynInstVbo);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, dynData);
      }
    };

    const startTime = performance.now();
    let staticDrawn = false;

    const loop = (now: number) => {
      if (disposed) return;
      rafId = window.requestAnimationFrame(loop);
      if (!inViewRef.current || !tabVisible || instanceCount === 0) return;

      const isStatic = reducedMotionRef.current || pausedRef.current;
      if (isStatic) {
        if (!staticDrawn) {
          drawFrame(0, true);
          staticDrawn = true;
        }
        return;
      }

      staticDrawn = false;
      currentMouseX += (targetMouseX - currentMouseX) * 0.095;
      currentMouseY += (targetMouseY - currentMouseY) * 0.095;
      stepParticles();
      drawFrame((now - startTime) * 0.001, false);
    };

    Promise.all([
      loadImage("/hero/aby-portrait-data.png"),
      loadImage("/hero/aby-portrait-normals.png"),
      document.fonts ? document.fonts.ready : Promise.resolve(),
    ])
      .then(([dataImg, normImg]) => {
        if (disposed) return;
        imgW = dataImg.width;
        imgH = dataImg.height;

        const offCanvas = document.createElement("canvas");
        offCanvas.width = imgW;
        offCanvas.height = imgH;
        const offCtx = offCanvas.getContext("2d", { willReadFrequently: true });
        if (!offCtx) {
          setWebglFailed(true);
          return;
        }
        offCtx.drawImage(dataImg, 0, 0);
        dataPixels = offCtx.getImageData(0, 0, imgW, imgH).data;
        offCtx.clearRect(0, 0, imgW, imgH);
        offCtx.drawImage(normImg, 0, 0);
        normPixels = offCtx.getImageData(0, 0, imgW, imgH).data;

        uploadTexture(dataTex, dataImg);
        uploadTexture(normTex, normImg);
        uploadTexture(atlasTex, buildGlyphAtlasCanvas());

        resize();
        updateScroll();
        rebuildInstanceBuffers(activeTier.cols, activeTier.rows);
        drawFrame(0, reducedMotionRef.current || pausedRef.current);
        setWebglReady(true);
        rafId = window.requestAnimationFrame(loop);
      })
      .catch(() => {
        if (!disposed) setWebglFailed(true);
      });

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      window.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", resize);
      gl.deleteBuffer(glazeVbo);
      gl.deleteBuffer(quadVbo);
      gl.deleteBuffer(staticInstVbo);
      gl.deleteBuffer(dynInstVbo);
      gl.deleteVertexArray(glazeVao);
      gl.deleteVertexArray(asciiVao);
      gl.deleteTexture(atlasTex);
      gl.deleteTexture(dataTex);
      gl.deleteTexture(normTex);
      gl.deleteProgram(glazeProg);
      gl.deleteProgram(asciiProg);
    };
  }, [showWebgl]);

  return (
    <section
      ref={heroSectionRef}
      aria-labelledby="hero-name"
      className="relative overflow-x-clip bg-[var(--bg-canvas)] pb-14 pt-24 sm:pb-20 sm:pt-28"
      id="hero-stage"
    >
      {/* Live Tokyo Sakura Riverside ASCII + Nano Banana Scenic Backdrop */}
      <SakuraAsciiBackdrop mode={sceneryMode} paused={userPaused} />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8">
        {/* Top Architectural Poster Datum Bar + Monumental Full-Width Display Headline */}
        <div className="relative border-b border-[var(--border-strong)] pb-6 sm:pb-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 -top-4 bottom-0 -z-10"
            style={{
              background:
                "linear-gradient(180deg, rgba(235, 231, 226, 0.72) 0%, rgba(235, 231, 226, 0.86) 65%, rgba(235, 231, 226, 0.45) 100%)",
            }}
          />
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[var(--ink-secondary)]">
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[var(--accent-pink)]"
              />
              <span>
                {IDENTITY.institution} · {IDENTITY.major} ({IDENTITY.studyPeriod})
              </span>
            </span>
            <span className="font-code text-[11px] tracking-wider text-[var(--ink-muted)]">
              PEKANBARU, RIAU · 0°30&apos;N 101°26&apos;E
            </span>
          </div>

          <h1
            className="font-display mt-3 text-[clamp(2.55rem,8.4vw,7.4rem)] font-bold leading-[0.89] tracking-[-0.045em] text-[var(--bg-olive)]"
            id="hero-name"
          >
            ABY AMANULLAH
          </h1>
        </div>

        {/* 3-Column Studio Command Deck: Manifesto | Approved 3D ASCII Portrait | Live Interactive Work Deck */}
        <div className="mt-7 grid items-stretch gap-6 lg:grid-cols-12">
          {/* Column 1: Engineering Positioning, Capabilities & Primary Actions */}
          <div className="order-2 flex min-w-0 flex-col justify-between rounded-[24px] border border-[var(--border-strong)] bg-[rgba(247,244,239,0.88)] p-6 backdrop-blur-md lg:order-1 lg:col-span-4">
            <div>
              <p className="font-display text-xl font-bold leading-snug text-[var(--bg-olive)] sm:text-2xl">
                {IDENTITY.role}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]">
                {IDENTITY.tagline}
              </p>

              {/* Compact 4-Discipline Studio Spec Matrix */}
              <div className="mt-5 grid grid-cols-2 gap-2 border-t border-[var(--border-subtle)] pt-4">
                {[
                  { label: "Web Systems", sub: "Next.js · Laravel" },
                  { label: "Data & Matriks", sub: "SQL · Star Schema" },
                  { label: "UI Architecture", sub: "Sistem & Akses" },
                  { label: "3D & Motion", sub: "WebGL2 · Three.js" },
                ].map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2.5"
                  >
                    <p className="text-xs font-bold text-[var(--bg-olive)]">{spec.label}</p>
                    <p className="font-code mt-0.5 text-[11px] text-[var(--ink-muted)]">
                      {spec.sub}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex flex-wrap items-center gap-4">
                <a className="btn-primary" href="#karya-utama">
                  <span>Lihat Karya Nyata</span>
                  <ArrowDown aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                </a>
                <Link className="link-editorial text-sm" href="/kontak">
                  <span>Diskusi &amp; Magang</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--ink-muted)]">
                <span>Aktif · UKM CTS, CSIRT, ISO &amp; PKM</span>
                <span className="hidden sm:inline">
                  Tekan{" "}
                  <kbd className="font-code rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-1.5 py-0.5 font-semibold text-[var(--ink-primary)]">
                    K
                  </kbd>{" "}
                  → Karya
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: Exact Approved 3D ASCII Cartoon Portrait inside Architectural Specimen Viewport */}
          <div className="order-1 flex min-w-0 flex-col justify-between rounded-[24px] border border-[var(--border-strong)] bg-[rgba(247,244,239,0.64)] p-4 backdrop-blur-[3px] lg:order-2 lg:col-span-4">
            <div className="flex items-center justify-between px-1 text-[11px] font-semibold text-[var(--ink-secondary)]">
              <span className="font-code tracking-wide">3D ASCII PORTRAIT · WEBGL2</span>
              <span className="inline-flex items-center gap-1.5 text-[var(--ink-muted)]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[var(--bg-olive-mid)]"
                />
                {reducedMotion ? "Statis" : "Parallax Aktif"}
              </span>
            </div>

            <div
              ref={stageContainerRef}
              className="relative mx-auto my-2 aspect-[4/5] w-full max-w-[285px] overflow-hidden sm:max-w-[360px] lg:max-w-[380px]"
            >
              {showWebgl && (
                <canvas
                  ref={canvasRef}
                  aria-label="Potret 3D ASCII wajah kartun Aby Amanullah yang bereaksi terhadap gerak kursor"
                  className="absolute inset-0 h-full w-full"
                  role="img"
                  style={{
                    opacity: webglReady ? 1 : 0,
                    transition: "opacity 240ms ease-out",
                  }}
                />
              )}

              {(!showWebgl || !webglReady) && (
                <Image
                  alt={
                    viewMode === "clean"
                      ? "Ilustrasi potret kartun asli Aby Amanullah"
                      : "Potret 3D ASCII statis wajah kartun Aby Amanullah"
                  }
                  className="object-contain"
                  fill
                  priority
                  sizes="(max-width: 768px) 84vw, 380px"
                  src={
                    viewMode === "clean"
                      ? "/hero/aby-portrait-clean.png"
                      : "/hero/aby-ascii-static.png"
                  }
                />
              )}
            </div>

            {/* Compact 1-row specimen control rail */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 border-t border-[var(--border-subtle)] pt-3">
              <button
                className="btn-ghost !px-3 !text-xs"
                disabled={reducedMotion && viewMode === "clean"}
                type="button"
                onClick={() => setUserPaused((p) => !p)}
              >
                {userPaused ? (
                  <Play aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
                ) : (
                  <Pause aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
                )}
                <span>{userPaused ? "Lanjut" : "Jeda"}</span>
              </button>
              <button
                className="btn-ghost !px-3 !text-xs"
                data-active={sceneryMode === "pure-ascii"}
                type="button"
                onClick={() =>
                  setSceneryMode((s) => (s === "hybrid" ? "pure-ascii" : "hybrid"))
                }
              >
                <Sparkles aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>{sceneryMode === "pure-ascii" ? "Latar Sakura" : "ASCII Murni"}</span>
              </button>
              <button
                className="btn-ghost !px-3 !text-xs"
                data-active={viewMode === "clean"}
                type="button"
                onClick={() => setViewMode((m) => (m === "ascii" ? "clean" : "ascii"))}
              >
                <Eye aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>{viewMode === "clean" ? "ASCII" : "Potret"}</span>
              </button>
            </div>
          </div>

          {/* Column 3: Live Interactive Featured Work Monitor directly inside the Hero */}
          <div className="surface-olive order-3 flex min-w-0 flex-col justify-between p-5 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-[var(--border-on-dark)] pb-3">
                <span className="font-code text-[11px] font-semibold tracking-wide text-[var(--ink-on-dark-muted)]">
                  PRATINJAU KARYA LANGSUNG
                </span>
                <span className="font-code text-[11px] text-[var(--bg-paper)]">
                  {heroProjectIdx + 1} / {heroFeaturedProjects.length}
                </span>
              </div>

              {/* Project Switcher Tabs */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {heroFeaturedProjects.map((proj, idx) => (
                  <button
                    key={proj.id}
                    aria-pressed={heroProjectIdx === idx}
                    className="btn-dark-ghost !min-h-[34px] !px-3 !text-xs"
                    data-active={heroProjectIdx === idx}
                    type="button"
                    onClick={() => setHeroProjectIdx(idx)}
                  >
                    {proj.shortTitle}
                  </button>
                ))}
              </div>

              {/* Crisp 16:9 Live Preview Window */}
              <div className="mt-4 overflow-hidden rounded-xl border border-[var(--border-on-dark)] bg-[#101304]">
                {activePreview.visualType === "image" && activePreview.imageSrc ? (
                  <div className="relative aspect-[16/9] w-full">
                    <Image
                      alt={activePreview.imageAlt ?? activePreview.title}
                      className="object-cover"
                      fill
                      priority
                      quality={95}
                      sizes="(max-width: 1024px) 90vw, 420px"
                      src={activePreview.imageSrc}
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[16/9] w-full flex-col justify-center gap-2.5 bg-[rgba(247,244,239,0.04)] p-4">
                    <p className="font-code text-[10px] tracking-wider text-[var(--ink-on-dark-muted)]">
                      STAR SCHEMA · 4-LAYER ETL PIPELINE
                    </p>
                    <div className="grid grid-cols-4 gap-1.5">
                      {["Sumber", "Staging", "Star Schema", "Dashboard"].map((node, i) => (
                        <div
                          key={node}
                          className="rounded-lg border border-[var(--border-on-dark)] px-2 py-2.5 text-center"
                          style={{
                            backgroundColor:
                              i === 2 ? "rgba(76, 87, 32, 0.55)" : "rgba(247, 244, 239, 0.06)",
                          }}
                        >
                          <p className="font-code text-[10px] font-semibold text-[var(--bg-paper)]">
                            {node}
                          </p>
                        </div>
                      ))}
                    </div>
                    <p className="text-[11px] leading-snug text-[var(--ink-on-dark-muted)]">
                      Pemodelan fakta &amp; dimensi transparan tanpa angka KPI fiktif.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-4">
                <h2 className="font-display text-xl font-bold text-[var(--bg-paper)]">
                  {activePreview.title}
                </h2>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--ink-on-dark-muted)]">
                  {activePreview.summary}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {activePreview.stack.slice(0, 4).map((tech) => (
                    <span key={tech} className="tag-chip-dark font-code !text-[11px]">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[var(--border-on-dark)] pt-3.5">
              <Link
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--bg-paper)] transition-colors hover:text-[var(--bg-stone)]"
                href={`/karya#${activePreview.id}`}
              >
                <span>Buka studi kasus lengkap</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
              <Link
                className="font-code text-[11px] text-[var(--ink-on-dark-muted)] hover:text-[var(--bg-paper)]"
                href="/karya"
              >
                Semua 5 karya →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
