"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, Info } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { HELD_WORK_NOTE, PROJECTS } from "@/data/profile";
import { MarqueeRibbon } from "./MarqueeRibbon";
import { ScrollSculptureStage } from "./ScrollSculptureStage";
import { SculptureWorkbench } from "./SculptureWorkbench";
import { StudioBinderShowcase } from "./StudioBinderShowcase";
import { VerticalChapterRail } from "./VerticalChapterRail";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HOME_CHAPTERS = [
  { id: "hero-stage", label: "Hero" },
  { id: "karya-utama", label: "Karya Nyata" },
  { id: "artefak-proyek", label: "3D Proyek" },
  { id: "studio-binder", label: "Folder Studio" },
] as const;

export function HomeShowcaseExperience() {
  const artifactZoneRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);

  const [activeIdx, setActiveIdx] = useState(0);
  const [wireframe, setWireframe] = useState(false);
  const [paused, setPaused] = useState(false);

  const featuredVisuals = PROJECTS.filter((p) => p.visualType === "image");
  const activeProject = PROJECTS[activeIdx] ?? PROJECTS[0];

  useGSAP(
    () => {
      const zone = artifactZoneRef.current;
      if (!zone) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.create({
          trigger: zone,
          start: "top center+=120",
          end: "bottom center",
          scrub: true,
          onUpdate: (self) => {
            progressRef.current = self.progress;
            const idx = Math.max(
              0,
              Math.min(PROJECTS.length - 1, Math.round(self.progress * (PROJECTS.length - 1)))
            );
            setActiveIdx((prev) => (prev !== idx ? idx : prev));
          },
        });
      });

      return () => mm.revert();
    },
    { scope: artifactZoneRef }
  );

  const selectProject = (idx: number) => {
    setActiveIdx(idx);
    progressRef.current = idx / Math.max(1, PROJECTS.length - 1);
  };

  return (
    <>
      <VerticalChapterRail chapters={HOME_CHAPTERS} />
      <MarqueeRibbon />

      {/* SECTION 1: REAL FEATURED WORKS — 2-UP FULL HD ARCHITECTURAL GALLERY */}
      <section
        aria-labelledby="karya-utama-heading"
        className="bg-[var(--bg-canvas)] py-16 sm:py-24"
        id="karya-utama"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2
                className="font-display text-[clamp(2rem,4.6vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[var(--bg-olive)]"
                id="karya-utama-heading"
              >
                Karya Pilihan yang Dibangun Nyata.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                Bukan konsep abstrak atau template kosong — setiap proyek di bawah memiliki kode
                sumber, arsitektur nyata, dan tujuan teknis yang teruji.
              </p>
            </div>
            <Link className="link-editorial shrink-0" href="/karya">
              <span>Buka semua 5 studi kasus</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>

          {/* Asymmetric 2-Up Full HD Showcase (BiteSavr 7 cols + Proyeksi 5 cols) */}
          <div className="mt-10 grid gap-7 lg:grid-cols-12">
            {featuredVisuals.map((project, idx) => (
              <article
                key={project.id}
                className={`project-showcase-card flex min-w-0 flex-col justify-between p-5 sm:p-7 ${
                  idx === 0 ? "lg:col-span-7" : "lg:col-span-5"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-code text-xs font-semibold text-[var(--ink-muted)]">
                      {project.year} · {project.categories[0]}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 3).map((tech) => (
                        <span key={tech} className="tag-chip font-code !text-[11px]">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Grounded Matte-Stone & Dark-Olive Browser Frame (Full HD 16:9) */}
                  <Link
                    className="group mt-4 block overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-stone)] p-2"
                    href={`/karya#${project.id}`}
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[var(--bg-olive-deep)]">
                      {project.imageSrc && (
                        <Image
                          alt={project.imageAlt ?? project.title}
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                          fill
                          quality={95}
                          sizes={
                            idx === 0
                              ? "(max-width: 1024px) 92vw, 720px"
                              : "(max-width: 1024px) 92vw, 520px"
                          }
                          src={project.imageSrc}
                        />
                      )}
                    </div>
                  </Link>

                  <h3 className="font-display mt-5 text-2xl font-bold tracking-tight text-[var(--bg-olive)] sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                  <Link className="link-editorial text-sm" href={`/karya#${project.id}`}>
                    <span>Baca studi kasus</span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                  </Link>
                  {project.links[0] && (
                    <a
                      className="btn-ghost !text-xs"
                      href={project.links[0].href}
                      rel="noreferrer"
                      target="_blank"
                    >
                      <span>{project.links[0].label}</span>
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: INTERACTIVE 5-PROJECT ENGINEERING INDEX + LIVE 3D ARTIFACT STAGE */}
      <section
        ref={artifactZoneRef}
        aria-labelledby="artefak-proyek-heading"
        className="bg-[var(--bg-olive-deep)] py-20 text-[var(--bg-paper)] sm:py-28"
        id="artefak-proyek"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-on-dark)] pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-code text-xs font-semibold tracking-wider text-[var(--ink-on-dark-muted)]">
                ARSIP KARYA INTERAKTIF · THREE.JS &amp; GSAP
              </p>
              <h2
                className="font-display mt-2 text-[clamp(1.95rem,4.2vw,3.3rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[var(--bg-paper)]"
                id="artefak-proyek-heading"
              >
                Lima Proyek Nyata, Masing-Masing Punya Model 3D.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
              Klik atau gulir daftar proyek di kiri untuk memutar dan mengubah bentuk objek 3D
              sesuai struktur tiap karya — dari BiteSavr hingga arsip portofolio pertama.
            </p>
          </div>

          <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
            {/* Left: Interactive 5-Project Engineering Index */}
            <div className="order-2 min-w-0 divide-y divide-[var(--border-on-dark)] border-y border-[var(--border-on-dark)] lg:order-1 lg:col-span-7">
              {PROJECTS.map((project, idx) => {
                const isActive = activeIdx === idx;
                return (
                  <div
                    key={project.id}
                    className={`transition-colors ${
                      isActive ? "bg-[rgba(247,244,239,0.07)]" : "hover:bg-[rgba(247,244,239,0.03)]"
                    }`}
                  >
                    <button
                      aria-pressed={isActive}
                      className="flex w-full items-start justify-between gap-4 px-4 py-5 text-left sm:px-5"
                      type="button"
                      onClick={() => selectProject(idx)}
                      onMouseEnter={() => selectProject(idx)}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span
                            aria-hidden="true"
                            className={`h-2 w-2 rounded-full transition-colors ${
                              isActive ? "bg-[var(--accent-pink)]" : "bg-[rgba(247,244,239,0.28)]"
                            }`}
                          />
                          <span className="font-code text-xs text-[var(--ink-on-dark-muted)]">
                            {project.year}
                          </span>
                          <span className="tag-chip-dark !text-[11px]">{project.categories[0]}</span>
                        </div>
                        <h3 className="font-display mt-2 text-xl font-bold text-[var(--bg-paper)] sm:text-2xl">
                          {project.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
                          {project.subtitle} — {project.artifactDetail}
                        </p>
                      </div>

                      <Link
                        aria-label={`Buka studi kasus ${project.title}`}
                        className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-on-dark)] text-[var(--bg-paper)] transition-colors hover:bg-[var(--bg-paper)] hover:text-[var(--bg-olive-deep)]"
                        href={`/karya#${project.id}`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                      </Link>
                    </button>
                  </div>
                );
              })}

              {/* Transparent Sadare Hold Notice */}
              <div className="flex items-start gap-3 px-4 py-4 text-xs leading-relaxed text-[var(--ink-on-dark-muted)] sm:px-5">
                <Info
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-pink)]"
                  strokeWidth={1.75}
                />
                <span>{HELD_WORK_NOTE}</span>
              </div>
            </div>

            {/* Right: Sticky Live 3D Artifact Viewer synced 1:1 with the 5 Real Projects */}
            <div className="order-1 min-w-0 lg:sticky lg:top-24 lg:order-2 lg:col-span-5">
              <div className="overflow-hidden rounded-[24px] border border-[var(--border-on-dark)] bg-[#101304]">
                <div className="flex items-center justify-between border-b border-[var(--border-on-dark)] px-5 py-3.5">
                  <div>
                    <p className="font-display text-sm font-semibold text-[var(--bg-paper)]">
                      {activeProject.artifactLabel}
                    </p>
                    <p className="font-code text-[11px] text-[var(--ink-on-dark-muted)]">
                      {activeProject.shortTitle}
                    </p>
                  </div>
                  <span className="font-code text-xs text-[var(--ink-on-dark-muted)]">
                    {activeIdx + 1} / {PROJECTS.length}
                  </span>
                </div>

                <div className="h-[320px] w-full sm:h-[380px]">
                  <ScrollSculptureStage
                    ariaLabel={`Objek 3D interaktif untuk proyek ${activeProject.title}`}
                    mode="karya"
                    paused={paused}
                    progressRef={progressRef}
                    wireframe={wireframe}
                  />
                </div>

                <SculptureWorkbench
                  helperText="Seret objek 3D untuk memutar bebas"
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

      {/* SECTION 3: ARCHITECTURAL STUDIO DOSSIER (4-Tab Binder + Dark-Olive Flip ID Pass + Stack) */}
      <StudioBinderShowcase />
    </>
  );
}
