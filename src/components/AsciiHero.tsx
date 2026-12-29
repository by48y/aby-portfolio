"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, Pause, Play, RotateCcw, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { IDENTITY } from "@/data/profile";
import { SakuraAsciiBackdrop } from "./SakuraAsciiBackdrop";
import { GlobalScrollBeam } from "./ScrollChoreography";
import { Sculpted3DText } from "./Sculpted3DText";

export function AsciiHero() {
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [sceneryMode, setSceneryMode] = useState<"hybrid" | "pure-ascii">("hybrid");

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 150, damping: 26 });
  const titleY = useTransform(smoothScroll, [0, 1], [0, -76]);
  const titleScale = useTransform(smoothScroll, [0, 1], [1, 0.9]);
  const barY = useTransform(smoothScroll, [0, 1], [0, 36]);
  const barOpacity = useTransform(smoothScroll, [0, 0.8], [1, 0.2]);

  // Keyboard shortcut: press K to jump smoothly to #project
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (event.key.toLowerCase() === "k") {
        document.getElementById("project")?.scrollIntoView({ behavior: "smooth" });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="relative flex h-[100svh] min-h-[620px] max-h-[1040px] w-full flex-col justify-between overflow-hidden bg-[var(--bg-canvas)]"
      id="beranda"
    >
      <GlobalScrollBeam />

      <h1 className="sr-only" id="hero-heading">
        Portofolio {IDENTITY.name} — {IDENTITY.role}
      </h1>

      {/* Full-Bleed Tokyo Sakura Riverside Live ASCII + Scenic Backdrop */}
      <SakuraAsciiBackdrop mode={sceneryMode} paused={paused} />

      {/* Top spacer for floating Dynamic Island navbar */}
      <div aria-hidden="true" className="h-20 shrink-0" />

      {/* Centerpiece: Sculpted 3D "Portofolio" Three.js Typography hovering over sunlit Tokyo Sakura */}
      <motion.div
        className="relative z-10 flex flex-1 items-center justify-center px-3 sm:px-8"
        style={prefersReduced ? undefined : { y: titleY, scale: titleScale }}
      >
        <div className="h-[260px] w-full max-w-[1260px] sm:h-[380px] lg:h-[460px]">
          <Sculpted3DText
            ariaLabel="Tipografi 3D Portofolio milik Aby Amanullah di atas pemandangan Tokyo Sakura ASCII"
            paused={paused}
            text="Portofolio"
            variant="hero"
          />
        </div>
      </motion.div>

      {/* Ultra-clean unobtrusive bottom bar (zero clutter, zero noisy hero boxes) */}
      <motion.div
        className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-wrap items-center justify-between gap-3 px-5 pb-6 sm:px-8 sm:pb-8"
        style={prefersReduced ? undefined : { y: barY, opacity: barOpacity }}
      >
        <p className="rounded-full border border-[var(--border-subtle)] bg-[rgba(247,244,239,0.82)] px-4 py-2 text-xs font-semibold text-[var(--bg-olive)] backdrop-blur-md">
          {IDENTITY.name} · {IDENTITY.city}
        </p>

        <a
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[rgba(247,244,239,0.88)] px-4 text-xs font-semibold text-[var(--bg-olive)] backdrop-blur-md transition-colors hover:bg-[var(--bg-olive)] hover:text-[var(--bg-paper)]"
          href="#tentang"
        >
          <span>Kenali Aby</span>
          <ArrowDown aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
        </a>

        <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[rgba(247,244,239,0.82)] p-1 backdrop-blur-md">
          <button
            aria-label={paused ? "Lanjutkan animasi hero" : "Jeda animasi hero"}
            className="inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[11px] font-semibold text-[var(--bg-olive)] transition-colors hover:bg-[var(--bg-stone)]"
            type="button"
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? (
              <Play aria-hidden="true" className="h-3 w-3" strokeWidth={1.75} />
            ) : (
              <Pause aria-hidden="true" className="h-3 w-3" strokeWidth={1.75} />
            )}
            <span>{paused ? "Lanjut" : "Jeda"}</span>
          </button>
          <button
            aria-pressed={sceneryMode === "pure-ascii"}
            className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[11px] font-semibold transition-colors ${
              sceneryMode === "pure-ascii"
                ? "bg-[var(--bg-olive)] text-[var(--bg-paper)]"
                : "text-[var(--bg-olive)] hover:bg-[var(--bg-stone)]"
            }`}
            type="button"
            onClick={() => setSceneryMode((s) => (s === "hybrid" ? "pure-ascii" : "hybrid"))}
          >
            <Sparkles aria-hidden="true" className="h-3 w-3" strokeWidth={1.75} />
            <span>{sceneryMode === "pure-ascii" ? "Latar Sakura" : "ASCII Murni"}</span>
          </button>
          <button
            aria-label="Putar ulang animasi pembuka"
            className="inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[11px] font-semibold text-[var(--bg-olive)] transition-colors hover:bg-[var(--bg-stone)] active:scale-[0.97]"
            type="button"
            onClick={() => window.dispatchEvent(new Event("aby:replay-intro"))}
          >
            <RotateCcw aria-hidden="true" className="h-3 w-3" strokeWidth={1.75} />
            <span>Putar Intro</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
