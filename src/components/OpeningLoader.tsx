"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { IDENTITY } from "@/data/profile";
import { AsciiBridgeLoaderCanvas } from "./AsciiBridgeLoaderCanvas";
import { BrandLogo, useAssetAvailability } from "./BrandLogo";

const INTRO_STORAGE_KEY = "aby-intro-seen";
const TOKYO_EASE = [0.22, 1, 0.36, 1] as const;

export interface OpeningLoaderProps {
  hasLogoPng?: boolean;
}

export function OpeningLoader({ hasLogoPng }: OpeningLoaderProps) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const assets = useAssetAvailability();
  const resolvedHasLogo = hasLogoPng ?? assets.hasLogoPng;

  // Initialize to "idle" so SSR and initial hydration match 100% with zero flash
  const [status, setStatus] = useState<"idle" | "open">("idle");
  const [isReplay, setIsReplay] = useState(false);
  const [percent, setPercent] = useState(0);

  const progressRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const finishTimeoutRef = useRef<number | null>(null);

  const stopAnimation = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (finishTimeoutRef.current !== null) {
      window.clearTimeout(finishTimeoutRef.current);
      finishTimeoutRef.current = null;
    }
  }, []);

  const dismiss = useCallback(() => {
    stopAnimation();
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      // Ignore storage access errors in private contexts
    }
    setStatus("idle");
    setIsReplay(false);
  }, [stopAnimation]);

  const startRun = useCallback(
    (replay: boolean, reduced: boolean) => {
      stopAnimation();
      setIsReplay(replay);
      setStatus("open");
      progressRef.current = reduced ? 0.55 : 0;
      setPercent(reduced ? 100 : 0);

      if (reduced) {
        finishTimeoutRef.current = window.setTimeout(() => {
          dismiss();
        }, 1250);
        return;
      }

      const durationMs = replay ? 3200 : 2750;
      const startTime = performance.now();
      let lastReportedPct = -1;

      const tick = (now: number) => {
        const raw = Math.min(1, (now - startTime) / durationMs);
        // Smooth ease-in-out glide so runner accelerates across the sakura bridge and settles softly
        const eased =
          raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
        progressRef.current = eased;

        const pct = Math.min(100, Math.round(eased * 100));
        if (pct !== lastReportedPct) {
          lastReportedPct = pct;
          setPercent(pct);
        }

        if (raw < 1) {
          rafRef.current = window.requestAnimationFrame(tick);
        } else {
          rafRef.current = null;
          finishTimeoutRef.current = window.setTimeout(() => {
            dismiss();
          }, 220);
        }
      };

      rafRef.current = window.requestAnimationFrame(tick);
    },
    [dismiss, stopAnimation]
  );

  // Initial mount gating on "/" only
  useEffect(() => {
    if (pathname !== "/") {
      stopAnimation();
      setStatus("idle");
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(INTRO_STORAGE_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    if (reducedMotion || alreadySeen) {
      return;
    }

    startRun(false, false);
    return () => stopAnimation();
  }, [pathname, startRun, stopAnimation]);

  // Allow explicit replay via "Putar Intro" button in AsciiHero
  useEffect(() => {
    const onReplay = () => {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      startRun(true, reducedMotion);
    };

    window.addEventListener("aby:replay-intro", onReplay);
    return () => window.removeEventListener("aby:replay-intro", onReplay);
  }, [startRun]);

  // Escape key to dismiss immediately & prevent background page scroll while loader is open
  useEffect(() => {
    if (status !== "open") return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        dismiss();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [status, dismiss]);

  const noMotion = Boolean(prefersReduced);

  return (
    <AnimatePresence>
      {status === "open" && (
        <motion.div
          key="opening-loader"
          animate={
            noMotion
              ? { opacity: 1 }
              : { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }
          }
          aria-label="Animasi pembuka ASCII sakura dan jembatan kayu Portofolio Aby Amanullah"
          aria-modal="true"
          className="fixed inset-0 z-[120] flex flex-col justify-between bg-[#EBE7E2] px-4 py-4 text-[#252A08] sm:px-8 sm:py-6"
          exit={
            noMotion
              ? { opacity: 0, transition: { duration: 0.2 } }
              : {
                  opacity: 0,
                  clipPath: "inset(0% 0% 100% 0%)",
                  scale: 1.02,
                  transition: { duration: 0.68, ease: TOKYO_EASE },
                }
          }
          initial={
            noMotion
              ? { opacity: 1 }
              : { opacity: 0, clipPath: "inset(0% 0% 0% 0%)" }
          }
          role="dialog"
          transition={{ duration: 0.32, ease: TOKYO_EASE }}
        >
          {/* Top Architectural Bar */}
          <div className="mx-auto flex w-full max-w-[1260px] items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[rgba(37,42,8,0.16)] bg-[#F7F4EF] shadow-xs">
                <BrandLogo hasLogoPng={resolvedHasLogo} size={24} variant="dark" />
              </div>
              <div className="leading-tight">
                <p className="font-display text-sm font-extrabold tracking-[0.06em] text-[#252A08] sm:text-base">
                  ABY AMANULLAH
                </p>
                <p className="font-code text-[10px] font-semibold tracking-wider text-[#B33E64] uppercase">
                  {isReplay ? "Putar Ulang · ASCII Sakura Bridge" : "ASCII Sakura · Jembatan Sungai"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span
                aria-live="polite"
                className="font-code hidden rounded-full border border-[rgba(37,42,8,0.16)] bg-[#F7F4EF] px-3 py-1.5 text-xs font-bold tabular-nums text-[#252A08] sm:inline-block"
              >
                {String(percent).padStart(2, "0")}%
              </span>
              <button
                aria-label="Lewati intro pembuka"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[rgba(37,42,8,0.2)] bg-[#F7F4EF] px-3.5 text-xs font-semibold text-[#252A08] transition-colors hover:bg-[#252A08] hover:text-[#F7F4EF] active:scale-[0.97]"
                type="button"
                onClick={dismiss}
              >
                <span>Lewati</span>
                <X aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.85} />
              </button>
            </div>
          </div>

          {/* Centerpiece: Live 60fps Colored ASCII Sakura Tree + Wooden Bridge Runner + Flowing River */}
          <div className="mx-auto my-3 flex min-h-0 w-full max-w-[1260px] flex-1 items-center justify-center sm:my-4">
            <AsciiBridgeLoaderCanvas
              progressRef={progressRef}
              reducedMotion={noMotion}
            />
          </div>

          {/* Bottom Progress & Enter Strip */}
          <div className="mx-auto flex w-full max-w-[1260px] flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 flex-1 items-center gap-3 sm:max-w-[440px]">
              <div
                aria-hidden="true"
                className="h-1.5 flex-1 overflow-hidden rounded-full bg-[rgba(37,42,8,0.14)]"
              >
                <div
                  className="h-full origin-left rounded-full bg-gradient-to-r from-[#252A08] via-[#4C5720] to-[#B33E64] transition-transform duration-75 ease-out"
                  style={{ transform: `scaleX(${Math.max(0.02, percent / 100)})` }}
                />
              </div>
              <span className="font-code shrink-0 text-[11px] font-bold tabular-nums text-[#252A08] sm:hidden">
                {String(percent).padStart(2, "0")}%
              </span>
            </div>

            <p className="hidden text-xs font-medium text-[#4F533A] md:block">
              {IDENTITY.role} · {IDENTITY.city}
            </p>

            <button
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#252A08] px-5 text-xs font-semibold text-[#F7F4EF] transition-transform hover:scale-[1.02] hover:bg-[#3A4315] active:scale-[0.97]"
              type="button"
              onClick={dismiss}
            >
              <span>Masuk Portofolio</span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.85} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
