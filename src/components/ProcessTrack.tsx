"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Check } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { PROCESS_STEPS } from "@/data/profile";

export function ProcessTrack() {
  const sectionRef = useRef<HTMLElement>(null);
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [selectedStep, setSelectedStep] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 60%"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const active = PROCESS_STEPS[selectedStep];

  const handleStepKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let nextIdx = selectedStep;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIdx = (selectedStep + 1) % PROCESS_STEPS.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIdx = (selectedStep - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length;
    } else if (event.key === "Home") {
      nextIdx = 0;
    } else if (event.key === "End") {
      nextIdx = PROCESS_STEPS.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    setSelectedStep(nextIdx);
    stepRefs.current[nextIdx]?.focus();
  };

  return (
    <section
      aria-labelledby="proses-heading"
      className="mx-auto w-full max-w-[1320px] px-5 py-20 sm:px-8 md:px-12 md:py-28"
      id="proses"
      ref={sectionRef}
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2
            className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0F1A2B]"
            id="proses-heading"
          >
            Proses Berkarya
          </h2>
          <p className="mt-2 max-w-[56ch] text-base leading-relaxed text-[#3F5268]">
            Urutan kerja 4 tahap dari merumuskan struktur masalah sampai audit visual sebelum
            proyek dibagikan.
          </p>
        </div>
        <span className="font-code text-xs text-[#566A80]">
          Tahap {active.number} dari 04
        </span>
      </div>

      {/* Scroll-linked kinetic rail (static full bar when reduced-motion is active) */}
      <div
        aria-hidden="true"
        className="relative mt-8 h-[2px] w-full overflow-hidden rounded-full bg-[#CED8E3]"
      >
        {shouldReduceMotion ? (
          <div className="h-full w-full bg-[#0B6E8C]/65" />
        ) : (
          <motion.div
            className="h-full origin-left bg-[#0B6E8C]"
            style={{ scaleX: smoothProgress }}
          />
        )}
      </div>

      <div
        aria-label="Tahapan proses berkarya"
        className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        onKeyDown={handleStepKeyDown}
        role="tablist"
      >
        {PROCESS_STEPS.map((step, index) => {
          const isSelected = index === selectedStep;
          return (
            <button
              aria-controls={`process-panel-${step.number}`}
              aria-selected={isSelected}
              className={`flex flex-col rounded-xl border p-5 text-left touch-manipulation transition-[border-color,background-color] duration-200 motion-reduce:transition-none ${
                isSelected
                  ? "border-[#0B6E8C] bg-[#F7F9FB] shadow-[0_8px_24px_rgba(15,26,43,0.06)]"
                  : "border-[#CED8E3] bg-[#F7F9FB]/55 hover:border-[#96AABF] hover:bg-[#F7F9FB]"
              }`}
              id={`process-tab-${step.number}`}
              key={step.number}
              onClick={() => setSelectedStep(index)}
              ref={(el) => {
                stepRefs.current[index] = el;
              }}
              role="tab"
              tabIndex={isSelected ? 0 : -1}
              type="button"
            >
              <span
                className={`font-code text-xs font-semibold ${
                  isSelected ? "text-[#0B6E8C]" : "text-[#566A80]"
                }`}
              >
                {step.number}
              </span>
              <h3 className="mt-2 font-display text-base font-bold leading-snug text-[#0F1A2B]">
                {step.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#3F5268]">{step.summary}</p>
            </button>
          );
        })}
      </div>

      <div className="mt-5">
        <AnimatePresence mode="wait">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            aria-labelledby={`process-tab-${active.number}`}
            className="surface-sheet p-6 sm:p-7"
            exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -4 }}
            id={`process-panel-${active.number}`}
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
            key={active.number}
            role="tabpanel"
            transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#CED8E3] pb-3">
              <h3 className="font-display text-lg font-bold text-[#0F1A2B]">
                Daftar Periksa Tahap {active.number} — {active.title}
              </h3>
              <span className="font-code text-xs text-[#0B6E8C]">Verifikasi kerja nyata</span>
            </div>
            <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
              {active.checks.map((check) => (
                <li
                  className="flex items-start gap-2.5 rounded-lg border border-[#CED8E3] bg-[#EDF1F5]/75 p-4 text-sm leading-relaxed text-[#3F5268]"
                  key={check}
                >
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-[#0B6E8C]"
                    size={16}
                  />
                  <span>{check}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
