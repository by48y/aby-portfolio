"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { type ReactNode, useRef } from "react";

/** 1. Global fixed 3px spring-smoothed top scroll progress beam (hardware-accelerated scaleX) */
export function GlobalScrollBeam() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-70 h-[3px] origin-left bg-[var(--accent-pink)]"
      style={{ scaleX: prefersReduced ? 0 : smooth }}
    />
  );
}

/** 2. Opposite-direction kinetic split-word page header with scroll velocity skew */
export function KineticPageHeader({
  eyebrow,
  wordTop,
  wordBottom,
  subtitle,
  tags,
  children,
}: {
  eyebrow?: string;
  wordTop: string;
  wordBottom: string;
  subtitle?: string;
  tags?: readonly string[];
  children?: ReactNode;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress, scrollY } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const vel = useVelocity(scrollY);
  const smoothVel = useSpring(vel, { stiffness: 260, damping: 36 });
  const skewX = useTransform(smoothVel, [-1800, 0, 1800], [-5, 0, 5]);
  const topX = useTransform(scrollYProgress, [0, 1], [0, 95]);
  const botX = useTransform(scrollYProgress, [0, 1], [0, -95]);

  return (
    <header
      ref={ref}
      className="relative overflow-x-clip border-b border-[var(--border-subtle)] pb-8 pt-2 sm:pb-10"
    >
      {eyebrow && (
        <p className="font-code text-xs font-semibold tracking-wider text-[var(--accent-berry)]">
          {eyebrow}
        </p>
      )}

      <h1 className="sr-only">
        {wordTop} {wordBottom}
      </h1>

      <div aria-hidden="true" className="mt-2 select-none overflow-hidden py-1">
        <motion.div
          className="font-display text-[clamp(2.55rem,8vw,5.8rem)] font-extrabold leading-[0.9] tracking-[-0.045em] text-[var(--bg-olive)]"
          style={prefersReduced ? undefined : { x: topX, skewX }}
        >
          {wordTop}
        </motion.div>
        <motion.div
          className="font-display pl-[8%] text-[clamp(2.35rem,7.4vw,5.4rem)] font-extrabold leading-[0.92] tracking-[-0.045em] text-[var(--bg-olive-mid)] sm:pl-[14%]"
          style={prefersReduced ? undefined : { x: botX, skewX }}
        >
          {wordBottom}
        </motion.div>
      </div>

      {(subtitle || tags) && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          {subtitle && (
            <p className="max-w-[54ch] text-base text-[var(--ink-secondary)]">{subtitle}</p>
          )}
          {tags && (
            <div className="flex flex-wrap gap-1.5">
              {tags.map((t) => (
                <span key={t} className="tag-chip font-code !text-xs">
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      {children}
    </header>
  );
}

/** 3. Scroll-linked clipPath curtain unmask + inner scale & vertical parallax */
export function ParallaxCurtainFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 150, damping: 26 });
  const clipPath = useTransform(
    smooth,
    [0.02, 0.36],
    ["inset(10% 4% 10% 4% round 28px)", "inset(0% 0% 0% 0% round 20px)"]
  );
  const scale = useTransform(smooth, [0, 0.55, 1], [1.14, 1.02, 1]);
  const y = useTransform(smooth, [0, 1], [-18, 18]);

  return (
    <motion.div
      ref={ref}
      className={`overflow-hidden ${className}`}
      style={prefersReduced ? { borderRadius: 20 } : { clipPath }}
    >
      <motion.div
        className="h-full w-full"
        style={prefersReduced ? undefined : { scale, y }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/** 4. Scroll-linked 3D depth card + interactive cursor spotlight sheen & tilt (SSR-safe, never stuck invisible) */
export function DepthCard3D({
  children,
  className = "",
  wrapperClassName = "",
  dark = false,
}: {
  children: ReactNode;
  className?: string;
  wrapperClassName?: string;
  dark?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 170, damping: 26 });
  const scrollYShift = useTransform(smooth, [0, 1], [28, 0]);
  const scrollScale = useTransform(smooth, [0, 1], [0.95, 1]);
  const scrollRotX = useTransform(smooth, [0, 1], [7, 0]);

  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const hoverRx = useMotionValue(0);
  const hoverRy = useMotionValue(0);
  const smoothRx = useSpring(hoverRx, { stiffness: 280, damping: 26 });
  const smoothRy = useSpring(hoverRy, { stiffness: 280, damping: 26 });

  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${mouseX}% ${mouseY}%, ${
    dark ? "rgba(247, 244, 239, 0.11)" : "rgba(179, 62, 100, 0.08)"
  }, transparent 75%)`;

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    const py = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
    mouseX.set(px);
    mouseY.set(py);
    hoverRy.set(((px - 50) / 50) * 3.5);
    hoverRx.set(-((py - 50) / 50) * 3.5);
  };

  const onMouseLeave = () => {
    hoverRx.set(0);
    hoverRy.set(0);
  };

  return (
    <div className={`h-full ${wrapperClassName}`} style={{ perspective: "1000px" }}>
      <motion.div
        ref={ref}
        className={`group/depth relative overflow-hidden ${className}`}
        style={
          prefersReduced
            ? undefined
            : {
                y: scrollYShift,
                scale: scrollScale,
                rotateX: scrollRotX,
                transformStyle: "preserve-3d",
              }
        }
        onMouseLeave={onMouseLeave}
        onMouseMove={onMouseMove}
      >
        <motion.div
          className="relative h-full w-full"
          style={prefersReduced ? undefined : { rotateX: smoothRx, rotateY: smoothRy }}
        >
          {!prefersReduced && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-200 group-hover/depth:opacity-100"
              style={{ background: spotlight }}
            />
          )}
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}

/** 5. Dual-row opposing velocity-reactive horizontal scroll rail */
export function VelocityScrollRail({
  rowA,
  rowB,
  className = "",
}: {
  rowA: readonly string[];
  rowB: readonly string[];
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress, scrollY } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const vel = useVelocity(scrollY);
  const smoothVel = useSpring(vel, { stiffness: 260, damping: 36 });
  const skewX = useTransform(smoothVel, [-1800, 0, 1800], [-6, 0, 6]);
  const ax = useTransform(scrollYProgress, [0, 1], ["3%", "-25%"]);
  const bx = useTransform(scrollYProgress, [0, 1], ["-23%", "4%"]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-olive-deep)] py-4 text-[var(--bg-paper)] ${className}`}
    >
      <motion.div
        className="flex w-max items-center gap-8 whitespace-nowrap"
        style={prefersReduced ? undefined : { x: ax, skewX }}
      >
        {[...rowA, ...rowA].map((item, idx) => (
          <span key={`ra-${idx}`} className="inline-flex items-center gap-8">
            <span className="font-display text-lg font-bold tracking-tight sm:text-2xl">
              {item}
            </span>
            <span className="text-xs text-[var(--accent-pink)]">✦</span>
          </span>
        ))}
      </motion.div>
      <motion.div
        className="mt-2 flex w-max items-center gap-8 whitespace-nowrap text-[var(--ink-on-dark-muted)]"
        style={prefersReduced ? undefined : { x: bx, skewX }}
      >
        {[...rowB, ...rowB].map((item, idx) => (
          <span key={`rb-${idx}`} className="inline-flex items-center gap-8">
            <span className="font-code text-xs font-semibold tracking-wider sm:text-sm">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--bg-stone)] opacity-60" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/** 6. Multi-depth parallax floating botanical sakura & architectural reticle layer */
export function FloatingSakuraDepthField() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const ySlow = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const yMed = useTransform(scrollYProgress, [0, 1], [40, -240]);
  const yFast = useTransform(scrollYProgress, [0, 1], [-20, -320]);
  const rot = useTransform(scrollYProgress, [0, 1], [0, 95]);

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-55"
    >
      <motion.svg
        className="absolute left-[6%] top-[24%] h-7 w-7 text-[var(--accent-pink)]"
        fill="currentColor"
        style={{ y: ySlow, rotate: rot }}
        viewBox="0 0 24 24"
      >
        <ellipse cx="12" cy="12" opacity="0.48" rx="7" ry="3.5" transform="rotate(-25 12 12)" />
      </motion.svg>
      <motion.svg
        className="absolute right-[8%] top-[36%] h-6 w-6 text-[var(--bg-olive)]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        style={{ y: yMed, rotate: rot }}
        viewBox="0 0 24 24"
      >
        <path d="M12 4v16M4 12h16" opacity="0.28" />
      </motion.svg>
      <motion.svg
        className="absolute left-[88%] top-[68%] h-8 w-8 text-[var(--accent-pink)]"
        fill="currentColor"
        style={{ y: yFast, rotate: rot }}
        viewBox="0 0 24 24"
      >
        <ellipse cx="12" cy="12" opacity="0.4" rx="8" ry="3.8" transform="rotate(32 12 12)" />
      </motion.svg>
      <motion.svg
        className="absolute left-[11%] top-[74%] h-6 w-6 text-[var(--bg-olive-mid)]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        style={{ y: yMed }}
        viewBox="0 0 24 24"
      >
        <rect height="12" opacity="0.24" rx="2" width="12" x="6" y="6" />
      </motion.svg>
    </div>
  );
}
