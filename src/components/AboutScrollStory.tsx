"use client";

import { useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { RevealOnScroll } from "@/components/MotionPrimitives";
import { IDENTITY, STORY_CHAPTERS, type StoryChapter } from "@/data/profile";

interface AboutScrollStoryProps {
  hasRainScenery?: boolean;
  hasBridgeScenery?: boolean;
}

function RainSceneryArtwork() {
  return (
    <svg
      aria-hidden="true"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 640 480"
    >
      <defs>
        <linearGradient id="rainSky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#EBE7E2" />
          <stop offset="65%" stopColor="#DFD9CE" />
          <stop offset="100%" stopColor="#D3CCC0" />
        </linearGradient>
        <linearGradient id="rainGlass" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#252A08" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#252A08" stopOpacity="0.14" />
        </linearGradient>
      </defs>

      <rect fill="url(#rainSky)" height="480" width="640" />

      {/* Distant misty foliage & Pekanbaru roofs */}
      <path
        d="M0 320 Q95 270 190 305 T390 292 T640 315 L640 480 L0 480 Z"
        fill="#4C5720"
        fillOpacity="0.22"
      />
      <path
        d="M0 356 L118 332 L180 352 L286 322 L370 348 L495 326 L640 354 L640 480 L0 480 Z"
        fill="#252A08"
        fillOpacity="0.82"
      />

      {/* Restrained Sakura lantern glow & wet street reflection */}
      <circle cx="468" cy="304" fill="#B33E64" fillOpacity="0.22" r="28" />
      <circle cx="468" cy="304" fill="#B33E64" r="7" />
      <ellipse cx="468" cy="414" fill="#B33E64" fillOpacity="0.24" rx="46" ry="7" />
      <ellipse cx="192" cy="426" fill="#F7F4EF" fillOpacity="0.25" rx="68" ry="6" />

      {/* Calm diagonal rain streaks */}
      <g stroke="#252A08" strokeLinecap="round" strokeOpacity="0.24" strokeWidth="1.2">
        <line x1="88" x2="66" y1="36" y2="112" />
        <line x1="154" x2="132" y1="74" y2="162" />
        <line x1="224" x2="202" y1="22" y2="104" />
        <line x1="304" x2="280" y1="58" y2="148" />
        <line x1="382" x2="360" y1="26" y2="116" />
        <line x1="452" x2="430" y1="68" y2="152" />
        <line x1="538" x2="516" y1="30" y2="118" />
        <line x1="120" x2="96" y1="192" y2="286" />
        <line x1="262" x2="238" y1="184" y2="274" />
        <line x1="408" x2="386" y1="178" y2="262" />
        <line x1="566" x2="544" y1="168" y2="258" />
      </g>

      {/* Architectural wooden shoji / studio window frame */}
      <rect fill="url(#rainGlass)" height="416" rx="10" width="560" x="40" y="32" />
      <rect
        fill="none"
        height="416"
        rx="10"
        stroke="#252A08"
        strokeWidth="8"
        width="560"
        x="40"
        y="32"
      />
      <line stroke="#252A08" strokeWidth="4" x1="226" x2="226" y1="32" y2="448" />
      <line stroke="#252A08" strokeWidth="4" x1="414" x2="414" y1="32" y2="448" />
      <line stroke="#252A08" strokeWidth="4" x1="40" x2="600" y1="194" y2="194" />
      <line stroke="#252A08" strokeWidth="6" x1="28" x2="612" y1="448" y2="448" />
    </svg>
  );
}

function BridgeSceneryArtwork() {
  return (
    <svg
      aria-hidden="true"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 640 480"
    >
      <defs>
        <linearGradient id="kyotoPaper" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#F7F4EF" />
          <stop offset="56%" stopColor="#EBE7E2" />
          <stop offset="100%" stopColor="#DFD9CE" />
        </linearGradient>
      </defs>

      <rect fill="url(#kyotoPaper)" height="480" width="640" />

      {/* Quiet architectural sun / seal disc */}
      <circle cx="486" cy="116" fill="#B33E64" fillOpacity="0.16" r="54" />
      <circle cx="486" cy="116" fill="#B33E64" fillOpacity="0.88" r="14" />

      {/* Layered distant hills */}
      <path
        d="M0 245 Q160 198 320 228 T640 210 L640 315 L0 315 Z"
        fill="#4C5720"
        fillOpacity="0.2"
      />
      <path
        d="M0 278 Q190 245 360 270 T640 258 L640 330 L0 330 Z"
        fill="#252A08"
        fillOpacity="0.22"
      />

      {/* Still olive-stone pond with soft ripples */}
      <rect fill="#DFD9CE" height="160" width="640" x="0" y="320" />
      <g stroke="#252A08" strokeLinecap="round" strokeOpacity="0.22" strokeWidth="1.5">
        <line x1="92" x2="210" y1="364" y2="364" />
        <line x1="360" x2="540" y1="382" y2="382" />
        <line x1="150" x2="310" y1="416" y2="416" />
        <line x1="415" x2="560" y1="434" y2="434" />
      </g>

      {/* Calm wooden footbridge */}
      <path
        d="M42 326 Q320 246 598 326"
        fill="none"
        stroke="#252A08"
        strokeLinecap="round"
        strokeWidth="12"
      />
      <path
        d="M52 290 Q320 212 588 290"
        fill="none"
        stroke="#252A08"
        strokeLinecap="round"
        strokeWidth="4"
      />
      <g stroke="#252A08" strokeWidth="5">
        <line x1="120" x2="120" y1="274" y2="356" />
        <line x1="216" x2="216" y1="244" y2="346" />
        <line x1="320" x2="320" y1="234" y2="342" />
        <line x1="424" x2="424" y1="244" y2="346" />
        <line x1="520" x2="520" y1="274" y2="356" />
      </g>

      {/* Drifting restrained sakura petals */}
      <g fill="#B33E64">
        <ellipse cx="144" cy="148" rx="6" ry="3.2" transform="rotate(-24 144 148)" />
        <ellipse cx="268" cy="112" rx="5" ry="2.8" transform="rotate(18 268 112)" />
        <ellipse cx="386" cy="176" rx="6.5" ry="3.2" transform="rotate(-14 386 176)" />
        <ellipse cx="524" cy="212" rx="5" ry="2.8" transform="rotate(30 524 212)" />
        <ellipse cx="212" cy="396" rx="5.5" ry="2.6" transform="rotate(8 212 396)" />
      </g>
    </svg>
  );
}

function ChapterVisual({
  chapter,
  hasRainScenery,
  hasBridgeScenery,
}: {
  chapter: StoryChapter;
  hasRainScenery: boolean;
  hasBridgeScenery: boolean;
}) {
  if (chapter.visualVariant === "campus") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl bg-[var(--bg-canvas)] p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="font-code text-[11px] font-semibold uppercase tracking-wider text-[var(--bg-olive-mid)]">
            Studio Pass · PCR 2025–2029
          </span>
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-pink)]" />
        </div>

        <div className="relative mx-auto my-2 aspect-[4/5] w-full max-w-[190px] overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-paper)]">
          <Image
            alt={chapter.imageAlt ?? "Potret kartun Aby Amanullah"}
            className="object-contain p-2"
            fill
            loading="eager"
            sizes="190px"
            src="/hero/aby-portrait-clean.png"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-1.5">
          <span className="tag-chip font-code !text-[11px]">UKM CTS · Mobile</span>
          <span className="tag-chip font-code !text-[11px]">UKM CSIRT · Publikasi</span>
        </div>
      </div>
    );
  }

  if (chapter.visualVariant === "rain" && hasRainScenery) {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[var(--bg-stone)]">
        <Image
          alt={chapter.imageAlt ?? "Ilustrasi suasana hujan tenang di Pekanbaru"}
          className="object-cover"
          fill
          loading="eager"
          sizes="(min-width: 1024px) 460px, 100vw"
          src="/scenery/story-pekanbaru-rain.png"
        />
      </div>
    );
  }

  if (chapter.visualVariant === "bridge" && hasBridgeScenery) {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[var(--bg-stone)]">
        <Image
          alt={chapter.imageAlt ?? "Ilustrasi jembatan tenang bernuansa studio Kyoto"}
          className="object-cover"
          fill
          loading="eager"
          sizes="(min-width: 1024px) 460px, 100vw"
          src="/scenery/story-kyoto-bridge.png"
        />
      </div>
    );
  }

  if (chapter.visualVariant === "bridge") {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-stone)]">
        <BridgeSceneryArtwork />
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-stone)]">
      <RainSceneryArtwork />
    </div>
  );
}

