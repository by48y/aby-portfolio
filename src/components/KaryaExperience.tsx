"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Info } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { HELD_WORK_NOTE, PROJECTS, type ProjectFilterKey } from "@/data/profile";
import { DataWarehouseDiagram } from "./DataWarehouseDiagram";

const FILTERS: { key: ProjectFilterKey; label: string }[] = [
  { key: "semua", label: "Semua" },
  { key: "website", label: "Website & UI" },
  { key: "data", label: "Data & Visualisasi" },
  { key: "sistem", label: "Infrastruktur" },
];

function ArchiveBlueprintCard({ kind }: { kind: "minecraft" | "roblox" }) {
  const isMc = kind === "minecraft";
  const nodes = isMc
    ? [
        { title: "Profil Klien", detail: "Prism Launcher — sinkronisasi modpack & versi konsisten" },
        { title: "Lapisan Loader", detail: "Pemisahan modul Fabric & Forge tanpa bentrok dependensi" },
        { title: "Host Cloud", detail: "Deploy node terkelola pada HeppyCloud untuk stabilitas sesi" },
      ]
    : [
        { title: "Log Aktivitas", detail: "Pengumpulan catatan sesi dan interaksi pemain secara berkala" },
        { title: "Pembersihan", detail: "Pengelompokan metrik agar perbandingan tetap proporsional" },
        { title: "Laporan Grafik", detail: "Visualisasi ringkas untuk membaca pola aktivitas tanpa noise" },
      ];

  return (
    <div className="surface-olive p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-on-dark)] pb-4">
        <p className="font-display text-sm font-semibold text-[var(--bg-paper)]">
          {isMc
            ? "Topologi Server Modular — Fabric · Forge · Prism · HeppyCloud"
            : "Alur Laporan Visual Aktivitas Pemain Roblox"}
        </p>
        <span className="tag-chip-dark">Arsip Portofolio Pertama</span>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {nodes.map((node, i) => (
          <div
            key={node.title}
            className="rounded-2xl border border-[var(--border-on-dark)] p-4"
            style={{
              backgroundColor:
                i === (isMc ? 1 : 2) ? "rgba(76, 87, 32, 0.34)" : "rgba(247, 244, 239, 0.05)",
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

export function KaryaExperience() {
  const prefersReduced = useReducedMotion();
  const [filter, setFilter] = useState<ProjectFilterKey>("semua");

  const filteredProjects = useMemo(
    () => (filter === "semua" ? PROJECTS : PROJECTS.filter((p) => p.filterKey === filter)),
    [filter]
  );

  return (
    <div className="bg-[var(--bg-canvas)] pb-20 pt-28 sm:pt-32">
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
        <header>
          <h1 className="font-display text-[clamp(2.4rem,6vw,4.4rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[var(--bg-olive)]">
            Karya Pilihan
          </h1>
          <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            Lima proyek nyata lengkap dengan tangkapan layar Full HD, teknologi yang dipakai, serta
            tautan kode sumber.
          </p>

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
                  className={`relative inline-flex min-h-[42px] items-center gap-1.5 rounded-full border px-4 text-xs font-semibold transition-colors sm:text-sm ${
                    selected
                      ? "border-[var(--bg-olive)] text-[var(--bg-paper)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-paper)] text-[var(--ink-primary)] hover:border-[var(--bg-olive)]"
                  }`}
                  type="button"
                  onClick={() => setFilter(f.key)}
                >
                  {selected && (
                    <motion.span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[var(--bg-olive)]"
                      layoutId={prefersReduced ? undefined : "karya-page-filter"}
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                  <span className="font-code relative z-10 text-xs opacity-75">{count}</span>
                </button>
              );
            })}
          </div>
        </header>

        <div className="mt-10 space-y-10">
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
              <p className="mt-1 text-sm font-medium text-[var(--bg-olive-mid)]">
                {project.subtitle}
              </p>

              <div className="mt-6">
                {project.visualType === "image" && project.imageSrc ? (
                  <figure>
                    <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-stone)] p-2 sm:p-2.5">
                      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-olive-deep)]">
                        <Image
                          alt={project.imageAlt ?? project.title}
                          className="object-cover"
                          fill
                          quality={95}
                          sizes="(max-width: 1024px) 94vw, 940px"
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
                    <p className="mt-2.5 text-xs text-[var(--ink-muted)]">{project.imageCaption}</p>
                  </div>
                ) : (
                  <div>
                    <ArchiveBlueprintCard kind={project.blueprintKind ?? "minecraft"} />
                    <p className="mt-2.5 text-xs text-[var(--ink-muted)]">{project.imageCaption}</p>
                  </div>
                )}
              </div>

              <p className="mt-6 text-base leading-relaxed text-[var(--ink-primary)]">
                {project.summary}
              </p>

              <div className="mt-6 grid gap-5 border-t border-[var(--border-subtle)] pt-5 sm:grid-cols-2">
                <div>
                  <h3 className="text-xs font-bold text-[var(--bg-olive-mid)]">Masalah</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {project.problem}
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-bold text-[var(--bg-olive)]">Solusi &amp; Eksekusi</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {project.approach}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span key={tech} className="tag-chip font-code !text-xs">
                      {tech}
                    </span>
                  ))}
                </div>

                {project.links.length > 0 && (
                  <div className="flex flex-wrap gap-2">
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
              </div>
            </article>
          ))}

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
            <Link className="btn-primary" href="/tentang">
              <span>Tentang &amp; Keahlian</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
