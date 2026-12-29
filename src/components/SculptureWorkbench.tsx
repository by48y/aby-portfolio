"use client";

import { Box, Pause, Play, RotateCcw, Sliders } from "lucide-react";

export interface SculptureWorkbenchProps {
  paused: boolean;
  onTogglePause: () => void;
  wireframe?: boolean;
  onToggleWireframe?: () => void;
  explode?: {
    sliderId: string;
    label: string;
    valuePct: number;
    isManual: boolean;
    onChangePct: (pct: number) => void;
    onResetAuto: () => void;
  };
  helperText?: string;
}

export function SculptureWorkbench({
  paused,
  onTogglePause,
  wireframe,
  onToggleWireframe,
  explode,
  helperText,
}: SculptureWorkbenchProps) {
  return (
    <div className="border-t border-[var(--border-on-dark)] bg-[rgba(30,28,26,0.9)] px-5 py-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {explode ? (
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <label
                className="inline-flex items-center gap-1.5 font-code text-[var(--color-sand)]"
                htmlFor={explode.sliderId}
              >
                <Sliders
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[var(--color-coral)]"
                  strokeWidth={1.75}
                />
                <span>
                  {explode.label}: {explode.isManual ? `${explode.valuePct}%` : "Auto Scroll"}
                </span>
              </label>
              {explode.isManual && (
                <button
                  className="btn-dark-ghost !px-3 !text-xs"
                  type="button"
                  onClick={explode.onResetAuto}
                >
                  <RotateCcw aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                  <span>Ikuti Scroll</span>
                </button>
              )}
            </div>
            <input
              className="studio-slider mt-2.5"
              id={explode.sliderId}
              max={100}
              min={0}
              type="range"
              value={explode.valuePct}
              onChange={(e) => explode.onChangePct(Number(e.target.value))}
            />
          </div>
        ) : (
          <p className="font-code text-xs text-[var(--ink-on-dark-muted)]">
            {helperText ?? "Seret objek 3D untuk memutar sudut pandang"}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-2">
          {onToggleWireframe && (
            <button
              aria-pressed={wireframe}
              className="btn-dark-ghost"
              data-active={wireframe}
              type="button"
              onClick={onToggleWireframe}
            >
              <Box aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
              <span>Wireframe</span>
            </button>
          )}
          <button className="btn-dark-ghost" type="button" onClick={onTogglePause}>
            {paused ? (
              <Play aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            ) : (
              <Pause aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            )}
            <span>{paused ? "Lanjutkan" : "Jeda 3D"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