export function AboutScrollStory({
  hasRainScenery = false,
  hasBridgeScenery = false,
}: AboutScrollStoryProps) {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);

  const setChapterRef = useCallback((idx: number) => {
    return (el: HTMLElement | null) => {
      chapterRefs.current[idx] = el;
    };
  }, []);

  useEffect(() => {
    const nodes = chapterRefs.current.filter((n): n is HTMLElement => n !== null);
    if (nodes.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        let bestIdx = -1;
        let bestRatio = 0;
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= bestRatio) {
            const rawIdx = entry.target.getAttribute("data-chapter-index");
            if (rawIdx !== null) {
              bestRatio = entry.intersectionRatio;
              bestIdx = Number(rawIdx);
            }
          }
        }
        if (bestIdx >= 0) {
          setActiveIndex(bestIdx);
        }
      },
      {
        rootMargin: "-22% 0px -38% 0px",
        threshold: [0.15, 0.35, 0.6],
      },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const activeChapter = STORY_CHAPTERS[activeIndex] ?? STORY_CHAPTERS[0];
  const progressPercent = ((activeIndex + 1) / STORY_CHAPTERS.length) * 100;

  const handleSelectChapter = (idx: number) => {
    setActiveIndex(idx);
    const target = chapterRefs.current[idx];
    if (target) {
      target.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "center",
      });
    }
  };

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 5).toFixed(2)),
      ry: Number((nx * 6).toFixed(2)),
    });
  };

  const handleStageMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section aria-labelledby="tentang-story-heading" className="overflow-x-clip">
      {/* Header block (sibling above sticky grid — never wraps sticky ancestor in transform) */}
      <div className="mb-10 max-w-[74ch]">
        <RevealOnScroll y={10}>
          <p className="font-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-berry)]">
            Story Scroll · Perjalanan 01–04
          </p>
          <h1
            className="font-display mt-2 text-[clamp(2.3rem,5.8vw,4.3rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[var(--bg-olive)]"
            id="tentang-story-heading"
          >
            Tentang {IDENTITY.name}.
          </h1>
          <div className="mt-4 space-y-2.5 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            {IDENTITY.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="tag-chip">{IDENTITY.city}, Riau</span>
            <span className="tag-chip">PCR · {IDENTITY.studyPeriod}</span>
            <span className="tag-chip">UKM CTS · CSIRT · ISO &amp; PKM</span>
          </div>
        </RevealOnScroll>
      </div>

      {/* CRITICAL STICKY INVARIANT: NO transform or overflow-hidden on this grid or its ancestors */}
      <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left column: 4 progressive story chapters */}
        <div className="min-w-0 space-y-6 lg:col-span-6">
          {STORY_CHAPTERS.map((chapter, idx) => {
            const isActive = idx === activeIndex;
            return (
              <article
                key={chapter.id}
                ref={setChapterRef(idx)}
                className={`rounded-3xl border p-6 transition-colors duration-300 sm:p-7 ${
                  isActive
                    ? "border-[var(--bg-olive)] bg-[var(--bg-paper)] opacity-100 shadow-[0_14px_34px_rgba(37,42,8,0.08)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-paper)]/90 opacity-75 hover:opacity-100"
                }`}
                data-chapter-id={chapter.id}
                data-chapter-index={idx}
              >
                <RevealOnScroll y={10}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`font-code inline-flex h-7 items-center rounded-full px-3 text-xs font-semibold ${
                          isActive
                            ? "bg-[var(--bg-olive)] text-[var(--bg-paper)]"
                            : "bg-[var(--bg-stone)] text-[var(--bg-olive)]"
                        }`}
                      >
                        Bab {chapter.step}
                      </span>
                      <span className="font-code text-xs font-semibold text-[var(--bg-olive-mid)]">
                        {chapter.period}
                      </span>
                    </div>
                    <button
                      aria-label={`Fokuskan Bab ${chapter.step}: ${chapter.title}`}
                      className="font-code hidden text-xs font-semibold text-[var(--accent-berry)] underline-offset-4 hover:underline lg:inline-flex"
                      onClick={() => handleSelectChapter(idx)}
                      type="button"
                    >
                      {isActive ? "Sedang Aktif" : "Lihat Visual"}
                    </button>
                  </div>

                  <h2 className="font-display mt-3.5 text-2xl font-bold leading-snug text-[var(--bg-olive)]">
                    {chapter.title}
                  </h2>

                  {/* Mobile inline chapter artwork (< lg) */}
                  <div className="mt-4 aspect-[4/3] w-full overflow-hidden rounded-2xl lg:hidden">
                    <ChapterVisual
                      chapter={chapter}
                      hasBridgeScenery={hasBridgeScenery}
                      hasRainScenery={hasRainScenery}
                    />
                  </div>

                  <div className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]">
                    {chapter.paragraphs.map((text) => (
                      <p key={text}>{text}</p>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {chapter.highlights.map((chip) => (
                      <span key={chip} className="tag-chip font-code !text-[11px]">
                        {chip}
                      </span>
                    ))}
                  </div>
                </RevealOnScroll>
              </article>
            );
          })}
        </div>

        {/* Right column: Desktop sticky stage (lg:sticky lg:top-28) */}
        <aside
          aria-label="Tahapan visual cerita Aby Amanullah"
          className="hidden lg:sticky lg:top-28 lg:col-span-6 lg:block"
        >
          <div
            className="surface-paper overflow-hidden border-[var(--border-strong)] p-5 transition-transform duration-200 ease-out"
            onMouseLeave={handleStageMouseLeave}
            onMouseMove={handleStageMouseMove}
            style={
              prefersReduced
                ? undefined
                : {
                    transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  }
            }
          >
            {/* Top bar + scroll progress */}
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-code text-xs font-semibold text-[var(--bg-olive-mid)]">
                  BAB {activeChapter.step} / 0{STORY_CHAPTERS.length}
                </p>
                <p className="font-display mt-0.5 text-lg font-bold text-[var(--bg-olive)]">
                  {activeChapter.title}
                </p>
              </div>
              <span className="inline-flex h-8 items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 font-code text-xs font-semibold text-[var(--accent-berry)]">
                {activeChapter.period}
              </span>
            </div>

            <div
              aria-hidden="true"
              className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-stone)]"
            >
              <div
                className="h-full rounded-full bg-[var(--bg-olive)] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Main visual canvas */}
            <div className="mt-4 aspect-[4/3] w-full">
              <ChapterVisual
                chapter={activeChapter}
                hasBridgeScenery={hasBridgeScenery}
                hasRainScenery={hasRainScenery}
              />
            </div>

            {/* Chapter quick jump tabs */}
            <div className="mt-4 grid grid-cols-4 gap-2">
              {STORY_CHAPTERS.map((chap, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={chap.id}
                    aria-pressed={active}
                    className={`rounded-xl border px-2.5 py-2 text-left transition-colors ${
                      active
                        ? "border-[var(--bg-olive)] bg-[var(--bg-olive)] text-[var(--bg-paper)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--bg-olive)]"
                    }`}
                    onClick={() => handleSelectChapter(idx)}
                    type="button"
                  >
                    <span className="font-code block text-[11px] font-semibold opacity-80">
                      {chap.step}
                    </span>
                    <span className="mt-0.5 block truncate text-xs font-semibold">
                      {chap.visualVariant === "rain" && idx === 0
                        ? "SMKN 2"
                        : chap.visualVariant === "rain"
                          ? "PKL"
                          : chap.visualVariant === "campus"
                            ? "PCR"
                            : "Karya"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
