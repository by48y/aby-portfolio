"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { DATA_WAREHOUSE_LAYERS, HELD_WORK_NOTE, PROJECTS } from "@/data/profile";

type LayerId = (typeof DATA_WAREHOUSE_LAYERS)[number]["id"];

function DataWarehouseDiagram() {
  const [selectedLayerId, setSelectedLayerId] = useState<LayerId>("star");
  const layerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeLayer =
    DATA_WAREHOUSE_LAYERS.find((layer) => layer.id === selectedLayerId) ?? DATA_WAREHOUSE_LAYERS[0];

  const handleLayerKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const idx = DATA_WAREHOUSE_LAYERS.findIndex((l) => l.id === selectedLayerId);
    let nextIdx = idx;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIdx = (idx + 1) % DATA_WAREHOUSE_LAYERS.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIdx = (idx - 1 + DATA_WAREHOUSE_LAYERS.length) % DATA_WAREHOUSE_LAYERS.length;
    } else if (event.key === "Home") {
      nextIdx = 0;
    } else if (event.key === "End") {
      nextIdx = DATA_WAREHOUSE_LAYERS.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    setSelectedLayerId(DATA_WAREHOUSE_LAYERS[nextIdx].id);
    layerRefs.current[nextIdx]?.focus();
  };

  return (
    <div className="flex h-full min-h-[280px] flex-col justify-between bg-[#EDF1F5] p-5 sm:p-6">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0B6E8C]">
            <Layers aria-hidden="true" size={14} />
            Arsitektur Alur Data Interaktif
          </span>
          <span className="font-code text-[11px] text-[#566A80]">Klik lapisan untuk detail</span>
        </div>

        <div
          aria-label="Lapisan arsitektur Data Warehouse"
          className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
          onKeyDown={handleLayerKeyDown}
          role="tablist"
        >
          {DATA_WAREHOUSE_LAYERS.map((layer, index) => {
            const isSelected = layer.id === selectedLayerId;
            return (
              <button
                aria-controls={`dwh-panel-${layer.id}`}
                aria-selected={isSelected}
                className={`rounded-lg border p-3 text-left touch-manipulation transition-colors duration-150 ${
                  isSelected
                    ? "border-[#0B6E8C] bg-[#F7F9FB] text-[#0F1A2B]"
                    : "border-[#CED8E3] bg-[#E2E9F0]/70 text-[#3F5268] hover:border-[#96AABF] hover:bg-[#F7F9FB]"
                }`}
                id={`dwh-tab-${layer.id}`}
                key={layer.id}
                onClick={() => setSelectedLayerId(layer.id)}
                ref={(el) => {
                  layerRefs.current[index] = el;
                }}
                role="tab"
                tabIndex={isSelected ? 0 : -1}
                type="button"
              >
                <span className="font-code block text-[11px] font-semibold text-[#0B6E8C]">
                  {layer.step}
                </span>
                <span className="mt-1 block text-xs font-semibold leading-snug">
                  {layer.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        aria-labelledby={`dwh-tab-${activeLayer.id}`}
        className="mt-4 rounded-lg border border-[#CED8E3] bg-[#F7F9FB] p-4"
        id={`dwh-panel-${activeLayer.id}`}
        role="tabpanel"
      >
        <p className="text-sm font-semibold text-[#0F1A2B]">{activeLayer.label}</p>
        <p className="mt-1 text-sm leading-relaxed text-[#3F5268]">{activeLayer.summary}</p>
        <p className="mt-2 text-xs font-medium text-[#0B6E8C]">Keluaran: {activeLayer.output}</p>
      </div>
    </div>
  );
}

export function WorksShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const spineRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const shouldReduceMotion = useReducedMotion();
  const activeProject = PROJECTS[activeIndex];

  const handleSpineKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let nextIdx = activeIndex;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIdx = (activeIndex + 1) % PROJECTS.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIdx = (activeIndex - 1 + PROJECTS.length) % PROJECTS.length;
    } else if (event.key === "Home") {
      nextIdx = 0;
    } else if (event.key === "End") {
      nextIdx = PROJECTS.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    setActiveIndex(nextIdx);
    spineRefs.current[nextIdx]?.focus();
  };

  return (
    <section
      aria-labelledby="karya-heading"
      className="mx-auto w-full max-w-[1320px] px-5 py-20 sm:px-8 md:px-12 md:py-28"
      id="karya"
    >
      <div className="flex flex-col gap-4 border-b border-[#CED8E3] pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2
            className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0F1A2B]"
            id="karya-heading"
          >
            Karya Pilihan
          </h2>
          <p className="mt-2 max-w-[56ch] text-base leading-relaxed text-[#3F5268]">
            Proyek nyata dari web full-stack, sistem rekomendasi berbasis matriks, hingga
            pemodelan data. Pilih arsip di bawah atau gunakan tombol panah keyboard.
          </p>
        </div>
        <span className="font-code text-xs text-[#566A80]">
          {PROJECTS.length} karya terverifikasi
        </span>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div
          aria-label="Daftar karya pilihan"
          className="flex flex-col gap-3 lg:col-span-4"
          onKeyDown={handleSpineKeyDown}
          role="tablist"
        >
          {PROJECTS.map((project, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                aria-controls={`panel-${project.id}`}
                aria-selected={isSelected}
                className={`group relative flex w-full flex-col rounded-xl border p-5 text-left touch-manipulation transition-[border-color,background-color,transform] duration-200 motion-reduce:transition-none ${
                  isSelected
                    ? "border-[#0B6E8C] bg-[#F7F9FB] shadow-[0_10px_28px_rgba(15,26,43,0.06)] lg:translate-x-1.5 motion-reduce:lg:translate-x-0"
                    : "border-[#CED8E3] bg-[#E2E9F0]/55 hover:border-[#96AABF] hover:bg-[#F7F9FB] lg:hover:translate-x-1 motion-reduce:lg:hover:translate-x-0"
                }`}
                id={`tab-${project.id}`}
                key={project.id}
                onClick={() => setActiveIndex(idx)}
                ref={(el) => {
                  spineRefs.current[idx] = el;
                }}
                role="tab"
                tabIndex={isSelected ? 0 : -1}
                type="button"
              >
                {isSelected ? (
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-y-4 left-0 w-[3px] rounded-r-full bg-[#0B6E8C]"
                    layoutId="activeProjectSpine"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 32 }
                    }
                  />
                ) : null}

                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-code text-xs font-semibold text-[#0B6E8C]">
                    {project.index}
                  </span>
                  <span className="font-code text-xs text-[#566A80]">{project.year}</span>
                </div>

                <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#0F1A2B]">
                  {project.title}
                </h3>

                <p className="mt-1 text-xs leading-relaxed text-[#3F5268]">{project.subtitle}</p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.categories.map((cat) => (
                    <span className="tag-chip" key={cat}>
                      {cat}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.article
              animate={{ opacity: 1, y: 0 }}
              aria-labelledby={`tab-${activeProject.id}`}
              className="surface-sheet overflow-hidden"
              exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -6 }}
              id={`panel-${activeProject.id}`}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
              key={activeProject.id}
              role="tabpanel"
              transition={{ duration: shouldReduceMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="border-b border-[#CED8E3] bg-[#E2E9F0]/60">
                {activeProject.visualType === "image" && activeProject.imageSrc ? (
                  <div className="group relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      alt={activeProject.imageAlt ?? activeProject.title}
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.018] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      height={activeProject.imageHeight ?? 800}
                      sizes="(max-width: 1024px) 100vw, 840px"
                      src={activeProject.imageSrc}
                      width={activeProject.imageWidth ?? 1280}
                    />
                  </div>
                ) : (
                  <DataWarehouseDiagram />
                )}
                <p className="border-t border-[#CED8E3] bg-[#F7F9FB] px-5 py-2.5 text-xs text-[#566A80]">
                  {activeProject.imageCaption}
                </p>
              </div>

              <div className="p-6 sm:p-7">
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#0F1A2B]">
                    {activeProject.title}
                  </h3>
                  <p className="mt-1.5 max-w-[62ch] text-sm leading-[1.68] text-[#3F5268] sm:text-base">
                    {activeProject.summary}
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-5 border-t border-[#CED8E3] pt-5 sm:grid-cols-2">
                  <div>
                    <h4 className="text-xs font-semibold text-[#0F1A2B]">Masalah yang Diselesaikan</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#3F5268]">
                      {activeProject.problem}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-[#0F1A2B]">Pendekatan &amp; Eksekusi</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#3F5268]">
                      {activeProject.approach}
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-lg border border-[#CED8E3] bg-[#EDF1F5]/75 p-4">
                  <p className="text-xs font-semibold text-[#0F1A2B]">Peran Aby</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#3F5268]">{activeProject.role}</p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5" translate="no">
                    {activeProject.stack.map((tech) => (
                      <span className="font-code tag-chip" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  {activeProject.links.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {activeProject.links.map((link) => (
                        <a
                          className="btn-secondary"
                          href={link.href}
                          key={link.href}
                          rel="noreferrer"
                          target="_blank"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight aria-hidden="true" size={15} />
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>

      <p className="mt-6 border-l-2 border-[#0B6E8C] pl-4 text-xs leading-relaxed text-[#566A80]">
        {HELD_WORK_NOTE}
      </p>
    </section>
  );
}
