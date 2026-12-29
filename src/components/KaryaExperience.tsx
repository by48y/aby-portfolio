"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Info } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { HELD_WORK_NOTE, PROJECTS, type ProjectFilterKey } from "@/data/profile";
import { DataWarehouseDiagram } from "./DataWarehouseDiagram";
import { ScrollSculptureStage } from "./ScrollSculptureStage";
import { SculptureWorkbench } from "./SculptureWorkbench";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const FILTERS: { key: ProjectFilterKey; label: string }[] = [
  { key: "semua", label: "Semua" },
  { key: "website", label: "Website & UI" },
  { key: "data", label: "Data & Visualisasi" },
  { key: "sistem", label: "Infrastruktur" },
];

function ArchiveBlueprintCard({ kind }: { kind: "minecraft" | "roblox" }) {
  if (kind === "minecraft") {
    return (
      <div className="surface-olive p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-on-dark)] pb-4">
          <p className="font-display text-sm font-semibold text-[var(--bg-paper)]">
            Topologi Server Modular — Fabric · Forge · Prism · HeppyCloud
          </p>
          <span className="tag-chip-dark">Arsip Portofolio Pertama</span>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {[
            { title: "Profil Klien", detail: "Prism Launcher — sinkronisasi modpack & versi konsisten" },
            { title: "Lapisan Loader", detail: "Pemisahan modul Fabric & Forge tanpa bentrok dependensi" },
            { title: "Host Cloud", detail: "Deploy node terkelola pada HeppyCloud untuk stabilitas sesi" },
          ].map((node, i) => (
            <div
              key={node.title}
              className="rounded-2xl border border-[var(--border-on-dark)] p-4"
              style={{
                backgroundColor:
                  i === 1 ? "rgba(76, 87, 32, 0.34)" : "rgba(247, 244, 239, 0.05)",
              }}
            >
              <p className="font-display text-sm font-bold text-[var(--bg-paper)]">{node.title}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-on-dark-muted)]">
                {node.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="surface-olive p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-on-dark)] pb-4">
        <p className="font-display text-sm font-semibold text-[var(--bg-paper)]">
          Alur Laporan Visual Aktivitas Pemain Roblox
        </p>
        <span className="tag-chip-dark">Arsip Portofolio Pertama</span>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {[
          { title: "Log Aktivitas", detail: "Pengumpulan catatan sesi dan interaksi pemain secara berkala" },
          { title: "Pembersihan", detail: "Pengelompokan metrik agar perbandingan tetap proporsional" },
          { title: "Laporan Grafik", detail: "Visualisasi ringkas untuk membaca pola aktivitas tanpa noise" },
        ].map((step, i) => (
          <div
            key={step.title}
            className="rounded-2xl border border-[var(--border-on-dark)] p-4"
            style={{
              backgroundColor:
                i === 2 ? "rgba(76, 87, 32, 0.34)" : "rgba(247, 244, 239, 0.05)",
            }}
          >
            <p className="font-display text-sm font-bold text-[var(--bg-paper)]">{step.title}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-on-dark-muted)]">
              {step.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function KaryaExperience() {
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);

  const [filter, setFilter] = useState<ProjectFilterKey>("semua");
  const [activeProject, setActiveProject] = useState(0);
  const [wireframe, setWireframe] = useState(false);
  const [paused, setPaused] = useState(false);

  const filteredProjects = useMemo(
    () => (filter === "semua" ? PROJECTS : PROJECTS.filter((p) => p.filterKey === filter)),
    [filter]
  );

  const safeActiveIdx = Math.min(activeProject, Math.max(0, filteredProjects.length - 1));
  const currentProject = filteredProjects[safeActiveIdx] ?? PROJECTS[0];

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
            const count = filteredProjects.length;
            const idx =
              count <= 1
                ? 0
                : Math.max(0, Math.min(count - 1, Math.round(self.progress * (count - 1))));
            setActiveProject((prev) => (prev !== idx ? idx : prev));
          },
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        progressRef.current = 0;
      });

      return () => mm.revert();
    },
    { scope: trackRef, dependencies: [filter] }
  );

  const focusProject = (idx: number) => {
    setActiveProject(idx);
    const maxIdx = Math.max(1, filteredProjects.length - 1);
    progressRef.current = idx / maxIdx;
    const el = document.getElementById(filteredProjects[idx].id);
    if (el) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  };

  return (
    <div className="bg-[var(--bg-canvas)] pb-20 pt-28 sm:pt-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <header className="max-w-3xl">
          <h1 className="font-display text-[clamp(2.4rem,6vw,4.6rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[var(--bg-olive)]">
            Karya Pilihan
          </h1>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            Lima karya nyata — mulai dari BiteSavr dan Proyeksi dalam tangkapan layar Full HD,
            pemodelan Data Warehouse, hingga dua proyek dari arsip portofolio pertama.
          </p>

          {/* Ref 3 Category Filter Pills with Live Counts */}
          <div className="mt-6 flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const count =
                f.key === "semua"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.filterKey === f.key).length;
              const selected = filter === f.key;
              return (
                <button
                  key={f.key}
                  aria-pressed={selected}
                  className="btn-ghost"
                  data-active={selected}
                  type="button"
                  onClick={() => {
                    setFilter(f.key);
                    setActiveProject(0);
                    progressRef.current = 0;
                  }}
                >
                  <span>{f.label}</span>
                  <span className="font-code text-xs opacity-75">{count}</span>
                </button>
              );
            })}
          </div>
        </header>

        <div ref={trackRef} className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Sticky 3D Artifact Pedestal */}
          <aside className="order-1 min-w-0 lg:sticky lg:top-24 lg:order-2 lg:col-span-5">
            <div className="surface-olive overflow-hidden">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--border-on-dark)] px-5 py-3.5">
                <span className="font-display text-sm font-semibold text-[var(--bg-paper)]">
                  {currentProject.artifactLabel}
                </span>
                <span className="font-code text-xs text-[var(--ink-on-dark-muted)]">
                  {safeActiveIdx + 1} / {filteredProjects.length}
                </span>
              </div>

              <div className="h-[310px] w-full sm:h-[360px]">
                <ScrollSculptureStage
                  ariaLabel={`Artefak 3D interaktif untuk proyek ${currentProject.title}`}
                  mode="karya"
                  paused={paused}
                  progressRef={progressRef}
                  wireframe={wireframe}
                />
              </div>

              <div className="border-t border-[var(--border-on-dark)] px-5 py-4">
                <p className="text-xs leading-relaxed text-[var(--ink-on-dark-muted)]">
                  {currentProject.artifactDetail}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {filteredProjects.map((p, idx) => (
                    <button
                      key={p.id}
                      className="btn-dark-ghost !px-3.5 !text-xs"
                      data-active={safeActiveIdx === idx}
                      type="button"
                      onClick={() => focusProject(idx)}
                    >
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
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="surface-paper overflow-hidden p-6 sm:p-8"
                id={project.id}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-code text-xs font-semibold text-[var(--bg-olive-mid)]">
                    {project.year}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.categories.map((cat) => (
                      <span key={cat} className="tag-chip">
                        {cat}
                      </span>
                    ))}
                    {project.highlightBadge && (
                      <span className="tag-chip !border-[var(--border-strong)] !bg-[var(--bg-stone)]">
                        {project.highlightBadge}
                      </span>
                    )}
                  </div>
                </div>

                <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[var(--bg-olive)] sm:text-4xl">
                  {project.title}
                </h2>
                <p className="mt-1.5 text-sm font-medium text-[var(--bg-olive-mid)]">
                  {project.subtitle}
                </p>

                <div className="mt-6">
                  {project.visualType === "image" && project.imageSrc ? (
                    <figure>
                      {/* Grounded matte stone frame (zero pink border) */}
                      <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-stone)] p-2 sm:p-2.5">
                        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-olive-deep)]">
                          <Image
                            alt={project.imageAlt ?? project.title}
                            className="object-cover"
                            fill
                            quality={95}
                            sizes="(max-width: 1024px) 94vw, 760px"
                            src={project.imageSrc}
                          />
                        </div>
                      </div>
                      <figcaption className="mt-2.5 text-xs text-[var(--ink-muted)]">
                        {project.imageCaption}
                      </figcaption>
                    </figure>
                  ) : project.visualType === "architecture" ? (
                    <div>
                      <DataWarehouseDiagram />
                      <p className="mt-2.5 text-xs text-[var(--ink-muted)]">
                        {project.imageCaption}
                      </p>
                    </div>
                  ) : (
                    <div>
                      <ArchiveBlueprintCard kind={project.blueprintKind ?? "minecraft"} />
                      <p className="mt-2.5 text-xs text-[var(--ink-muted)]">
                        {project.imageCaption}
                      </p>
                    </div>
                  )}
                </div>

                <p className="mt-6 text-base leading-relaxed text-[var(--ink-primary)]">
                  {project.summary}
                </p>

                <div className="mt-6 grid gap-5 border-t border-[var(--border-subtle)] pt-5 sm:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-bold text-[var(--bg-olive-mid)]">Masalah Utama</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {project.problem}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-[var(--bg-olive)]">
                      Pendekatan &amp; Eksekusi
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {project.approach}
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl bg-[var(--bg-canvas)] p-4">
                  <h3 className="text-xs font-bold text-[var(--ink-primary)]">Peran Aby</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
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
            <div className="flex items-start gap-3.5 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-paper)] p-5">
              <Info
                aria-hidden="true"
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-berry)]"
                strokeWidth={1.75}
              />
              <div>
                <p className="text-sm font-semibold text-[var(--bg-olive)]">Catatan Kurasi</p>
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
                <span>Lanjut ke Cara Kerja</span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
