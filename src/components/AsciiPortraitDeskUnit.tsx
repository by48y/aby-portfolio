"use client";

import { Eye, Pause, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// Exact approved Aby 3D ASCII Cartoon Portrait WebGL2 shader unit,
// framed as a clean interactive desk specimen for the Kyoto Studio Desk (#tentang).
const GLYPHS = [
  "@", "#", "%", "W", "M", "8", "&", "B", "x", "v", "=", "+", "*", "~", ":", "-", ".",
  "/", "\\", "|", "_",
];
const ATLAS_COLS = 7;
const ATLAS_ROWS = 3;
const GLYPH_PX = 64;

const GLAZE_VERT = `#version 300 es
layout(location = 0) in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const GLAZE_FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uDataTex;
uniform sampler2D uNormalTex;
uniform vec2 uMouse;
uniform vec2 uScale;
out vec4 fragColor;
void main() {
  vec2 uv = (vUv - 0.5) / uScale + 0.5;
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) discard;
  vec2 sampleUv = vec2(uv.x, 1.0 - uv.y);
  vec4 d = texture(uDataTex, sampleUv);
  float alpha = d.a;
  if (alpha < 0.06) discard;
  vec3 n = normalize(texture(uNormalTex, sampleUv).xyz * 2.0 - 1.0);
  vec3 lDir = normalize(vec3(-0.22 + uMouse.x * 0.45, 0.30 - uMouse.y * 0.32, 0.92));
  float shade = clamp(1.0 - max(0.0, dot(n, lDir)), 0.0, 1.0);
  vec3 shadowTint = vec3(0.20, 0.23, 0.07);
  float glazeAlpha = smoothstep(0.24, 0.92, alpha) * (0.04 + 0.08 * shade);
  fragColor = vec4(shadowTint, glazeAlpha);
}
`;

const ASCII_VERT = `#version 300 es
precision highp float;

layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec3 aCellPos;
layout(location = 2) in vec3 aNormal;
layout(location = 3) in vec4 aMeta;
layout(location = 4) in vec4 aSeed;
layout(location = 5) in vec4 aDyn;

uniform float uTime;
uniform float uYaw;
uniform float uPitch;
uniform vec2 uMouse;
uniform vec2 uScale;
uniform vec2 uCellSize;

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

  float camZ = 2.55;
  float persp = camZ / max(0.55, camZ - pos3d.z);
  vec2 ndcCenter = pos3d.xy * persp * uScale;

  vec3 n1 = vec3(aNormal.x * cy + aNormal.z * sy, aNormal.y, -aNormal.x * sy + aNormal.z * cy);
  vec3 N = normalize(vec3(n1.x, n1.y * cx - n1.z * sx, n1.y * sx + n1.z * cx));

  vec3 L = normalize(vec3(-0.22 + uMouse.x * 0.46, 0.28 - uMouse.y * 0.34, 0.92));
  vec3 V = vec3(0.0, 0.0, 1.0);
  vec3 H = normalize(L + V);

  float ndotl = max(0.0, dot(N, L));
  float spec = pow(max(0.0, dot(N, H)), 14.0);
  float rim = pow(1.0 - max(0.0, N.z), 2.3);

  float calmBreath = 0.98 + 0.02 * sin(uTime * 1.05 + aSeed.w * 6.2831);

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

  vec3 sparkCol = mix(vec3(0.32, 0.38, 0.13), vec3(0.702, 0.243, 0.392), clamp(energy * 1.1, 0.0, 1.0));
  color = mix(color, sparkCol, clamp(energy * 0.88, 0.0, 0.88));
  inkStrength = mix(inkStrength, 1.0, clamp(energy * 0.85, 0.0, 0.85));

  float glyphOut = baseGlyph;
  if (energy > 0.22) {
    glyphOut = mod(floor(baseGlyph + energy * 7.0 + aSeed.w * 5.0), 17.0);
  }

  float popScale = 1.0 + energy * 0.22;
  vec2 quadSize = uCellSize * persp * uScale * popScale;
  vec2 pos2d = ndcCenter + aCorner * quadSize;

  gl_Position = vec4(pos2d, 0.0, 1.0);
  vLocalUv = aCorner + 0.5;
  vGlyphIdx = glyphOut;
  vColor = clamp(color, 0.0, 1.0);
  vAlpha = cellAlpha * inkStrength;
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
  const ctx = canvas.getContext("2d")!;
  const computedMono = getComputedStyle(document.documentElement)
    .getPropertyValue("--font-mono")
    .trim();
  const monoStack = computedMono
    ? `${computedMono}, "JetBrains Mono", Consolas, monospace`
    : `"JetBrains Mono", Consolas, monospace`;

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

export function AsciiPortraitDeskUnit() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [webglReady, setWebglReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [viewMode, setViewMode] = useState<"ascii" | "clean">("ascii");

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

  useEffect(() => {
    if (!showWebgl) {
      setWebglReady(false);
      return;
    }

    const canvas = canvasRef.current;
    const container = containerRef.current;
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

    const io = new IntersectionObserver(
      (entries) => {
        inViewRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    let tabVisible = document.visibilityState === "visible";
    const onVisibility = () => {
      tabVisible = document.visibilityState === "visible";
    };
    document.addEventListener("visibilitychange", onVisibility);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    canvas.addEventListener("webglcontextlost", onContextLost);

    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;
    let pointerInStage = false;
    let cursorNdcX = 10;
    let cursorNdcY = 10;
    let prevCursorNdcX = 10;
    let prevCursorNdcY = 10;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetMouseX = Math.max(-1, Math.min(1, nx));
      targetMouseY = Math.max(-1, Math.min(1, ny));
      const inside = nx >= -1.08 && nx <= 1.08 && ny >= -1.08 && ny <= 1.08;
      if (inside) {
        if (!pointerInStage) {
          prevCursorNdcX = nx;
          prevCursorNdcY = ny;
        }
        cursorNdcX = nx;
        cursorNdcY = ny;
        pointerInStage = true;
      } else {
        pointerInStage = false;
      }
    };
    const onPointerLeave = () => {
      pointerInStage = false;
      targetMouseX = 0;
      targetMouseY = 0;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave);

    const glazeVao = gl.createVertexArray();
    const glazeVbo = gl.createBuffer();
    gl.bindVertexArray(glazeVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, glazeVbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const asciiVao = gl.createVertexArray();
    const quadVbo = gl.createBuffer();
    const staticInstVbo = gl.createBuffer();
    const dynInstVbo = gl.createBuffer();

    gl.bindVertexArray(asciiVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, quadVbo);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-0.5, -0.5, 0.5, -0.5, -0.5, 0.5, 0.5, 0.5]),
      gl.STATIC_DRAW
    );
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.vertexAttribDivisor(0, 0);

    const stride = 14 * 4;
    gl.bindBuffer(gl.ARRAY_BUFFER, staticInstVbo);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, stride, 0);
    gl.vertexAttribDivisor(1, 1);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 3, gl.FLOAT, false, stride, 3 * 4);
    gl.vertexAttribDivisor(2, 1);
    gl.enableVertexAttribArray(3);
    gl.vertexAttribPointer(3, 4, gl.FLOAT, false, stride, 6 * 4);
    gl.vertexAttribDivisor(3, 1);
    gl.enableVertexAttribArray(4);
    gl.vertexAttribPointer(4, 4, gl.FLOAT, false, stride, 10 * 4);
    gl.vertexAttribDivisor(4, 1);

    gl.bindBuffer(gl.ARRAY_BUFFER, dynInstVbo);
    gl.enableVertexAttribArray(5);
    gl.vertexAttribPointer(5, 4, gl.FLOAT, false, 4 * 4, 0);
    gl.vertexAttribDivisor(5, 1);
    gl.bindVertexArray(null);

    const makeTex = () => {
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      return tex;
    };

    const atlasTex = makeTex();
    const dataTex = makeTex();
    const normTex = makeTex();
    const uploadTexture = (tex: WebGLTexture | null, source: TexImageSource) => {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    };

    const gLoc = {
      dataTex: gl.getUniformLocation(glazeProg, "uDataTex"),
      normTex: gl.getUniformLocation(glazeProg, "uNormalTex"),
      mouse: gl.getUniformLocation(glazeProg, "uMouse"),
      scale: gl.getUniformLocation(glazeProg, "uScale"),
    };
    const aLoc = {
      atlas: gl.getUniformLocation(asciiProg, "uAtlas"),
      atlasGrid: gl.getUniformLocation(asciiProg, "uAtlasGrid"),
      time: gl.getUniformLocation(asciiProg, "uTime"),
      yaw: gl.getUniformLocation(asciiProg, "uYaw"),
      pitch: gl.getUniformLocation(asciiProg, "uPitch"),
      mouse: gl.getUniformLocation(asciiProg, "uMouse"),
      scale: gl.getUniformLocation(asciiProg, "uScale"),
      cellSize: gl.getUniformLocation(asciiProg, "uCellSize"),
    };

    let instanceCount = 0;
    let basePos: Float32Array = new Float32Array(0);
    let dynData: Float32Array = new Float32Array(0);
    let velData: Float32Array = new Float32Array(0);
    let cellSizeX = 0.02;
    let cellSizeY = 0.02;
    let scaleX = 1;
    let scaleY = 1;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      const viewAspect = w / h;
      const portraitAspect = 0.8;
      if (viewAspect > portraitAspect) {
        scaleY = 0.94;
        scaleX = (portraitAspect / viewAspect) * 0.94;
      } else {
        scaleX = 0.94;
        scaleY = (viewAspect / portraitAspect) * 0.94;
      }
    };
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const drawFrame = (timeSec: number, isStatic: boolean) => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

      const idleYaw = isStatic ? 0 : Math.sin(timeSec * 0.52) * 0.014;
      const idlePitch = isStatic ? 0 : Math.cos(timeSec * 0.4) * 0.01;
      const yaw = isStatic ? 0 : currentMouseX * 0.108 + idleYaw;
      const pitch = isStatic ? 0 : -currentMouseY * 0.088 + idlePitch;

      gl.useProgram(glazeProg);
      gl.bindVertexArray(glazeVao);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, dataTex);
      gl.uniform1i(gLoc.dataTex, 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, normTex);
      gl.uniform1i(gLoc.normTex, 1);
      gl.uniform2f(gLoc.mouse, currentMouseX, currentMouseY);
      gl.uniform2f(gLoc.scale, scaleX, scaleY);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      gl.useProgram(asciiProg);
      gl.bindVertexArray(asciiVao);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, atlasTex);
      gl.uniform1i(aLoc.atlas, 0);
      gl.uniform2f(aLoc.atlasGrid, ATLAS_COLS, ATLAS_ROWS);
      gl.uniform1f(aLoc.time, timeSec);
      gl.uniform1f(aLoc.yaw, yaw);
      gl.uniform1f(aLoc.pitch, pitch);
      gl.uniform2f(aLoc.mouse, currentMouseX, currentMouseY);
      gl.uniform2f(aLoc.scale, scaleX, scaleY);
      gl.uniform2f(aLoc.cellSize, cellSizeX, cellSizeY);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, instanceCount);
      gl.bindVertexArray(null);
    };

    const stepParticles = () => {
      if (instanceCount === 0) return;
      const radius = 0.25;
      const radiusSq = radius * radius;
      const cursorVx = cursorNdcX - prevCursorNdcX;
      const cursorVy = cursorNdcY - prevCursorNdcY;
      prevCursorNdcX = cursorNdcX;
      prevCursorNdcY = cursorNdcY;

      let dirty = false;
      for (let i = 0; i < instanceCount; i++) {
        const b3 = i * 3;
        const d4 = i * 4;
        const v3 = i * 3;
        let dx = dynData[d4];
        let dy = dynData[d4 + 1];
        let dz = dynData[d4 + 2];
        let en = dynData[d4 + 3];
        let vx = velData[v3];
        let vy = velData[v3 + 1];
        let vz = velData[v3 + 2];

        if (pointerInStage) {
          const sx = (basePos[b3] + dx) * scaleX;
          const sy = (basePos[b3 + 1] + dy) * scaleY;
          const rx = sx - cursorNdcX;
          const ry = sy - cursorNdcY;
          const distSq = rx * rx + ry * ry;
          if (distSq < radiusSq) {
            const dist = Math.sqrt(distSq) + 0.0001;
            const falloff = 1 - dist / radius;
            const f2 = falloff * falloff;
            const nx = rx / dist;
            const ny = ry / dist;
            const speedBoost = 1 + Math.min(2.4, Math.hypot(cursorVx, cursorVy) * 14);
            vx += (nx * 0.036 * f2 * speedBoost + cursorVx * 0.26 * f2) / Math.max(0.4, scaleX);
            vy += (ny * 0.036 * f2 * speedBoost + cursorVy * 0.26 * f2) / Math.max(0.4, scaleY);
            vz += 0.026 * f2 * speedBoost;
            en = Math.min(1, en + 0.34 * falloff * speedBoost);
            dirty = true;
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
          vx = (vx - dx * 0.095) * 0.8;
          vy = (vy - dy * 0.095) * 0.8;
          vz = (vz - dz * 0.095) * 0.8;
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
        const imgW = dataImg.width;
        const imgH = dataImg.height;
        const off = document.createElement("canvas");
        off.width = imgW;
        off.height = imgH;
        const offCtx = off.getContext("2d", { willReadFrequently: true });
        if (!offCtx) {
          setWebglFailed(true);
          return;
        }
        offCtx.drawImage(dataImg, 0, 0);
        const dataPixels = offCtx.getImageData(0, 0, imgW, imgH).data;
        offCtx.clearRect(0, 0, imgW, imgH);
        offCtx.drawImage(normImg, 0, 0);
        const normPixels = offCtx.getImageData(0, 0, imgW, imgH).data;

        uploadTexture(dataTex, dataImg);
        uploadTexture(normTex, normImg);
        uploadTexture(atlasTex, buildGlyphAtlasCanvas());

        const cols = window.innerWidth < 768 ? 56 : 82;
        const rows = window.innerWidth < 768 ? 66 : 94;
        cellSizeX = (2 / cols) * 1.14;
        cellSizeY = (2 / rows) * 1.1;

        const staticList: number[] = [];
        const baseList: number[] = [];
        for (let r = 0; r < rows; r++) {
          const sy = Math.min(imgH - 1, Math.floor(((r + 0.5) * imgH) / rows));
          const py = 1 - ((r + 0.5) / rows) * 2;
          for (let c = 0; c < cols; c++) {
            const sx = Math.min(imgW - 1, Math.floor(((c + 0.5) * imgW) / cols));
            const offIdx = (sy * imgW + sx) * 4;
            const alpha = dataPixels[offIdx + 3] / 255;
            if (alpha < 0.16) continue;

            const lum = dataPixels[offIdx] / 255;
            const depth = dataPixels[offIdx + 1] / 255;
            const edge = dataPixels[offIdx + 2] / 255;
            const nx = (normPixels[offIdx] / 255) * 2 - 1;
            const ny = -((normPixels[offIdx + 1] / 255) * 2 - 1);
            const nz = (normPixels[offIdx + 2] / 255) * 2 - 1;

            let glyphIdx: number;
            if (edge > 0.45 && lum < 0.78) {
              const ang = Math.atan2(-ny, nx);
              const sector = Math.floor((((ang + Math.PI) / (Math.PI * 2)) * 8 + 0.5) % 4);
              glyphIdx = [19, 17, 20, 18][(sector + 4) % 4];
            } else if (lum > 0.89) {
              glyphIdx = lum > 0.94 ? 16 : 14;
            } else {
              glyphIdx = Math.min(16, Math.max(0, Math.floor(lum * 16.99)));
            }

            const px = ((c + 0.5) / cols) * 2 - 1;
            const pz = depth * 0.44;
            const h1 = Math.sin(c * 12.9898 + r * 78.233) * 43758.5453;
            const h2 = Math.sin(c * 39.346 + r * 11.135) * 24634.6345;
            const h3 = Math.sin(c * 73.156 + r * 52.235) * 18374.2913;

            staticList.push(
              px,
              py,
              pz,
              nx,
              ny,
              nz,
              lum,
              edge,
              glyphIdx,
              alpha,
              (h1 - Math.floor(h1)) * 2 - 1,
              (h2 - Math.floor(h2)) * 2 - 1,
              (h3 - Math.floor(h3)) * 2 - 1,
              Math.abs(h1 - Math.floor(h1))
            );
            baseList.push(px, py, pz);
          }
        }

        instanceCount = baseList.length / 3;
        basePos = new Float32Array(baseList);
        dynData = new Float32Array(instanceCount * 4);
        velData = new Float32Array(instanceCount * 3);

        gl.bindBuffer(gl.ARRAY_BUFFER, staticInstVbo);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(staticList), gl.STATIC_DRAW);
        gl.bindBuffer(gl.ARRAY_BUFFER, dynInstVbo);
        gl.bufferData(gl.ARRAY_BUFFER, dynData, gl.DYNAMIC_DRAW);

        resize();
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
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      window.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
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
    <div className="rounded-[24px] border border-[var(--border-strong)] bg-[rgba(247,244,239,0.96)] p-4 shadow-[0_22px_48px_rgba(22,25,5,0.16)] lg:rotate-[1.2deg]">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5 text-[11px] font-semibold text-[var(--ink-muted)]">
        <span className="font-code tracking-wide text-[var(--bg-olive)]">3D ASCII · ABY</span>
        <span>{reducedMotion ? "Statis" : "Arahkan kursor"}</span>
      </div>

      <div
        ref={containerRef}
        className="relative mx-auto my-2 aspect-[4/5] w-full max-w-[340px] overflow-hidden rounded-2xl bg-[var(--bg-canvas)]"
      >
        {showWebgl && (
          <canvas
            ref={canvasRef}
            aria-label="Potret 3D ASCII wajah kartun Aby Amanullah yang bereaksi terhadap kursor"
            className="absolute inset-0 h-full w-full"
            role="img"
            style={{ opacity: webglReady ? 1 : 0, transition: "opacity 240ms ease-out" }}
          />
        )}

        {(!showWebgl || !webglReady) && (
          <Image
            alt={
              viewMode === "clean"
                ? "Potret kartun asli Aby Amanullah"
                : "Potret 3D ASCII statis wajah kartun Aby Amanullah"
            }
            className="object-contain"
            fill
            sizes="(max-width: 768px) 84vw, 340px"
            src={viewMode === "clean" ? "/hero/aby-portrait-clean.png" : "/hero/aby-ascii-static.png"}
          />
        )}
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2.5">
        <span className="font-code text-[11px] text-[var(--ink-muted)]">WebGL2 Shader</span>
        <div className="flex items-center gap-1.5">
          <button
            className="btn-ghost !min-h-[32px] !px-2.5 !text-[11px]"
            disabled={reducedMotion && viewMode === "clean"}
            type="button"
            onClick={() => setUserPaused((p) => !p)}
          >
            {userPaused ? (
              <Play aria-hidden="true" className="h-3 w-3" strokeWidth={1.75} />
            ) : (
              <Pause aria-hidden="true" className="h-3 w-3" strokeWidth={1.75} />
            )}
            <span>{userPaused ? "Lanjut" : "Jeda"}</span>
          </button>
          <button
            className="btn-ghost !min-h-[32px] !px-2.5 !text-[11px]"
            data-active={viewMode === "clean"}
            type="button"
            onClick={() => setViewMode((m) => (m === "ascii" ? "clean" : "ascii"))}
          >
            <Eye aria-hidden="true" className="h-3 w-3" strokeWidth={1.75} />
            <span>{viewMode === "clean" ? "ASCII" : "Potret"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
