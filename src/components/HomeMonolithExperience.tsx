"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { MONOLITH_BEATS, NAV_ROUTES, PROJECTS } from "@/data/profile";
import { ScrollSculptureStage } from "./ScrollSculptureStage";
import { SculptureWorkbench } from "./SculptureWorkbench";

gsap.registerPlugin(ScrollTrigger, useGSAP);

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
      {/* ACT 2: Espresso Slate Sticky 3D Kinetic Monolith Scroll Journey */}
      <section
        aria-labelledby="monolith-heading"
        className="bg-[var(--color-espresso)] py-16 text-[var(--color-linen)] sm:py-24"
        id="monolit-3d"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-col gap-4 border-b border-[var(--border-on-dark)] pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 font-code text-xs uppercase tracking-[0.16em] text-[var(--color-sand)]">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--color-coral)]" />
                <span>Koreografi 3D Scroll · Three.js + GSAP ScrollTrigger</span>
              </p>
              <h2
                className="font-display mt-3 text-[clamp(2rem,4.5vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[var(--color-linen)]"
                id="monolith-heading"
              >
                Empat Lapisan Karya yang Terurai Saat Kamu Scroll.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
              Satu nilai progres scroll menggerakkan rotasi, pemisahan 4 pelat arsitektural, dan
              cincin optik secara real-time. Seret objek 3D langsung atau atur parameternya di
              workbench.
            </p>
          </div>

          <div ref={scrollZoneRef} className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Scrolling Chapters with generous vertical scroll runway */}
            <div className="min-w-0 space-y-10 lg:col-span-5 lg:space-y-16 lg:py-10">
              {MONOLITH_BEATS.map((beat, idx) => {
                const isActive = activeBeat === idx;
                return (
                  <article
                    key={beat.id}
                    className={`rounded-2xl border p-6 transition-colors duration-300 sm:p-7 ${
                      isActive
                        ? "border-[var(--color-coral)] bg-[rgba(246,243,236,0.09)]"
                        : "border-[var(--border-on-dark)] bg-[rgba(246,243,236,0.03)]"
                    }`}
                    id={`beat-${beat.id}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-code text-xs font-bold text-[var(--color-sand)]">
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-[var(--color-coral)]"
                        />
                        <span>
                          {beat.index} · {beat.materialTag}
                        </span>
                      </span>
                      <span className="tag-chip-dark font-code">{beat.layerName}</span>
                    </div>
                    <h3 className="font-display mt-3.5 text-2xl font-bold leading-tight text-[var(--color-linen)]">
                      {beat.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
                      {beat.description}
                    </p>
                    <p className="mt-4 border-t border-[var(--border-on-dark)] pt-3.5 text-xs text-[var(--color-sand)]">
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

            {/* Right Sticky 3D Viewport + Bencho-Inspired Interactive Workbench */}
            <div className="min-w-0 lg:sticky lg:top-24 lg:col-span-7">
              <div className="overflow-hidden rounded-[26px] border border-[var(--border-on-dark)] bg-[rgba(246,243,236,0.04)]">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-on-dark)] px-5 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-[var(--color-coral)]"
                    />
                    <span className="font-code text-xs text-[var(--color-linen)]">
                      MONOLITH_04 · {MONOLITH_BEATS[activeBeat]?.materialTag}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 font-code text-xs text-[var(--color-sand)]">
                    <span>SCROLL {String(scrollPct).padStart(2, "0")}%</span>
                    <span aria-hidden="true" className="opacity-40">
                      |
                    </span>
                    <span>DRAG UNTUK PUTAR</span>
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
                    className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center gap-2"
                  >
                    <div className="h-1 flex-1 overflow-hidden rounded-full bg-[rgba(246,243,236,0.18)]">
                      <div
                        className="h-full bg-[var(--color-coral)] transition-[width] duration-150"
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

      {/* ACT 3: HorizonX-Inspired 3D Perspective Curated Works Preview */}
      <section
        aria-labelledby="home-works-heading"
        className="bg-[var(--color-linen)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-2 font-code text-xs uppercase tracking-[0.14em] text-[var(--color-teal)]">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--color-coral)]" />
                <span>Cuplikan Kurasi · 3 Karya Terverifikasi</span>
              </p>
              <h2
                className="font-display mt-2.5 text-[clamp(2rem,4.4vw,3.4rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[var(--color-espresso)]"
                id="home-works-heading"
              >
                Karya Pilihan dari Masalah Nyata.
              </h2>
            </div>
            <Link className="btn-primary self-start sm:self-auto" href="/karya">
              <span>Buka Studi Kasus Lengkap</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="perspective-stage mt-10 grid gap-6 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <Link
                key={project.id}
                className="archive-tilt-card surface-sand group flex min-w-0 flex-col justify-between overflow-hidden p-5 sm:p-6"
                href={`/karya#${project.id}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 font-code text-xs font-bold text-[var(--color-espresso)]">
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-[var(--color-coral)]"
                      />
                      <span>
                        {project.index} · {project.year}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-[var(--color-espresso)] transition-colors duration-200 group-hover:text-[var(--color-teal)]"
                      strokeWidth={1.75}
                    />
                  </div>

                  <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--color-espresso)]">
                    {project.visualType === "image" && project.imageSrc ? (
                      <Image
                        alt={project.imageAlt ?? project.title}
                        className="object-cover"
                        fill
                        sizes="(max-width: 1024px) 92vw, 380px"
                        src={project.imageSrc}
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col justify-between p-4 text-[var(--color-linen)]">
                        <span className="font-code text-xs text-[var(--color-sand)]">
                          STAR SCHEMA · ETL 4 LAPIS
                        </span>
                        <div className="grid grid-cols-4 gap-1.5">
                          {["01", "02", "03", "04"].map((step, i) => (
                            <div
                              key={step}
                              className="rounded-lg border p-2 text-center font-code text-xs font-semibold"
                              style={{
                                borderColor:
                                  i === 2 ? "var(--color-coral)" : "var(--border-on-dark)",
                                backgroundColor:
                                  i === 2
                                    ? "var(--color-sand)"
                                    : i === 1
                                      ? "var(--color-teal)"
                                      : "rgba(246,243,236,0.08)",
                                color:
                                  i === 2 ? "var(--color-espresso)" : "var(--color-linen)",
                              }}
                            >
                              {step}
                            </div>
                          ))}
                        </div>
                        <span className="font-code text-xs text-[var(--ink-on-dark-muted)]">
                          Diagram interaktif di /karya
                        </span>
                      </div>
                    )}
                  </div>

                  <h3 className="font-display mt-5 text-2xl font-extrabold text-[var(--color-espresso)]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-4">
                  {project.categories.map((cat) => (
                    <span key={cat} className="tag-chip">
                      {cat}
                    </span>
                  ))}
                  {project.highlightBadge && (
                    <span className="tag-chip !border-[var(--color-teal)] !text-[var(--color-teal)]">
                      {project.highlightBadge}
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ACT 4: Multi-Page Exhibition Waypoints */}
      <section
        aria-labelledby="waypoints-heading"
        className="border-t border-[var(--border-subtle)] bg-[var(--color-sand)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <p className="inline-flex items-center gap-2 font-code text-xs uppercase tracking-[0.14em] text-[var(--color-teal)]">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--color-coral)]" />
            <span>Arsitektur 5 Halaman · Setiap Ruang Punya Objek 3D Sendiri</span>
          </p>
          <h2
            className="font-display mt-2.5 text-[clamp(1.9rem,4vw,3.1rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[var(--color-espresso)]"
            id="waypoints-heading"
          >
            Lanjutkan Eksplorasi ke Ruang Lainnya.
          </h2>

          <div className="mt-10 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {NAV_ROUTES.filter((r) => r.href !== "/").map((route) => (
              <Link
                key={route.href}
                className="group grid items-center gap-4 py-6 transition-colors hover:bg-[rgba(246,243,236,0.62)] sm:px-4 md:grid-cols-12"
                href={route.href}
              >
                <span className="inline-flex items-center gap-2 font-code text-sm font-bold text-[var(--color-espresso)] md:col-span-1">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--color-coral)]" />
                  <span>{route.index}</span>
                </span>
                <span className="font-display text-2xl font-extrabold text-[var(--color-espresso)] transition-colors group-hover:text-[var(--color-teal)] md:col-span-3 sm:text-3xl">
                  {route.label}
                </span>
                <span className="text-sm leading-relaxed text-[var(--ink-secondary)] md:col-span-5">
                  {route.summary}
                </span>
                <span className="flex items-center justify-between gap-2 md:col-span-3 md:justify-end">
                  <span className="tag-chip font-code">{route.artifactTitle}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-[var(--color-espresso)] transition-colors group-hover:text-[var(--color-teal)]"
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
