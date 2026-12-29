"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Info } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { HELD_WORK_NOTE, PROJECTS } from "@/data/profile";
import { DataWarehouseDiagram } from "./DataWarehouseDiagram";
import { ScrollSculptureStage } from "./ScrollSculptureStage";
import { SculptureWorkbench } from "./SculptureWorkbench";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function KaryaExperience() {
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);

  const [activeProject, setActiveProject] = useState(0);
  const [wireframe, setWireframe] = useState(false);
  const [paused, setPaused] = useState(false);

  useGSAP(
    () => {
      const container = trackRef.current;
      if (!container) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.create({
          trigger: container,
          start: "top top+=96",
          end: "bottom bottom-=120",
          scrub: true,
          onUpdate: (self) => {
            progressRef.current = self.progress;
            // Exact 1:1 threshold with ScrollSculptureStage selector = p * 2.0:
            // [0..0.25) -> 0 (BiteSavr), [0.25..0.75) -> 1 (Proyeksi), [0.75..1] -> 2 (Data Warehouse)
            const idx = Math.max(0, Math.min(PROJECTS.length - 1, Math.round(self.progress * 2)));
            setActiveProject((prev) => (prev !== idx ? idx : prev));
          },
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        progressRef.current = activeProject / Math.max(1, PROJECTS.length - 1);
      });

      return () => mm.revert();
    },
    { scope: trackRef }
  );

  const focusProject = (idx: number) => {
    setActiveProject(idx);
    progressRef.current = idx / Math.max(1, PROJECTS.length - 1);
    const el = document.getElementById(PROJECTS[idx].id);
    if (el) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  };

  return (
    <div className="bg-[var(--color-linen)] pb-20 pt-28 sm:pt-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <header className="max-w-3xl">
          <p className="inline-flex items-center gap-2 font-code text-xs uppercase tracking-[0.16em] text-[var(--color-teal)]">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--color-coral)]" />
            <span>02 · /karya · Arsip Studi Kasus &amp; Objek 3D Morph</span>
          </p>
          <h1 className="font-display mt-3 text-[clamp(2.25rem,6vw,4.5rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-[var(--color-espresso)]">
            Karya Nyata, Struktur Jujur, Tanpa Rekaan.
          </h1>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            Tiga karya utama yang menampilkan cara berpikir dari masalah sampai implementasi. Saat
            kamu menggulir studi kasus, artefak 3D di samping berubah bentuk mengikuti karakter tiap
            proyek.
          </p>
        </header>

        <div ref={trackRef} className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Sticky 3D Artifact Pedestal (first on mobile, sticky right on desktop) */}
          <aside className="order-1 min-w-0 lg:sticky lg:top-24 lg:order-2 lg:col-span-5">
            <div className="surface-espresso overflow-hidden">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--border-on-dark)] px-5 py-3.5">
                <span className="inline-flex items-center gap-2 font-code text-xs text-[var(--color-linen)]">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-[var(--color-coral)]"
                  />
                  <span>{PROJECTS[activeProject].artifactLabel}</span>
                </span>
                <span className="font-code text-xs text-[var(--color-sand)]">
                  {PROJECTS[activeProject].index} / 03
                </span>
              </div>

              <div className="h-[310px] w-full sm:h-[360px]">
                <ScrollSculptureStage
                  ariaLabel={`Artefak 3D interaktif untuk proyek ${PROJECTS[activeProject].title}`}
                  mode="karya"
                  paused={paused}
                  progressRef={progressRef}
                  wireframe={wireframe}
                />
              </div>

              <div className="border-t border-[var(--border-on-dark)] px-5 py-4">
                <p className="text-xs leading-relaxed text-[var(--ink-on-dark-muted)]">
                  {PROJECTS[activeProject].artifactDetail}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {PROJECTS.map((p, idx) => (
                    <button
                      key={p.id}
                      className="btn-dark-ghost !px-3.5 !text-xs"
                      data-active={activeProject === idx}
                      type="button"
                      onClick={() => focusProject(idx)}
                    >
                      <span className="font-code opacity-85">{p.index}</span>
                      <span>{p.shortTitle}</span>
                    </button>
                  ))}
                </div>
              </div>

              <SculptureWorkbench
                helperText="Gulir atau klik proyek untuk morph 3D"
                paused={paused}
                wireframe={wireframe}
                onTogglePause={() => setPaused((p) => !p)}
                onToggleWireframe={() => setWireframe((w) => !w)}
              />
            </div>
          </aside>

          {/* Detailed Case Studies */}
          <div className="order-2 min-w-0 space-y-12 lg:order-1 lg:col-span-7">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="surface-sand overflow-hidden p-6 sm:p-8"
                id={project.id}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-code text-xs font-bold text-[var(--color-espresso)]">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-[var(--color-coral)]"
                    />
                    <span>
                      KARYA {project.index} · {project.year}
                    </span>
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.categories.map((cat) => (
                      <span key={cat} className="tag-chip">
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>

                <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[var(--color-espresso)] sm:text-4xl">
                  {project.title}
                </h2>
                <p className="mt-1.5 text-sm font-semibold text-[var(--color-teal)]">
                  {project.subtitle}
                </p>

                <div className="mt-6">
                  {project.visualType === "image" && project.imageSrc ? (
                    <figure>
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--color-espresso)]">
                        <Image
                          alt={project.imageAlt ?? project.title}
                          className="object-cover"
                          fill
                          sizes="(max-width: 1024px) 92vw, 720px"
                          src={project.imageSrc}
                        />
                      </div>
                      <figcaption className="font-code mt-2.5 text-xs text-[var(--ink-muted)]">
                        {project.imageCaption}
                      </figcaption>
                    </figure>
                  ) : (
                    <div>
                      <DataWarehouseDiagram />
                      <p className="font-code mt-2.5 text-xs text-[var(--ink-muted)]">
                        {project.imageCaption}
                      </p>
                    </div>
                  )}
                </div>

                <p className="mt-6 text-base leading-relaxed text-[var(--color-espresso)]">
                  {project.summary}
                </p>

                <div className="mt-6 grid gap-4 border-t border-[var(--border-subtle)] pt-5 sm:grid-cols-2">
                  <div>
                    <h3 className="inline-flex items-center gap-2 font-code text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-espresso)]">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[var(--color-coral)]"
                      />
                      <span>Masalah Utama</span>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {project.problem}
                    </p>
                  </div>
                  <div>
                    <h3 className="inline-flex items-center gap-2 font-code text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-teal)]">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[var(--color-teal)]"
                      />
                      <span>Pendekatan &amp; Eksekusi</span>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {project.approach}
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--color-linen)] p-4">
                  <h3 className="font-code text-xs uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                    Peran Aby
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-espresso)]">
                    {project.role}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span key={tech} className="tag-chip font-code !text-xs">
                      {tech}
                    </span>
                  ))}
                </div>

                {project.links.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[var(--border-subtle)] pt-5">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        className="btn-secondary"
                        href={link.href}
                        rel="noreferrer"
                        target="_blank"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                      </a>
                    ))}
                  </div>
                )}
              </article>
            ))}

            {/* Honest Sadare Hold Notice */}
            <div className="flex items-start gap-3.5 rounded-2xl border-l-4 border-[var(--color-coral)] bg-[var(--color-sand)] p-5">
              <Info
                aria-hidden="true"
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-coral)]"
                strokeWidth={1.75}
              />
              <div>
                <p className="font-code text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-espresso)]">
                  Integritas Kurasi
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {HELD_WORK_NOTE}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-8">
              <Link className="btn-secondary" href="/">
                Kembali ke Beranda
              </Link>
              <Link className="btn-primary" href="/cara-kerja">
                <span>Lanjut ke Cara Kerja &amp; Nilai</span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
