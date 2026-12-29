"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { MONOLITH_BEATS, NAV_ROUTES } from "@/data/profile";
import { MarqueeRibbon } from "./MarqueeRibbon";
import { ScrollSculptureStage } from "./ScrollSculptureStage";
import { SculptureWorkbench } from "./SculptureWorkbench";
import { StudioBinderShowcase } from "./StudioBinderShowcase";
import { VerticalChapterRail } from "./VerticalChapterRail";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HOME_CHAPTERS = [
  { id: "hero-stage", label: "Hero ASCII" },
  { id: "monolit-3d", label: "Monolit 3D" },
  { id: "studio-binder", label: "Folder & ID" },
  { id: "ruang-pameran", label: "5 Halaman" },
] as const;

export function HomeMonolithExperience() {
  const scrollZoneRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);

  const [activeBeat, setActiveBeat] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);
  const [explodeManual, setExplodeManual] = useState<number | null>(null);
  const [wireframe, setWireframe] = useState(false);
  const [paused, setPaused] = useState(false);

  useGSAP(
    () => {
      const zone = scrollZoneRef.current;
      if (!zone) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.create({
          trigger: zone,
          start: "top top+=96",
          end: "bottom bottom-=80",
          scrub: true,
          onUpdate: (self) => {
            progressRef.current = self.progress;
            const pct = Math.round(self.progress * 100);
            setScrollPct((prev) => (prev !== pct ? pct : prev));
            const beatIdx = Math.min(
              MONOLITH_BEATS.length - 1,
              Math.floor(self.progress * MONOLITH_BEATS.length)
            );
            setActiveBeat((prev) => (prev !== beatIdx ? beatIdx : prev));
          },
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        progressRef.current = 0.45;
        setScrollPct(45);
      });

      return () => mm.revert();
    },
    { scope: scrollZoneRef }
  );

  const focusBeat = (idx: number, beatId: string, targetProgress: number) => {
    setActiveBeat(idx);
    progressRef.current = targetProgress;
    setScrollPct(Math.round(targetProgress * 100));
    const el = document.getElementById(`beat-${beatId}`);
    if (el) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    }
  };

  return (
    <>
      <VerticalChapterRail chapters={HOME_CHAPTERS} />
      <MarqueeRibbon />

      {/* ACT 2: Deep Olive 3D Kinetic Monolith Scroll Stage (Three.js r188 + GSAP ScrollTrigger) */}
      <section
        aria-labelledby="monolith-heading"
        className="bg-[var(--bg-olive-deep)] py-20 text-[var(--bg-paper)] sm:py-28"
        id="monolit-3d"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-col gap-4 border-b border-[var(--border-on-dark)] pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2
                className="font-display text-[clamp(2rem,4.5vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[var(--bg-paper)]"
                id="monolith-heading"
              >
                Empat Lapisan Karya yang Terurai Saat Kamu Scroll.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
              Satu progres gulir menggerakkan rotasi, ledakan 4 pelat arsitektural, dan cincin
              sakura secara 60fps. Seret objek 3D langsung atau atur parameternya di workbench.
            </p>
          </div>

          <div ref={scrollZoneRef} className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Scrolling Chapters */}
            <div className="min-w-0 space-y-10 lg:col-span-5 lg:space-y-14 lg:py-8">
              {MONOLITH_BEATS.map((beat, idx) => {
                const isActive = activeBeat === idx;
                return (
                  <article
                    key={beat.id}
                    className={`rounded-2xl border p-6 transition-colors duration-200 sm:p-7 ${
                      isActive
                        ? "border-[var(--accent-pink)] bg-[rgba(247,244,239,0.08)]"
                        : "border-[var(--border-on-dark)] bg-[rgba(247,244,239,0.03)]"
                    }`}
                    id={`beat-${beat.id}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[var(--accent-blush)]">
                        {beat.materialTag}
                      </span>
                      <span className="tag-chip-dark">{beat.layerName}</span>
                    </div>
                    <h3 className="font-display mt-3 text-2xl font-bold leading-tight text-[var(--bg-paper)]">
                      {beat.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
                      {beat.description}
                    </p>
                    <p className="mt-4 border-t border-[var(--border-on-dark)] pt-3.5 text-xs text-[var(--bg-canvas)]">
                      {beat.proof}
                    </p>
                    <button
                      className="btn-dark-ghost mt-4"
                      data-active={isActive}
                      type="button"
                      onClick={() => focusBeat(idx, beat.id, beat.targetProgress)}
                    >
                      <span>Fokus Lapisan {beat.index}</span>
                    </button>
                  </article>
                );
              })}
            </div>

            {/* Right Sticky 3D Viewport + Workbench */}
            <div className="min-w-0 lg:sticky lg:top-24 lg:col-span-7">
              <div className="overflow-hidden rounded-[26px] border border-[var(--border-on-dark)] bg-[rgba(247,244,239,0.04)]">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-on-dark)] px-5 py-3.5">
                  <span className="font-display text-sm font-semibold text-[var(--bg-paper)]">
                    {MONOLITH_BEATS[activeBeat]?.materialTag}
                  </span>
                  <div className="flex items-center gap-3 font-code text-xs text-[var(--accent-blush)]">
                    <span>{String(scrollPct).padStart(2, "0")}%</span>
                    <span aria-hidden="true" className="opacity-40">
                      |
                    </span>
                    <span>Seret untuk putar</span>
                  </div>
                </div>

                <div className="relative h-[380px] w-full sm:h-[470px] lg:h-[520px]">
                  <ScrollSculptureStage
                    ariaLabel="Monolit 3D Kinetik empat lapis yang berputar dan membelah saat halaman digulir"
                    explodeOverride={explodeManual}
                    mode="monolith"
                    paused={paused}
                    progressRef={progressRef}
                    wireframe={wireframe}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center"
                  >
                    <div className="h-1 flex-1 overflow-hidden rounded-full bg-[rgba(247,244,239,0.18)]">
                      <div
                        className="h-full bg-[var(--accent-pink)] transition-[width] duration-150"
                        style={{ width: `${Math.max(4, scrollPct)}%` }}
                      />
                    </div>
                  </div>
                </div>

                <SculptureWorkbench
                  explode={{
                    sliderId: "monolith-explode-slider",
                    label: "Jarak Ledakan Lapisan",
                    valuePct:
                      explodeManual === null ? scrollPct : Math.round(explodeManual * 100),
                    isManual: explodeManual !== null,
                    onChangePct: (pct) => setExplodeManual(pct / 100),
                    onResetAuto: () => setExplodeManual(null),
                  }}
                  paused={paused}
                  wireframe={wireframe}
                  onTogglePause={() => setPaused((p) => !p)}
                  onToggleWireframe={() => setWireframe((w) => !w)}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACT 3: Ref 3 Tactile Studio Binder + Flipping Lanyard ID Badge + FHD Polaroids */}
      <StudioBinderShowcase />

      {/* ACT 4: Clean Multi-Page Exhibition Directory (unslop-ui: full-row click, zero clutter) */}
      <section
        aria-labelledby="waypoints-heading"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-paper)] py-20 sm:py-24"
        id="ruang-pameran"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2
              className="font-display text-[clamp(1.9rem,4vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[var(--bg-olive)]"
              id="waypoints-heading"
            >
              Lanjutkan ke Ruang Lainnya.
            </h2>
            <Link className="link-editorial self-start sm:self-auto" href="/karya">
              <span>Lihat seluruh 5 karya</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="mt-10 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {NAV_ROUTES.filter((r) => r.href !== "/").map((route) => (
              <Link
                key={route.href}
                className="group grid items-center gap-4 py-6 transition-colors hover:bg-[var(--bg-canvas)] sm:px-4 md:grid-cols-12"
                href={route.href}
              >
                <span className="font-display text-2xl font-bold text-[var(--bg-olive)] transition-colors group-hover:text-[var(--accent-berry)] md:col-span-3 sm:text-3xl">
                  {route.label}
                </span>
                <span className="text-sm leading-relaxed text-[var(--ink-secondary)] md:col-span-6">
                  {route.summary}
                </span>
                <span className="flex items-center justify-between gap-2 md:col-span-3 md:justify-end">
                  <span className="tag-chip">{route.artifactTitle}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-[var(--bg-olive)] transition-colors group-hover:text-[var(--accent-berry)]"
                    strokeWidth={1.75}
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
