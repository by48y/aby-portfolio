"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { IDENTITY } from "@/data/profile";
import { BrandLogo, useAssetAvailability } from "./BrandLogo";

const INTRO_STORAGE_KEY = "aby-intro-seen";
const TOKYO_EASE = [0.16, 1, 0.3, 1] as const;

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
  const autoTimerRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (autoTimerRef.current !== null) {
      window.clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
  }, []);

  const dismiss = useCallback(() => {
    clearTimer();
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      // Ignore storage access errors in private contexts
    }
    setStatus("idle");
    setIsReplay(false);
  }, [clearTimer]);

  // Initial mount gating on "/" only
  useEffect(() => {
    if (pathname !== "/") {
      clearTimer();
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

    setIsReplay(false);
    setStatus("open");
    autoTimerRef.current = window.setTimeout(() => {
      dismiss();
    }, 1850);

    return () => clearTimer();
  }, [pathname, clearTimer, dismiss]);

  // Allow explicit replay via "Putar Intro" button in AsciiHero
  useEffect(() => {
    const onReplay = () => {
      clearTimer();
      setIsReplay(true);
      setStatus("open");
      autoTimerRef.current = window.setTimeout(() => {
        dismiss();
      }, 2100);
    };

    window.addEventListener("aby:replay-intro", onReplay);
    return () => window.removeEventListener("aby:replay-intro", onReplay);
  }, [clearTimer, dismiss]);

  // Escape key to dismiss immediately
  useEffect(() => {
    if (status !== "open") return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        dismiss();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [status, dismiss]);

  const noMotion = Boolean(prefersReduced);

  return (
    <AnimatePresence>
      {status === "open" && (
        <motion.div
          key="opening-loader"
          animate={{ opacity: 1 }}
          aria-label="Pembuka Portofolio Aby Amanullah"
          aria-modal="true"
          className="fixed inset-0 z-[120] flex flex-col justify-between bg-[#161905] px-5 py-6 text-[#F7F4EF] sm:px-10 sm:py-9"
          exit={
            noMotion
              ? { opacity: 0, transition: { duration: 0.15 } }
              : {
                  opacity: 0,
                  y: -14,
                  transition: { duration: 0.45, ease: TOKYO_EASE },
                }
          }
          initial={noMotion ? { opacity: 1 } : { opacity: 0 }}
          role="dialog"
          transition={{ duration: 0.25, ease: TOKYO_EASE }}
        >
          {/* Top Bar */}
          <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[rgba(247,244,239,0.16)] bg-[rgba(247,244,239,0.06)] px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-[rgba(247,244,239,0.82)]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[var(--accent-pink)]"
              />
              <span className="font-code uppercase">
                {isReplay ? "Putar Ulang Intro" : "Tokyo Ink · Pekanbaru"}
              </span>
            </div>

            <button
              aria-label="Lewati intro pembuka"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[rgba(247,244,239,0.22)] bg-[rgba(247,244,239,0.08)] px-4 text-xs font-semibold text-[#F7F4EF] transition-colors hover:bg-[#F7F4EF] hover:text-[#161905] active:scale-[0.975]"
              type="button"
              onClick={dismiss}
            >
              <span>Lewati</span>
              <X aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.8} />
            </button>
          </div>

          {/* Centerpiece: BrandLogo + Staggered Title + Progress Bar */}
          <div className="mx-auto flex w-full max-w-[640px] flex-col items-center text-center">
            <motion.div
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl border border-[rgba(247,244,239,0.2)] bg-[#252A08] shadow-[0_20px_48px_rgba(0,0,0,0.35)]"
              initial={noMotion ? false : { opacity: 0, scale: 0.9, y: 12 }}
              transition={{ duration: 0.42, ease: TOKYO_EASE }}
            >
              <BrandLogo hasLogoPng={resolvedHasLogo} size={52} variant="light" />
            </motion.div>

            <motion.p
              animate={{ opacity: 1, y: 0 }}
              className="font-display text-2xl font-bold tracking-[0.12em] text-[#F7F4EF] sm:text-4xl"
              initial={noMotion ? false : { opacity: 0, y: 12 }}
              transition={{ duration: 0.44, delay: 0.08, ease: TOKYO_EASE }}
            >
              ABY AMANULLAH
            </motion.p>

            <motion.p
              animate={{ opacity: 1, y: 0 }}
              className="mt-2 text-xs font-medium tracking-wide text-[rgba(247,244,239,0.78)] sm:text-sm"
              initial={noMotion ? false : { opacity: 0, y: 10 }}
              transition={{ duration: 0.42, delay: 0.16, ease: TOKYO_EASE }}
            >
              {IDENTITY.major} · PCR {IDENTITY.city}
            </motion.p>

            {/* Animated Progress Bar */}
            <div
              aria-hidden="true"
              className="mt-7 h-1.5 w-full max-w-[320px] overflow-hidden rounded-full bg-[rgba(247,244,239,0.16)]"
            >
              <motion.div
                animate={{ scaleX: 1 }}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#4C5720] via-[#F7F4EF] to-[#B33E64]"
                initial={noMotion ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: isReplay ? 1.9 : 1.65, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="mt-7"
              initial={noMotion ? false : { opacity: 0, y: 8 }}
              transition={{ duration: 0.38, delay: 0.24, ease: TOKYO_EASE }}
            >
              <button
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[rgba(247,244,239,0.28)] bg-[#F7F4EF] px-6 text-sm font-semibold text-[#161905] transition-transform hover:scale-[1.02] active:scale-[0.97]"
                type="button"
                onClick={dismiss}
              >
                <span>Masuk ke Portofolio</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.85} />
              </button>
            </motion.div>
          </div>

          {/* Bottom Hint */}
          <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between text-[11px] font-medium text-[rgba(247,244,239,0.62)]">
            <span>{IDENTITY.role}</span>
            <span className="font-code">ESC · Lewati</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
