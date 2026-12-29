"use client";

import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { MARQUEE_ITEMS } from "@/data/profile";

export function MarqueeRibbon() {
  const [paused, setPaused] = useState(false);

  return (
    <div
      aria-label="Sorotan bidang karya Aby Amanullah"
      className="marquee-shell relative z-20 -my-3 overflow-hidden py-3"
      data-paused={paused}
    >
      <div className="relative -mx-4 -rotate-1 border-y border-[var(--bg-olive)] bg-[#B82180] py-3.5 text-[var(--bg-paper)] shadow-[0_10px_28px_rgba(49,54,7,0.12)]">
        <div className="marquee-track items-center gap-8">
          {[0, 1].map((dup) => (
            <div key={dup} aria-hidden={dup === 1} className="flex shrink-0 items-center gap-8 pr-8">
              {MARQUEE_ITEMS.map((item) => (
                <span key={`${dup}-${item}`} className="inline-flex items-center gap-8">
                  <span className="font-display text-base font-bold tracking-tight sm:text-lg">
                    {item}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rotate-45 bg-[var(--bg-paper)] opacity-80"
                  />
                </span>
              ))}
            </div>
          ))}
        </div>

        {/* Accessible pause control (WCAG 2.2.2) */}
        <button
          aria-label={paused ? "Lanjutkan pita berjalan" : "Jeda pita berjalan"}
          className="absolute right-6 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(247,244,239,0.5)] bg-[var(--bg-olive)] text-[var(--bg-paper)] transition-colors hover:bg-[var(--accent-berry)]"
          type="button"
          onClick={() => setPaused((p) => !p)}
        >
          {paused ? (
            <Play aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
          ) : (
            <Pause aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
          )}
        </button>
      </div>
    </div>
  );
}
