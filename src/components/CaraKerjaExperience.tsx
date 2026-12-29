"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { DISCIPLINES, PROCESS_STEPS, VALUE_PRINCIPLES } from "@/data/profile";
import { handleRovingTabKeyDown } from "@/lib/useRovingTabs";
import { ScrollSculptureStage } from "./ScrollSculptureStage";
import { SculptureWorkbench } from "./SculptureWorkbench";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function CaraKerjaExperience() {
  const assemblyZoneRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);

  const [activeDiscipline, setActiveDiscipline] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeStep, setActiveStep] = useState(0);
  const [assemblyPct, setAssemblyPct] = useState(0);
  const [wireframe, setWireframe] = useState(false);
  const [paused, setPaused] = useState(false);

  const currentDisc = DISCIPLINES[activeDiscipline];

  useGSAP(
    () => {
      const zone = assemblyZoneRef.current;
      if (!zone) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.create({
          trigger: zone,
          start: "top top+=96",
          end: "bottom bottom-=100",
          scrub: true,
          onUpdate: (self) => {
            progressRef.current = self.progress;
            setAssemblyPct(Math.round(self.progress * 100));
            const idx = Math.min(
              PROCESS_STEPS.length - 1,
              Math.floor(self.progress * PROCESS_STEPS.length)
            );
            setActiveStep((prev) => (prev !== idx ? idx : prev));
          },
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        progressRef.current = 1;
        setAssemblyPct(100);
      });

      return () => mm.revert();
    },
    { scope: assemblyZoneRef }
  );

  const selectAssemblyStep = (idx: number) => {
    const nextProgress = idx / Math.max(1, PROCESS_STEPS.length - 1);
    setActiveStep(idx);
    progressRef.current = nextProgress;
    setAssemblyPct(Math.round(nextProgress * 100));
  };

  return (
    <div className="bg-[var(--color-linen)] pb-20 pt-28 sm:pt-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <header className="max-w-3xl">
          <p className="inline-flex items-center gap-2 font-code text-xs uppercase tracking-[0.16em] text-[var(--color-teal)]">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--color-coral)]" />
            <span>03 · /cara-kerja · Bidang Ditekuni, Prinsip &amp; Proses 3D</span>
          </p>
          <h1 className="font-display mt-3 text-[clamp(2.25rem,6vw,4.5rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-[var(--color-espresso)]">
            Cara Berpikir di Balik Setiap Layar &amp; Baris Kode.
          </h1>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            Bukan daftar paket jasa atau tabel harga — halaman ini menjelaskan empat bidang yang
            saya tekuni, standar kerja sehari-hari, serta bagaimana sebuah gagasan dirakit tahap
            demi tahap sampai tuntas.
          </p>
        </header>

        {/* 4 Disciplines Interactive Workbench */}
        <section aria-labelledby="disciplines-heading" className="mt-14">
          <h2
            className="font-code text-xs uppercase tracking-[0.14em] text-[var(--color-teal)]"
            id="disciplines-heading"
          >
            Empat Bidang yang Ditekuni
          </h2>

          <div
            aria-label="Pilihan empat bidang keahlian"
            className="mt-4 flex flex-wrap gap-2.5"
            role="tablist"
          >
            {DISCIPLINES.map((disc, idx) => {
              const selected = idx === activeDiscipline;
              return (
                <button
                  key={disc.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  aria-controls={`disc-panel-${disc.id}`}
                  aria-selected={selected}
                  className={`min-h-[46px] rounded-full border px-5 text-sm font-semibold transition-colors ${
                    selected
                      ? "border-[var(--color-espresso)] bg-[var(--color-espresso)] text-[var(--color-linen)]"
                      : "border-[var(--border-subtle)] bg-[var(--color-sand)] text-[var(--color-espresso)] hover:border-[var(--color-teal)]"
                  }`}
                  id={`disc-tab-${disc.id}`}
                  role="tab"
                  tabIndex={selected ? 0 : -1}
                  type="button"
                  onClick={() => setActiveDiscipline(idx)}
                  onKeyDown={(e) =>
                    handleRovingTabKeyDown(e, idx, DISCIPLINES.length, tabRefs, setActiveDiscipline)
                  }
                >
                  {disc.name}
                </button>
              );
            })}
          </div>

          <div
            aria-labelledby={`disc-tab-${currentDisc.id}`}
            className="surface-sand mt-5 grid gap-8 p-6 sm:p-9 lg:grid-cols-12"
            id={`disc-panel-${currentDisc.id}`}
            role="tabpanel"
          >
            <div className="min-w-0 lg:col-span-7">
              <span className="inline-flex items-center gap-2 font-code text-xs font-bold text-[var(--color-espresso)]">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--color-coral)]" />
                <span>
                  BIDANG 0{activeDiscipline + 1} · {currentDisc.name.toUpperCase()}
                </span>
              </span>
              <h3 className="font-display mt-2.5 text-2xl font-extrabold leading-tight text-[var(--color-espresso)] sm:text-3xl">
                {currentDisc.headline}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
                {currentDisc.focus}
              </p>
            </div>
            <div className="flex min-w-0 flex-col justify-between gap-5 border-t border-[var(--border-subtle)] pt-5 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
              <div>
                <h4 className="font-code text-xs uppercase tracking-[0.12em] text-[var(--color-teal)]">
                  Detail Kualitas yang Dijaga
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-espresso)]">
                  {currentDisc.craftDetail}
                </p>
              </div>
              <div>
                <h4 className="font-code text-xs uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  Perangkat &amp; Stack
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {currentDisc.tools.map((tool) => (
                    <span key={tool} className="tag-chip font-code !text-xs">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Scroll-Scrubbed 3D Blueprint Assembly Process (01 -> 04) */}
        <section
          aria-labelledby="process-3d-heading"
          className="surface-espresso mt-16 p-6 sm:p-10"
        >
          <div className="border-b border-[var(--border-on-dark)] pb-6">
            <p className="inline-flex items-center gap-2 font-code text-xs uppercase tracking-[0.16em] text-[var(--color-sand)]">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--color-coral)]" />
              <span>Proses Berkarya · 3D Blueprint Assembly</span>
            </p>
            <h2
              className="font-display mt-2.5 text-[clamp(1.9rem,4vw,3.1rem)] font-extrabold leading-[1.06] text-[var(--color-linen)]"
              id="process-3d-heading"
            >
              Dari Kerangka Masalah Menjadi Sistem Tuntas.
            </h2>
          </div>

          <div ref={assemblyZoneRef} className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* 3D Blueprint Stage first on mobile so tablet/phone visitors see assembly directly */}
            <div className="order-1 min-w-0 lg:sticky lg:top-24 lg:order-2 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[var(--border-on-dark)] bg-[rgba(246,243,236,0.04)]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-on-dark)] px-5 py-3">
                  <span className="font-code text-xs text-[var(--color-linen)]">
                    PERAKITAN 3D · {String(assemblyPct).padStart(2, "0")}%
                  </span>
                  <span className="font-code text-xs text-[var(--color-sand)]">
                    {PROCESS_STEPS[activeStep].stageLabel}
                  </span>
                </div>
                <div className="h-[320px] w-full sm:h-[400px]">
                  <ScrollSculptureStage
                    ariaLabel="Perakitan objek 3D delapan modul arsitektural yang menyatu mengikuti progres scroll"
                    mode="assembly"
                    paused={paused}
                    progressRef={progressRef}
                    wireframe={wireframe}
                  />
                </div>
                <div className="flex flex-wrap gap-2 border-t border-[var(--border-on-dark)] px-5 py-3">
                  {PROCESS_STEPS.map((st, idx) => (
                    <button
                      key={st.number}
                      className="btn-dark-ghost !px-3.5 !text-xs"
                      data-active={activeStep === idx}
                      type="button"
                      onClick={() => selectAssemblyStep(idx)}
                    >
                      <span className="font-code">Tahap {st.number}</span>
                    </button>
                  ))}
                </div>
                <SculptureWorkbench
                  helperText="Gulir atau pilih tahap 01–04 untuk merakit modul 3D"
                  paused={paused}
                  wireframe={wireframe}
                  onTogglePause={() => setPaused((p) => !p)}
                  onToggleWireframe={() => setWireframe((w) => !w)}
                />
              </div>
            </div>

            <div className="order-2 min-w-0 space-y-6 lg:order-1 lg:col-span-6">
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <article
                    key={step.number}
                    className={`rounded-2xl border p-6 transition-colors ${
                      isActive
                        ? "border-[var(--color-coral)] bg-[rgba(246,243,236,0.09)]"
                        : "border-[var(--border-on-dark)] bg-[rgba(246,243,236,0.03)]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-code text-xs font-bold text-[var(--color-sand)]">
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-[var(--color-coral)]"
                        />
                        <span>TAHAP {step.number}</span>
                      </span>
                      <span className="tag-chip-dark font-code">{step.stageLabel}</span>
                    </div>
                    <h3 className="font-display mt-2.5 text-2xl font-bold text-[var(--color-linen)]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
                      {step.summary}
                    </p>
                    <ul className="mt-4 space-y-2 border-t border-[var(--border-on-dark)] pt-3.5">
                      {step.checks.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--color-sand)]"
                        >
                          <Check
                            aria-hidden="true"
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-coral)]"
                            strokeWidth={1.75}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5 Value Principles in Architectural Editorial Bands */}
        <section aria-labelledby="principles-heading" className="mt-20">
          <p className="inline-flex items-center gap-2 font-code text-xs uppercase tracking-[0.14em] text-[var(--color-teal)]">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--color-coral)]" />
            <span>Nilai &amp; Etos Kerja</span>
          </p>
          <h2
            className="font-display mt-2.5 text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-[1.06] text-[var(--color-espresso)]"
            id="principles-heading"
          >
            Lima Hal yang Selalu Saya Pegang.
          </h2>

          <div className="mt-8 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {VALUE_PRINCIPLES.map((principle) => (
              <div
                key={principle.number}
                className="grid gap-3 py-6 md:grid-cols-12 md:items-baseline"
              >
                <span className="inline-flex items-center gap-2 font-code text-sm font-bold text-[var(--color-espresso)] md:col-span-1">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--color-coral)]" />
                  <span>{principle.number}</span>
                </span>
                <h3 className="font-display text-xl font-bold text-[var(--color-espresso)] md:col-span-5 sm:text-2xl">
                  {principle.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)] md:col-span-6">
                  {principle.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4">
          <Link className="btn-secondary" href="/karya">
            Kembali ke Karya Pilihan
          </Link>
          <Link className="btn-primary" href="/tentang">
            <span>Kenal Lebih Dekat &amp; Sertifikat</span>
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        </div>
      </div>
    </div>
  );
}
