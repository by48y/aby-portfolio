"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useRef, useState, type KeyboardEvent } from "react";
import { DISCIPLINES, VALUE_PRINCIPLES } from "@/data/profile";

export function ValuesAndWork() {
  const [activeDisciplineId, setActiveDisciplineId] = useState(DISCIPLINES[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const shouldReduceMotion = useReducedMotion();

  const currentDiscipline =
    DISCIPLINES.find((item) => item.id === activeDisciplineId) ?? DISCIPLINES[0];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const idx = DISCIPLINES.findIndex((item) => item.id === activeDisciplineId);
    let nextIdx = idx;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIdx = (idx + 1) % DISCIPLINES.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIdx = (idx - 1 + DISCIPLINES.length) % DISCIPLINES.length;
    } else if (event.key === "Home") {
      nextIdx = 0;
    } else if (event.key === "End") {
      nextIdx = DISCIPLINES.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    setActiveDisciplineId(DISCIPLINES[nextIdx].id);
    tabRefs.current[nextIdx]?.focus();
  };

  return (
    <section
      aria-labelledby="nilai-heading"
      className="border-y border-[#CED8E3] bg-[#F7F9FB]/85"
      id="nilai"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 py-20 sm:px-8 md:px-12 md:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <h2
              className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0F1A2B]"
              id="nilai-heading"
            >
              Nilai &amp; Cara Kerja
            </h2>
            <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-[#3F5268]">
              4 bidang yang ditekuni sehari-hari sebagai studio digital satu orang — berangkat
              dari ketertarikan membangun sistem yang rapi, bukan menjual paket jasa.
            </p>

            <div
              aria-label="Bidang yang ditekuni"
              className="mt-7 flex flex-wrap gap-2"
              onKeyDown={handleTabKeyDown}
              role="tablist"
            >
              {DISCIPLINES.map((item, idx) => {
                const isActive = item.id === activeDisciplineId;
                return (
                  <button
                    aria-controls={`discipline-panel-${item.id}`}
                    aria-selected={isActive}
                    className={`relative rounded-full border px-4 py-2 text-sm font-medium touch-manipulation transition-colors duration-150 ${
                      isActive
                        ? "border-[#0F1A2B] text-[#F7F9FB] hover:border-[#0B6E8C]"
                        : "border-[#CED8E3] bg-[#EDF1F5] text-[#3F5268] hover:border-[#96AABF] hover:text-[#0F1A2B]"
                    }`}
                    id={`discipline-tab-${item.id}`}
                    key={item.id}
                    onClick={() => setActiveDisciplineId(item.id)}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    role="tab"
                    tabIndex={isActive ? 0 : -1}
                    type="button"
                  >
                    {isActive ? (
                      <motion.span
                        aria-hidden="true"
                        className="absolute inset-0 -z-0 rounded-full bg-[#0F1A2B]"
                        layoutId="activeDisciplinePill"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 34 }
                        }
                      />
                    ) : null}
                    <span className="relative z-10">{item.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5">
              <AnimatePresence mode="wait">
                <motion.div
                  animate={{ opacity: 1, y: 0 }}
                  aria-labelledby={`discipline-tab-${currentDiscipline.id}`}
                  className="rounded-xl border border-[#CED8E3] bg-[#EDF1F5] p-6"
                  exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -5 }}
                  id={`discipline-panel-${currentDiscipline.id}`}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
                  key={currentDiscipline.id}
                  role="tabpanel"
                  transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h3 className="font-display text-xl font-bold leading-snug text-[#0F1A2B]">
                    {currentDiscipline.headline}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.68] text-[#3F5268]">
                    {currentDiscipline.focus}
                  </p>
                  <p className="mt-3 border-l-2 border-[#0B6E8C] pl-3.5 text-sm leading-relaxed text-[#0F1A2B]">
                    {currentDiscipline.craftDetail}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5" translate="no">
                    {currentDiscipline.tools.map((tool) => (
                      <span className="font-code tag-chip bg-[#F7F9FB]" key={tool}>
                        {tool}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pt-2">
            <h3 className="font-display text-lg font-bold text-[#0F1A2B]">
              Cara Aby Menjaga Kualitas Kerja
            </h3>
            <p className="mt-1.5 text-sm text-[#566A80]">
              Kebiasaan nyata yang diterapkan di tugas kuliah, proyek mandiri, dan kolaborasi
              organisasi kampus.
            </p>

            <ul className="mt-6 divide-y divide-[#CED8E3] border-y border-[#CED8E3]">
              {VALUE_PRINCIPLES.map((principle) => (
                <li
                  className="group py-4 transition-colors duration-150 hover:bg-[#EDF1F5]/70 sm:px-3"
                  key={principle.title}
                >
                  <h4 className="font-display text-base font-semibold text-[#0F1A2B] transition-colors duration-150 group-hover:text-[#0B6E8C]">
                    {principle.title}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-[#3F5268]">
                    {principle.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
