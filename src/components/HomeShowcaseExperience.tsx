"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, Info, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  HELD_WORK_NOTE,
  PROJECTS,
  type ProjectFilterKey,
  type ProjectItem,
} from "@/data/profile";
import { DataWarehouseDiagram } from "./DataWarehouseDiagram";
import { MarqueeRibbon } from "./MarqueeRibbon";
import { RevealOnScroll, TactilePress } from "./MotionPrimitives";
import { DepthCard3D, VelocityScrollRail } from "./ScrollChoreography";
import { StudioBinderShowcase } from "./StudioBinderShowcase";
import { TechIcon } from "./TechIcons";

const HOME_RAIL_A = [
  "BITESAVR · NEXT.JS",
  "PROYEKSI · MATRIKS",
  "DATA WAREHOUSE · SQL",
  "13 PROYEK NYATA",
  "9 KARYA GRAFIS",
];

const HOME_RAIL_B = [
  "TYPESCRIPT · REACT",
  "LARAVEL · PHP · PYTHON",
  "THREE.JS · WEBGL2",
  "UI/UX · FIGMA",
  "PEKANBARU · PCR",
];

const FILTERS: { key: ProjectFilterKey; label: string }[] = [
  { key: "semua", label: "Semua" },
  { key: "website", label: "Website & UI" },
  { key: "data", label: "Data" },
  { key: "sistem", label: "Infrastruktur" },
];

