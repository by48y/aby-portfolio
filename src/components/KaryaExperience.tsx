"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Expand, Info, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ARCHIVE_PROJECTS,
  DESIGN_GALLERY,
  HELD_WORK_NOTE,
  PROJECTS,
  type ArchiveProjectItem,
  type DesignGalleryItem,
  type ProjectFilterKey,
} from "@/data/profile";
import { DataWarehouseDiagram } from "./DataWarehouseDiagram";
import { RevealOnScroll, StaggerGroup, StaggerItem, TactilePress } from "./MotionPrimitives";
import { TechIcon } from "./TechIcons";

const FILTERS: { key: ProjectFilterKey; label: string }[] = [
  { key: "semua", label: "Semua" },
  { key: "website", label: "Website & UI" },
  { key: "data", label: "Data & Visualisasi" },
  { key: "sistem", label: "Infrastruktur" },
];

type ArchiveFilterKey = "Semua" | ArchiveProjectItem["category"];

const ARCHIVE_FILTERS: ArchiveFilterKey[] = ["Semua", "Web", "Desktop", "Hardware", "UI/UX"];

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
  const [archiveFilter, setArchiveFilter] = useState<ArchiveFilterKey>("Semua");
  const [selectedDesign, setSelectedDesign] = useState<DesignGalleryItem | null>(null);

  const filteredProjects = useMemo(
    () => (filter === "semua" ? PROJECTS : PROJECTS.filter((p) => p.filterKey === filter)),
    [filter]
  );

  const filteredArchiveProjects = useMemo(
    () =>
      archiveFilter === "Semua"
        ? ARCHIVE_PROJECTS
        : ARCHIVE_PROJECTS.filter((p) => p.category === archiveFilter),
    [archiveFilter]
  );

  useEffect(() => {
    if (!selectedDesign) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedDesign(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedDesign]);

  return (
    <div className="bg-[var(--bg-canvas)] pb-20 pt-28 sm:pt-32">
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
        <RevealOnScroll y={14}>
          <header>
            <p className="font-code text-xs font-semibold tracking-wider text-[var(--accent-berry)]">
              ARSIP LENGKAP · 13 PROYEK &amp; 9 KARYA GRAFIS
            </p>
            <h1 className="font-display mt-2 text-[clamp(2.4rem,6vw,4.4rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[var(--bg-olive)]">
              Karya Pilihan
            </h1>
            <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              Lima proyek utama lengkap dengan tangkapan layar Full HD dan tautan kode sumber,
              diikuti arsip delapan proyek awal (2024) serta galeri sembilan karya desain.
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
        </RevealOnScroll>

        <div className="mt-10 space-y-10">
          {filteredProjects.map((project, idx) => (
            <RevealOnScroll key={project.id} delay={Math.min(idx * 0.04, 0.16)} y={14}>
              <article className="surface-paper overflow-hidden p-6 sm:p-8" id={project.id}>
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
                      <span
                        key={tech}
                        className="tag-chip font-code inline-flex items-center gap-1.5 !text-xs"
                      >
                        <TechIcon className="h-3.5 w-3.5" name={tech} />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>

                  {project.links.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {project.links.map((link) => (
                        <TactilePress key={link.href}>
                          <a
                            className="btn-secondary"
                            href={link.href}
                            rel="noreferrer"
                            target="_blank"
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                          </a>
                        </TactilePress>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            </RevealOnScroll>
          ))}

          {/* Transparent Hold Note for Sadare */}
          <RevealOnScroll y={10}>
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
          </RevealOnScroll>

          {/* ARSIP PROYEK AWAL (2024) — 8 Restored Projects */}
          <section aria-labelledby="archive-heading" className="border-t border-[var(--border-subtle)] pt-12">
            <RevealOnScroll y={14}>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="font-code text-xs font-semibold text-[var(--bg-olive-mid)]">
                    EKSPOR PORTOFOLIO PERTAMA · 8 KARYA
                  </p>
                  <h2
                    className="font-display mt-1.5 text-2xl font-bold tracking-tight text-[var(--bg-olive)] sm:text-3xl"
                    id="archive-heading"
                  >
                    Arsip Proyek Awal (2024)
                  </h2>
                </div>
                <p className="max-w-[42ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
                  Eksplorasi awal di bidang mikrokontroler Arduino, aplikasi desktop Java, konsep UI
                  editorial, dan antarmuka web.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {ARCHIVE_FILTERS.map((cat) => {
                  const count =
                    cat === "Semua"
                      ? ARCHIVE_PROJECTS.length
                      : ARCHIVE_PROJECTS.filter((p) => p.category === cat).length;
                  const selected = archiveFilter === cat;
                  return (
                    <button
                      key={cat}
                      aria-pressed={selected}
                      className={`relative inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-4 text-xs font-semibold transition-colors sm:text-sm ${
                        selected
                          ? "border-[var(--bg-olive)] text-[var(--bg-paper)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-paper)] text-[var(--ink-primary)] hover:border-[var(--bg-olive)]"
                      }`}
                      type="button"
                      onClick={() => setArchiveFilter(cat)}
                    >
                      {selected && (
                        <motion.span
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full bg-[var(--bg-olive)]"
                          layoutId={prefersReduced ? undefined : "karya-archive-filter"}
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                      <span className="font-code relative z-10 text-xs opacity-75">{count}</span>
                    </button>
                  );
                })}
              </div>
            </RevealOnScroll>

            <StaggerGroup
              key={archiveFilter}
              className="mt-6 grid gap-4 sm:grid-cols-2"
              staggerDelay={0.05}
            >
              {filteredArchiveProjects.map((item) => (
                <StaggerItem key={item.id} pop>
                  <article className="surface-paper flex h-full flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="tag-chip font-code !text-[11px]">{item.category}</span>
                        <span className="font-code text-xs font-semibold text-[var(--ink-muted)]">
                          {item.period}
                        </span>
                      </div>
                      <h3 className="font-display mt-3 text-lg font-bold leading-snug text-[var(--bg-olive)] sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-3.5">
                      {item.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="tag-chip font-code inline-flex items-center gap-1.5 !text-[11px]"
                        >
                          <TechIcon className="h-3 w-3" name={tech} />
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </section>

          {/* GALERI DESAIN — 9 Restored WebP Graphic Works */}
          <section aria-labelledby="design-gallery-heading" className="border-t border-[var(--border-subtle)] pt-12">
            <RevealOnScroll y={14}>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="font-code text-xs font-semibold text-[var(--bg-olive-mid)]">
                    ARSIP EKSPLORASI VISUAL · 9 KARYA
                  </p>
                  <h2
                    className="font-display mt-1.5 text-2xl font-bold tracking-tight text-[var(--bg-olive)] sm:text-3xl"
                    id="design-gallery-heading"
                  >
                    Galeri Desain
                  </h2>
                </div>
                <p className="max-w-[42ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
                  Kumpulan poster vertikal, banner horizontal, dan elemen grafis dari arsip awal.
                  Klik gambar mana saja untuk pratinjau penuh.
                </p>
              </div>
            </RevealOnScroll>

            <StaggerGroup
              className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
              staggerDelay={0.04}
            >
              {DESIGN_GALLERY.map((design) => (
                <StaggerItem
                  key={design.id}
                  className={design.isBanner ? "sm:col-span-2 lg:col-span-3" : ""}
                  pop
                >
                  <TactilePress className="h-full">
                    <button
                      aria-label={`Perbesar ${design.alt}`}
                      className="surface-paper group flex h-full w-full flex-col justify-between overflow-hidden p-3 text-left transition-colors hover:border-[var(--bg-olive)]"
                      type="button"
                      onClick={() => setSelectedDesign(design)}
                    >
                      <div
                        className={`flex w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-stone)] p-2.5 ${
                          design.isBanner ? "aspect-[1600/512]" : "h-[300px] sm:h-[330px]"
                        }`}
                      >
                        <Image
                          alt={design.alt}
                          className="h-auto max-h-full w-auto max-w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                          height={design.height}
                          sizes={
                            design.isBanner
                              ? "(max-width: 1024px) 94vw, 980px"
                              : "(max-width: 640px) 90vw, (max-width: 1024px) 44vw, 310px"
                          }
                          src={design.src}
                          width={design.width}
                        />
                      </div>
                      <div className="mt-2.5 flex items-center justify-between gap-2 px-1">
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-[var(--bg-olive)] sm:text-sm">
                            {design.alt}
                          </p>
                          <p className="font-code text-[11px] text-[var(--ink-muted)]">
                            {design.width} × {design.height} px
                          </p>
                        </div>
                        <span
                          aria-hidden="true"
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--bg-olive)] transition-colors group-hover:border-[var(--bg-olive)] group-hover:bg-[var(--bg-olive)] group-hover:text-[var(--bg-paper)]"
                        >
                          <Expand className="h-3.5 w-3.5" strokeWidth={1.75} />
                        </span>
                      </div>
                    </button>
                  </TactilePress>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </section>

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

      {/* Accessible Modal / Lightbox Preview for Galeri Desain */}
      <AnimatePresence>
        {selectedDesign && (
          <motion.div
            animate={{ opacity: 1 }}
            aria-labelledby="design-lightbox-title"
            aria-modal="true"
            className="fixed inset-0 z-90 flex items-center justify-center bg-[rgba(22,25,5,0.72)] p-4 backdrop-blur-sm sm:p-6"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            role="dialog"
            onClick={() => setSelectedDesign(null)}
          >
            <motion.div
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="relative flex max-h-[90svh] w-full max-w-[960px] flex-col overflow-hidden rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-paper)] p-4 shadow-2xl sm:p-6"
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.98 }}
              initial={prefersReduced ? false : { opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-3">
                <div className="min-w-0">
                  <h3
                    className="font-display truncate text-base font-bold text-[var(--bg-olive)] sm:text-lg"
                    id="design-lightbox-title"
                  >
                    {selectedDesign.alt}
                  </h3>
                  <p className="font-code text-xs text-[var(--ink-muted)]">
                    Resolusi file: {selectedDesign.width} × {selectedDesign.height} px
                  </p>
                </div>
                <button
                  aria-label="Tutup pratinjau desain"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--bg-olive)] text-[var(--bg-paper)] transition-colors hover:bg-[var(--bg-olive-mid)]"
                  type="button"
                  onClick={() => setSelectedDesign(null)}
                >
                  <X aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>

              <div className="mt-4 flex min-h-0 flex-1 items-center justify-center overflow-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-stone)] p-4">
                <Image
                  alt={selectedDesign.alt}
                  className="h-auto max-h-[70svh] w-auto max-w-full rounded-lg object-contain"
                  height={selectedDesign.height}
                  quality={95}
                  sizes="(max-width: 1024px) 90vw, 880px"
                  src={selectedDesign.src}
                  width={selectedDesign.width}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
