"use client";

import { useRef, useState } from "react";
import { DATA_WAREHOUSE_LAYERS } from "@/data/profile";
import { PALETTE } from "@/lib/palette";
import { handleRovingTabKeyDown } from "@/lib/useRovingTabs";

export function DataWarehouseDiagram() {
  const [activeLayer, setActiveLayer] = useState<number>(2);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const current = DATA_WAREHOUSE_LAYERS[activeLayer];

  return (
    <div className="surface-olive overflow-hidden p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-on-dark)] pb-4">
        <div>
          <p className="font-display text-sm font-semibold text-[var(--bg-paper)]">
            Diagram Arsitektur Star Schema &amp; ETL
          </p>
          <p className="mt-1 text-xs text-[var(--ink-on-dark-muted)]">
            Pilih lapisan untuk membaca alur data nyata tanpa angka KPI buatan.
          </p>
        </div>
        <span className="tag-chip-dark">4 Lapisan</span>
      </div>

      <div
        aria-label="Tahapan arsitektur Data Warehouse"
        className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
        role="tablist"
      >
        {DATA_WAREHOUSE_LAYERS.map((layer, idx) => {
          const selected = idx === activeLayer;
          return (
            <button
              key={layer.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              aria-controls={`dwh-panel-${layer.id}`}
              aria-selected={selected}
              className={`flex min-h-[74px] flex-col justify-between rounded-xl border p-3.5 text-left transition-colors ${
                selected
                  ? "border-[var(--bg-paper)] bg-[var(--bg-paper)] text-[var(--bg-olive)]"
                  : "border-[var(--border-on-dark)] bg-[rgba(247,244,239,0.06)] text-[var(--bg-paper)] hover:border-[rgba(247,244,239,0.4)]"
              }`}
              id={`dwh-tab-${layer.id}`}
              role="tab"
              tabIndex={selected ? 0 : -1}
              type="button"
              onClick={() => setActiveLayer(idx)}
              onKeyDown={(e) =>
                handleRovingTabKeyDown(e, idx, DATA_WAREHOUSE_LAYERS.length, tabRefs, setActiveLayer)
              }
            >
              <span className="font-code text-xs opacity-75">Tahap {layer.step}</span>
              <span className="font-display mt-1 text-sm font-bold leading-snug">
                {layer.label}
              </span>
            </button>
          );
        })}
      </div>

      <div
        aria-labelledby={`dwh-tab-${current.id}`}
        className="mt-5 grid gap-5 rounded-2xl border border-[var(--border-on-dark)] bg-[rgba(247,244,239,0.05)] p-5 md:grid-cols-12"
        id={`dwh-panel-${current.id}`}
        role="tabpanel"
      >
        <div className="min-w-0 md:col-span-7">
          <span className="font-code text-xs text-[var(--ink-on-dark-muted)]">
            Lapisan {current.step} / 04
          </span>
          <h4 className="font-display mt-1 text-xl font-bold text-[var(--bg-paper)]">
            {current.label}
          </h4>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
            {current.summary}
          </p>
          <div className="mt-4 rounded-xl border border-[var(--border-on-dark)] bg-[rgba(76,87,32,0.34)] px-4 py-3">
            <span className="text-xs font-semibold text-[var(--bg-stone)]">
              Keluaran Lapisan
            </span>
            <p className="mt-1 text-sm font-medium text-[var(--bg-paper)]">{current.output}</p>
          </div>
        </div>

        <div className="flex items-center justify-center md:col-span-5">
          <svg
            aria-label="Skema bintang tabel fakta dan empat dimensi"
            className="h-44 w-full max-w-[260px]"
            fill="none"
            role="img"
            viewBox="0 0 260 180"
          >
            <line stroke={PALETTE.whitewash} strokeOpacity="0.45" strokeWidth="1.5" x1="130" x2="46" y1="90" y2="34" />
            <line stroke={PALETTE.whitewash} strokeOpacity="0.45" strokeWidth="1.5" x1="130" x2="214" y1="90" y2="34" />
            <line stroke={PALETTE.whitewash} strokeOpacity="0.45" strokeWidth="1.5" x1="130" x2="46" y1="90" y2="146" />
            <line stroke={PALETTE.whitewash} strokeOpacity="0.45" strokeWidth="1.5" x1="130" x2="214" y1="90" y2="146" />

            <rect
              fill={activeLayer === 0 ? PALETTE.stone : PALETTE.olive}
              height="34"
              rx="8"
              stroke={activeLayer === 0 ? PALETTE.sakura : PALETTE.whitewash}
              strokeWidth="1.6"
              width="76"
              x="8"
              y="17"
            />
            <text
              fill={activeLayer === 0 ? PALETTE.olive : PALETTE.paper}
              fontFamily="var(--font-mono), monospace"
              fontSize="10"
              fontWeight="600"
              textAnchor="middle"
              x="46"
              y="38"
            >
              DIM_WAKTU
            </text>

            <rect
              fill={activeLayer === 1 ? PALETTE.stone : PALETTE.olive}
              height="34"
              rx="8"
              stroke={activeLayer === 1 ? PALETTE.sakura : PALETTE.whitewash}
              strokeWidth="1.6"
              width="76"
              x="176"
              y="17"
            />
            <text
              fill={activeLayer === 1 ? PALETTE.olive : PALETTE.paper}
              fontFamily="var(--font-mono), monospace"
              fontSize="10"
              fontWeight="600"
              textAnchor="middle"
              x="214"
              y="38"
            >
              DIM_LOKASI
            </text>

            <rect
              fill={activeLayer === 2 ? PALETTE.paper : PALETTE.stone}
              height="44"
              rx="10"
              stroke={PALETTE.sakura}
              strokeWidth={activeLayer === 2 ? "2.2" : "1.4"}
              width="92"
              x="84"
              y="68"
            />
            <text
              fill={PALETTE.olive}
              fontFamily="var(--font-mono), monospace"
              fontSize="11"
              fontWeight="700"
              textAnchor="middle"
              x="130"
              y="94"
            >
              FACT_CORE
            </text>

            <rect
              fill={activeLayer === 3 ? PALETTE.stone : PALETTE.olive}
              height="34"
              rx="8"
              stroke={activeLayer === 3 ? PALETTE.sakura : PALETTE.whitewash}
              strokeWidth="1.6"
              width="76"
              x="8"
              y="129"
            />
            <text
              fill={activeLayer === 3 ? PALETTE.olive : PALETTE.paper}
              fontFamily="var(--font-mono), monospace"
              fontSize="10"
              fontWeight="600"
              textAnchor="middle"
              x="46"
              y="150"
            >
              DIM_PRODUK
            </text>

            <rect
              fill={activeLayer === 3 ? PALETTE.stone : PALETTE.olive}
              height="34"
              rx="8"
              stroke={activeLayer === 3 ? PALETTE.sakura : PALETTE.whitewash}
              strokeWidth="1.6"
              width="76"
              x="176"
              y="129"
            />
            <text
              fill={activeLayer === 3 ? PALETTE.olive : PALETTE.paper}
              fontFamily="var(--font-mono), monospace"
              fontSize="10"
              fontWeight="600"
              textAnchor="middle"
              x="214"
              y="150"
            >
              DIM_UNIT
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}
