"use client";

import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { MARQUEE_ITEMS } from "@/data/profile";

export function MarqueeRibbon() {
  const [paused, setPaused] = useState(false);

  return (
    <div
      aria-label="Sorotan bidang karya Aby Amanullah"
      className="marquee-shell relative z-20 overflow-hidden border-y border-[var(--border-strong)] bg-[var(--bg-olive-deep)] py-3.5 text-[var(--bg-paper)]"
      data-paused={paused}
    >
      <div className="marquee-track items-center gap-8">
        {[0, 1].map((dup) => (
          <div key={dup} aria-hidden={dup === 1} className="flex shrink-0 items-center gap-8 pr-8">
            {MARQUEE_ITEMS.map((item) => (
              <span key={`${dup}-${item}`} className="inline-flex items-center gap-8">
                <span className="font-display text-sm font-semibold tracking-wide sm:text-base">
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rotate-45 bg-[var(--accent-pink)]"
                />
              </span>
            ))}
          </div>
        ))}
      </div>

      {/* Accessible pause control (WCAG 2.2.2) */}
      <button
        aria-label={paused ? "Lanjutkan pita berjalan" : "Jeda pita berjalan"}
        className="absolute right-4 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-on-dark)] bg-[var(--bg-olive)] text-[var(--bg-paper)] transition-colors hover:border-[var(--bg-paper)]"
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
  );
}
