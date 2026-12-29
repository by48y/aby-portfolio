"use client";

import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { MARQUEE_ITEMS } from "@/data/profile";

export function MarqueeRibbon() {
  const [paused, setPaused] = useState(false);

  return (
    <div
      aria-label="Sorotan teknologi dan keahlian Aby Amanullah"
      className="marquee-shell relative z-30 -my-4 overflow-hidden py-4"
      data-paused={paused}
    >
      <div className="relative -mx-4 -rotate-1 border-y border-[rgba(247,244,239,0.16)] bg-[var(--bg-olive-deep)] py-3.5 text-[var(--bg-paper)] shadow-[0_14px_34px_rgba(22,25,5,0.22)]">
        <div className="marquee-track items-center gap-8">
          {[0, 1].map((dup) => (
            <div key={dup} aria-hidden={dup === 1} className="flex shrink-0 items-center gap-8 pr-8">
              {MARQUEE_ITEMS.map((item) => (
                <span key={`${dup}-${item}`} className="inline-flex items-center gap-8">
                  <span className="font-display text-sm font-bold tracking-wide sm:text-base">
                    {item}
                  </span>
                  <span aria-hidden="true" className="text-xs text-[var(--accent-pink)]">
                    ✦
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>

        <button
          aria-label={paused ? "Lanjutkan pita berjalan" : "Jeda pita berjalan"}
          className="absolute right-6 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-on-dark)] bg-[var(--bg-olive)] text-[var(--bg-paper)] transition-colors hover:border-[var(--bg-paper)]"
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