/** Clean sunlit Olive-Stone laptop mockup wrapping real Full HD screenshots or schematics */
function ProjectLaptopMockup({ project, large = false }: { project: ProjectItem; large?: boolean }) {
  return (
    <div
      className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[26px] p-5 sm:p-8"
      style={{
        background:
          "radial-gradient(circle at 28% 22%, #ECE7DD 0%, #DFD8CA 56%, #CFC6B6 100%)",
      }}
    >
      {/* Subtle desk glow + soft laptop drop shadow */}
      <div
        className={`relative w-full transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.015] ${
          large ? "max-w-[540px]" : "max-w-[460px]"
        }`}
      >
        {/* Sleek Space-Olive Matte Laptop Bezel */}
        <div className="rounded-t-[16px] border-[4px] border-[#1A1D0A] bg-[#101205] p-1 shadow-[0_26px_46px_rgba(22,25,5,0.28)] sm:rounded-t-[20px] sm:border-[6px]">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[8px] bg-[#111406]">
            {project.visualType === "image" && project.imageSrc ? (
              <Image
                alt={project.imageAlt ?? project.title}
                className="object-cover object-top"
                fill
                quality={95}
                sizes={large ? "(max-width: 1024px) 92vw, 560px" : "(max-width: 1024px) 90vw, 480px"}
                src={project.imageSrc}
              />
            ) : project.visualType === "architecture" ? (
              <div className="flex h-full w-full flex-col justify-between bg-[#151806] p-4 text-[var(--bg-paper)] sm:p-5">
                <div className="flex items-center justify-between border-b border-[var(--border-on-dark)] pb-2">
                  <span className="font-code text-[10px] font-semibold tracking-wider text-[var(--ink-on-dark-muted)]">
                    STAR SCHEMA · DATA WAREHOUSE
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[var(--accent-pink)]" />
                </div>
                <div className="my-auto grid grid-cols-3 gap-2">
                  {["DIM_WAKTU", "FACT_CORE", "DIM_LOKASI", "DIM_PRODUK", "ETL STAGING", "DIM_UNIT"].map(
                    (node, idx) => (
                      <div
                        key={node}
                        className="rounded-lg border px-2 py-2.5 text-center"
                        style={{
                          borderColor: idx === 1 ? "#B33E64" : "rgba(247,244,239,0.18)",
                          backgroundColor:
                            idx === 1 ? "rgba(76,87,32,0.55)" : "rgba(247,244,239,0.05)",
                        }}
                      >
                        <span className="font-code text-[9px] font-bold sm:text-[10px]">
                          {node}
                        </span>
                      </div>
                    )
                  )}
                </div>
                <p className="font-code text-[10px] text-[var(--ink-on-dark-muted)]">
                  Sumber → Staging → Star Schema → Dashboard
                </p>
              </div>
            ) : (
              <div className="flex h-full w-full flex-col justify-between bg-[#151806] p-4 text-[var(--bg-paper)] sm:p-5">
                <div className="flex items-center justify-between border-b border-[var(--border-on-dark)] pb-2">
                  <span className="font-code text-[10px] font-semibold tracking-wider text-[var(--ink-on-dark-muted)]">
                    {project.blueprintKind === "minecraft"
                      ? "SERVER TOPOLOGY · 2024"
                      : "ANALYTICS CHARTS · 2024"}
                  </span>
                  <span className="font-code text-[10px] text-[var(--bg-stone)]">ARSIP</span>
                </div>
                <div className="my-auto grid grid-cols-3 gap-2">
                  {(project.blueprintKind === "minecraft"
                    ? ["Prism Client", "Fabric / Forge", "HeppyCloud"]
                    : ["Player Logs", "Data Cleaning", "Visual Charts"]
                  ).map((step, i) => (
                    <div
                      key={step}
                      className="rounded-lg border border-[var(--border-on-dark)] px-2 py-4 text-center"
                      style={{
                        backgroundColor:
                          i === 1 ? "rgba(76,87,32,0.48)" : "rgba(247,244,239,0.05)",
                      }}
                    >
                      <span className="font-code text-[10px] font-semibold">{step}</span>
                    </div>
                  ))}
                </div>
                <p className="font-code text-[10px] text-[var(--ink-on-dark-muted)]">
                  {project.stack.join(" · ")}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Sleek Metallic Laptop Base Lip */}
        <div className="mx-auto h-3 w-[108%] -translate-x-[3.7%] rounded-b-xl bg-gradient-to-b from-[#7E8274] to-[#4A4E3F] shadow-md">
          <div className="mx-auto h-1 w-16 rounded-b-md bg-[#2E3224]" />
        </div>
      </div>
    </div>
  );
}

export function HomeShowcaseExperience() {
  const prefersReduced = useReducedMotion();
  const projectHeaderRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<ProjectFilterKey>("semua");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const { scrollYProgress: headerP, scrollY } = useScroll({
    target: projectHeaderRef,
    offset: ["start end", "end start"],
  });
  const scrollVel = useVelocity(scrollY);
  const smoothVel = useSpring(scrollVel, { stiffness: 260, damping: 36 });
  const headingSkew = useTransform(smoothVel, [-1800, 0, 1800], [-5, 0, 5]);
  const headingX = useTransform(headerP, [0, 1], [-24, 48]);
  const subX = useTransform(headerP, [0, 1], [24, -24]);

  const filteredProjects = useMemo(
    () => (filter === "semua" ? PROJECTS : PROJECTS.filter((p) => p.filterKey === filter)),
    [filter]
  );

  const selectedIdx = selectedProjectId
    ? PROJECTS.findIndex((p) => p.id === selectedProjectId)
    : -1;
  const selectedProject = selectedIdx >= 0 ? PROJECTS[selectedIdx] : null;
  const nextProject =
    selectedIdx >= 0 ? PROJECTS[(selectedIdx + 1) % PROJECTS.length] : null;

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProjectId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedProject]);

  return (
    <>
      {/* ACT 2: FULL-BLEED KYOTO ARCHITECTURAL STUDIO DESK (#tentang) */}
      <StudioBinderShowcase />

      {/* TILTED DEEP-OLIVE SECTION DIVIDER RIBBON */}
      <MarqueeRibbon />

      {/* ACT 3: ULTRA-CLEAN HIGH-WHITESPACE EDITORIAL PROJECT GALLERY (#project) */}
      <section
        aria-labelledby="project-heading"
        className="overflow-x-clip bg-[var(--bg-paper)] py-20 sm:py-28"
        id="project"
      >
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          {/* Asymmetric Kinetic Editorial Top Header */}
          <div
            ref={projectHeaderRef}
            className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <motion.h2
              className="font-display text-[clamp(3rem,7.2vw,6.2rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.045em] text-[var(--bg-olive)]"
              id="project-heading"
              style={prefersReduced ? undefined : { x: headingX, skewX: headingSkew }}
            >
              PROJECT
            </motion.h2>
            <motion.p
              className="max-w-[34ch] text-base leading-relaxed text-[var(--ink-secondary)]"
              style={prefersReduced ? undefined : { x: subX }}
            >
              Klik kartu untuk melihat detail, peran, dan stack proyek.
            </motion.p>
          </div>

          {/* Segmented Pill Filter Bar */}
          <RevealOnScroll delay={0.05} y={10}>
            <div className="mt-10 inline-flex flex-wrap items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-1.5">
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
                    className={`relative inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-colors sm:text-sm ${
                      selected
                        ? "text-[var(--bg-olive)]"
                        : "text-[var(--ink-secondary)] hover:text-[var(--bg-olive)]"
                    }`}
                    type="button"
                    onClick={() => setFilter(f.key)}
                  >
                    {selected && (
                      <motion.span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-[var(--bg-paper)] shadow-sm"
                        layoutId={prefersReduced ? undefined : "project-filter-pill"}
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative z-10">{f.label}</span>
                    <span className="font-code relative z-10 text-[11px] opacity-65">{count}</span>
                  </button>
                );
              })}
            </div>
          </RevealOnScroll>

          {/* Clean 2-Column 3D Depth & Cursor-Spotlight Card Grid */}
          <div key={filter} className="mt-10 grid gap-x-8 gap-y-11 md:grid-cols-2">
            {filteredProjects.map((project, idx) => (
              <DepthCard3D
                key={project.id}
                className="rounded-[28px] p-1"
                wrapperClassName={idx % 2 === 1 ? "md:mt-6" : ""}
              >
                <article className="group">
                  <TactilePress>
                    <button
                      aria-label={`Buka detail proyek ${project.title}`}
                      className="block w-full text-left"
                      type="button"
                      onClick={() => setSelectedProjectId(project.id)}
                    >
                      <ProjectLaptopMockup project={project} />

                      <div className="mt-4 flex items-start justify-between gap-4 px-1">
                        <div className="min-w-0">
                          <h3 className="font-display truncate text-xl font-bold tracking-tight text-[var(--bg-olive)] sm:text-2xl">
                            {project.title}
                          </h3>
                          <p className="mt-0.5 text-sm text-[var(--ink-muted)]">
                            {project.categories[0]} · {project.year}
                          </p>
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {project.stack.slice(0, 3).map((tech) => (
                              <span
                                key={tech}
                                className="tag-chip font-code inline-flex items-center gap-1.5 !py-1 !text-[11px]"
                              >
                                <TechIcon className="h-3 w-3" name={tech} />
                                <span>{tech}</span>
                              </span>
                            ))}
                          </div>
                        </div>
                        <span
                          aria-hidden="true"
                          className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--bg-olive)] transition-colors group-hover:border-[var(--bg-olive)] group-hover:bg-[var(--bg-olive)] group-hover:text-[var(--bg-paper)]"
                        >
                          <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                        </span>
                      </div>
                    </button>
                  </TactilePress>
                </article>
              </DepthCard3D>
            ))}
          </div>
        </div>

        {/* Opposing Dual-Row Velocity-Reactive Scroll Rail */}
        <VelocityScrollRail className="mt-16" rowA={HOME_RAIL_A} rowB={HOME_RAIL_B} />

        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          {/* CTA to full 13-project archive & Design Gallery */}
          <DepthCard3D className="mt-12 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-5 py-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm font-medium text-[var(--ink-secondary)]">
                Arsip lengkap: 13 proyek &amp; 9 karya grafis.
              </p>
              <TactilePress>
                <Link className="btn-primary !min-h-[44px] !px-5 !text-sm" href="/karya">
                  <span>Buka Arsip Lengkap</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </TactilePress>
            </div>
          </DepthCard3D>

          {/* Subtle Transparent Curation Footnote for Sadare */}
          <RevealOnScroll delay={0.08} y={10}>
            <p className="mt-10 flex items-start gap-2.5 border-t border-[var(--border-subtle)] pt-6 text-xs leading-relaxed text-[var(--ink-muted)]">
              <Info
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-berry)]"
                strokeWidth={1.75}
              />
              <span>{HELD_WORK_NOTE}</span>
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* FULL ROUNDED EDITORIAL DETAIL SHEET MODAL (Exact Arilla Progressive Disclosure) */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            animate={{ opacity: 1 }}
            aria-labelledby="modal-project-title"
            aria-modal="true"
            className="fixed inset-0 z-90 flex items-center justify-center bg-[rgba(22,25,5,0.62)] p-3 backdrop-blur-sm sm:p-6"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            role="dialog"
            onClick={() => setSelectedProjectId(null)}
          >
            <motion.div
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="relative max-h-[90svh] w-full max-w-[1160px] overflow-y-auto rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-paper)] p-6 shadow-2xl sm:p-10"
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.98 }}
              initial={prefersReduced ? false : { opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Circular Close Button */}
              <button
                aria-label="Tutup detail proyek"
                className="sticky float-right top-0 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--bg-olive)] text-[var(--bg-paper)] shadow-md transition-colors hover:bg-[var(--bg-olive-mid)]"
                type="button"
                onClick={() => setSelectedProjectId(null)}
              >
                <X aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
              </button>

              <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
                {/* Left Column: Crisp Editorial Title + 4-Row Metadata Table + Narrative */}
                <div className="min-w-0 lg:col-span-5">
                  <h2
                    className="font-display text-3xl font-extrabold leading-[1.02] tracking-[-0.03em] text-[var(--bg-olive)] sm:text-4xl"
                    id="modal-project-title"
                  >
                    {selectedProject.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                    {selectedProject.subtitle}
                  </p>

                  {/* 4-Row Metadata Table */}
                  <dl className="mt-6 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] text-sm">
                    <div className="grid grid-cols-12 gap-2 py-3">
                      <dt className="col-span-4 text-[var(--ink-muted)]">Bidang</dt>
                      <dd className="col-span-8 font-medium text-[var(--bg-olive)]">
                        {selectedProject.categories.join(", ")}
                      </dd>
                    </div>
                    <div className="grid grid-cols-12 gap-2 py-3">
                      <dt className="col-span-4 text-[var(--ink-muted)]">Tahun</dt>
                      <dd className="font-code col-span-8 font-medium text-[var(--bg-olive)]">
                        {selectedProject.year}
                      </dd>
                    </div>
                    <div className="grid grid-cols-12 gap-2 py-3">
                      <dt className="col-span-4 text-[var(--ink-muted)]">Peran</dt>
                      <dd className="col-span-8 font-medium text-[var(--bg-olive)]">
                        {selectedProject.role}
                      </dd>
                    </div>
                    <div className="grid grid-cols-12 gap-2 py-3">
                      <dt className="col-span-4 text-[var(--ink-muted)]">Bahasa &amp; Alat</dt>
                      <dd className="col-span-8 flex flex-wrap gap-1.5 font-medium text-[var(--bg-olive)]">
                        {selectedProject.stack.map((tech) => (
                          <span
                            key={tech}
                            className="tag-chip font-code inline-flex items-center gap-1.5 !py-1 !text-[11px]"
                          >
                            <TechIcon className="h-3 w-3" name={tech} />
                            <span>{tech}</span>
                          </span>
                        ))}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 space-y-3.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    <p>{selectedProject.summary}</p>
                    <p>
                      <strong className="text-[var(--bg-olive)]">Tantangan:</strong>{" "}
                      {selectedProject.problem}
                    </p>
                    <p>
                      <strong className="text-[var(--bg-olive)]">Eksekusi:</strong>{" "}
                      {selectedProject.approach}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    {selectedProject.links.map((link) => (
                      <a
                        key={link.href}
                        className="btn-primary !min-h-[44px] !px-5 !text-sm"
                        href={link.href}
                        rel="noreferrer"
                        target="_blank"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                      </a>
                    ))}

                    {nextProject && (
                      <button
                        className="link-editorial text-sm"
                        type="button"
                        onClick={() => setSelectedProjectId(nextProject.id)}
                      >
                        <span>Project berikutnya: {nextProject.shortTitle}</span>
                        <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                      </button>
                    )}
                  </div>
                </div>

                {/* Right Column: Large Crisp Full HD Visual or Interactive Star Schema */}
                <div className="min-w-0 lg:col-span-7">
                  {selectedProject.visualType === "architecture" ? (
                    <DataWarehouseDiagram />
                  ) : (
                    <ProjectLaptopMockup large project={selectedProject} />
                  )}
                  <p className="mt-3 text-xs text-[var(--ink-muted)]">
                    {selectedProject.imageCaption}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
