"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ACTIVE_AFFILIATIONS, IDENTITY } from "@/data/profile";
import {
  DepthCard3D,
  FloatingSakuraDepthField,
  GlobalScrollBeam,
  VelocityScrollRail,
} from "./ScrollChoreography";

interface AboutScrollStoryProps {
  hasRainScenery?: boolean;
  hasServerScenery?: boolean;
  hasCampusScenery?: boolean;
  hasBridgeScenery?: boolean;
}

const RAIL_ROW_A = [
  "JUARA 2 CSF 2024",
  "BNSP SOFTWARE DEV",
  "2× CISCO CCNA",
  "SAMSUNG BATCH 6",
  "IDCAMP 2024",
];

const RAIL_ROW_B = [
  "NEXT.JS · TYPESCRIPT",
  "LARAVEL · PHP · SQL",
  "WEBGL2 · THREE.JS",
  "DATA WAREHOUSE",
  "UI/UX · FIGMA",
];

const CAMPUS_CARDS = [
  {
    code: "01 / KAMPUS",
    title: "Politeknik Caltex Riau",
    meta: "D4 Teknik Informatika · 2025–2029",
    fact: "Rekayasa web, basis data, IMK & grafika interaktif.",
    portrait: true,
  },
  {
    code: "02 / UKM",
    title: ACTIVE_AFFILIATIONS[1]?.entity ?? "UKM CTS",
    meta: "Divisi Mobile Programming · Aktif",
    fact: "Antarmuka & pengembangan aplikasi mobile lintas platform.",
    portrait: false,
  },
  {
    code: "03 / KEAMANAN",
    title: ACTIVE_AFFILIATIONS[2]?.entity ?? "UKM CSIRT PCR",
    meta: "Divisi Publikasi · Aktif",
    fact: "Komunikasi visual keamanan siber & mitigasi insiden.",
    portrait: false,
  },
  {
    code: "04 / PANITIA",
    title: "ISO PCR 2026",
    meta: "Fotografer & Tim Dokum · 1.044 Maba",
    fact: "Dokumentasi orientasi Silver Milestone (11–20 Agt 2026).",
    portrait: false,
  },
  {
    code: "05 / BEM PCR",
    title: "Sosialisasi PKM",
    meta: "Fotografer & Dokumentasi",
    fact: "Liputan sosialisasi PKM menuju PIMNAS bersama BEM PCR.",
    portrait: false,
  },
] as const;

export function AboutScrollStory({
  hasRainScenery = false,
  hasServerScenery = false,
  hasCampusScenery = false,
  hasBridgeScenery = false,
}: AboutScrollStoryProps) {
  const prefersReduced = useReducedMotion();

  const heroRef = useRef<HTMLDivElement>(null);
  const ch1Ref = useRef<HTMLElement>(null);
  const ch2Ref = useRef<HTMLElement>(null);
  const ch3Ref = useRef<HTMLElement>(null);
  const ch4Ref = useRef<HTMLElement>(null);

  const { scrollY } = useScroll();
  const scrollVel = useVelocity(scrollY);
  const smoothVel = useSpring(scrollVel, { stiffness: 260, damping: 36 });
  const velSkew = useTransform(smoothVel, [-1800, 0, 1800], [-6, 0, 6]);

  // Act 0 — Kinetic Split-Headline + Rotating Portrait Medallion
  const { scrollYProgress: heroP } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const topWordX = useTransform(heroP, [0, 1], [0, 145]);
  const botWordX = useTransform(heroP, [0, 1], [0, -145]);
  const heroScale = useTransform(heroP, [0, 1], [1, 1.08]);
  const medallionRotate = useTransform(heroP, [0, 1], [-6, 12]);
  const medallionScale = useTransform(heroP, [0, 1], [0.95, 1.12]);

  // Chapter 01 — SMKN 2 (Clip-Path Curtain + Zoom Parallax + Counter Caption + SVG Ruler)
  const { scrollYProgress: ch1P } = useScroll({
    target: ch1Ref,
    offset: ["start end", "end start"],
  });
  const ch1Smooth = useSpring(ch1P, { stiffness: 135, damping: 25 });
  const ch1Clip = useTransform(
    ch1Smooth,
    [0.04, 0.44],
    ["inset(18% 8% 18% 8% round 34px)", "inset(0% 0% 0% 0% round 24px)"]
  );
  const ch1ImgScale = useTransform(ch1Smooth, [0, 0.65, 1], [1.28, 1.05, 1]);
  const ch1ImgY = useTransform(ch1Smooth, [0, 1], [-44, 44]);
  const ch1NumY = useTransform(ch1Smooth, [0, 1], [86, -86]);
  const ch1CaptionY = useTransform(ch1Smooth, [0, 1], [54, -44]);
  const ch1TextX = useTransform(ch1Smooth, [0.05, 0.44], [64, 0]);
  const ch1Ruler = useTransform(ch1Smooth, [0.08, 0.62], [0, 1]);

  // Chapter 02 — Industri (Nano Banana Server Cinema + 3D Converging Cards + Fiber SVG)
  const { scrollYProgress: ch2P } = useScroll({
    target: ch2Ref,
    offset: ["start end", "end start"],
  });
  const ch2Smooth = useSpring(ch2P, { stiffness: 145, damping: 26 });
  const ch2BgScale = useTransform(ch2Smooth, [0, 1], [1.18, 1.0]);
  const ch2BgY = useTransform(ch2Smooth, [0, 1], [-36, 36]);
  const leftCardX = useTransform(ch2Smooth, [0.06, 0.44], [-72, 0]);
  const rightCardX = useTransform(ch2Smooth, [0.06, 0.44], [72, 0]);
  const leftRotY = useTransform(ch2Smooth, [0.06, 0.44], [14, 0]);
  const rightRotY = useTransform(ch2Smooth, [0.06, 0.44], [-14, 0]);
  const cardRotX = useTransform(ch2Smooth, [0.06, 0.44], [12, 0]);
  const connectorLength = useTransform(ch2Smooth, [0.14, 0.56], [0, 1]);

  // Chapter 03 — Sticky Horizontal Cinema Track + Parallaxing Nano Banana Campus Backdrop
  const { scrollYProgress: ch3P } = useScroll({
    target: ch3Ref,
    offset: ["start start", "end end"],
  });
  const ch3Smooth = useSpring(ch3P, { stiffness: 125, damping: 25 });
  const trackX = useTransform(ch3Smooth, [0, 1], ["2%", "-54%"]);
  const campusBgX = useTransform(ch3Smooth, [0, 1], ["0%", "-10%"]);
  const arcProgress = useTransform(ch3Smooth, [0, 1], [0.08, 1]);

  // Chapter 04 — Expanding 3D Kyoto Bridge Portal + Rising CTA
  const { scrollYProgress: ch4P } = useScroll({
    target: ch4Ref,
    offset: ["start end", "end start"],
  });
  const ch4Smooth = useSpring(ch4P, { stiffness: 135, damping: 25 });
  const portalScale = useTransform(ch4Smooth, [0.04, 0.46], [0.8, 1]);
  const portalRotX = useTransform(ch4Smooth, [0.04, 0.46], [10, 0]);
  const portalRadius = useTransform(ch4Smooth, [0.04, 0.46], [48, 24]);
  const bridgeImgY = useTransform(ch4Smooth, [0, 1], [-48, 48]);
  const bridgeTextY = useTransform(ch4Smooth, [0.08, 0.48], [52, 0]);

  return (
    <div className="relative">
      <GlobalScrollBeam />
      <FloatingSakuraDepthField />

      {/* ACT 0: Kinetic Split-Title Opening + Rotating Portrait Medallion */}
      <div
        ref={heroRef}
        className="relative z-10 overflow-x-clip border-b border-[var(--border-subtle)] pb-12 pt-4 sm:pb-16"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[var(--ink-muted)]">
          <span className="font-code">{IDENTITY.city}, Riau · PCR {IDENTITY.studyPeriod}</span>
          <span className="font-code text-[var(--accent-berry)]">SCROLL STORY · 01–04</span>
        </div>

        <h1 className="sr-only">Perjalanan {IDENTITY.name}</h1>

        <div className="relative mt-4 select-none overflow-hidden py-2">
          <div className="flex items-center justify-between gap-4">
            <motion.div
              aria-hidden="true"
              className="font-display text-[clamp(3.2rem,10.8vw,8.2rem)] font-extrabold leading-[0.86] tracking-[-0.045em] text-[var(--bg-olive)]"
              style={prefersReduced ? undefined : { x: topWordX, skewX: velSkew, scale: heroScale }}
            >
              ABY
            </motion.div>

            {/* Kinetic Floating Portrait Medallion */}
            <motion.div
              className="relative hidden h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-[var(--bg-olive)] bg-[var(--bg-paper)] shadow-lg sm:block lg:h-28 lg:w-28"
              style={
                prefersReduced
                  ? undefined
                  : { rotate: medallionRotate, scale: medallionScale }
              }
            >
              <Image
                alt="Potret Aby Amanullah"
                className="object-contain p-1.5"
                fill
                sizes="112px"
                src="/hero/aby-portrait-clean.png"
              />
            </motion.div>
          </div>

          <motion.div
            aria-hidden="true"
            className="font-display text-right text-[clamp(2.7rem,9.4vw,7.4rem)] font-extrabold leading-[0.88] tracking-[-0.045em] text-[var(--bg-olive-mid)]"
            style={prefersReduced ? undefined : { x: botWordX, skewX: velSkew }}
          >
            AMANULLAH
          </motion.div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-base font-semibold text-[var(--bg-olive)] sm:text-lg">
            {IDENTITY.role}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {["Juara 2 CSF 2024", "BNSP Software Dev", "2× Cisco CCNA"].map((tag) => (
              <span key={tag} className="tag-chip font-code !text-xs">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* CHAPTER 01: SMKN 2 Pekanbaru — Curtain Wipe + Zoom Parallax + Floating Glass Caption + Live Ruler */}
      <section
        ref={ch1Ref}
        aria-labelledby="story-ch1"
        className="relative z-10 overflow-x-clip py-16 sm:py-24"
      >
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="relative lg:col-span-7">
            <motion.span
              aria-hidden="true"
              className="font-display pointer-events-none absolute -left-4 -top-14 z-0 select-none text-[clamp(5.5rem,13vw,9.5rem)] font-extrabold leading-none text-[var(--bg-olive)] opacity-10"
              style={prefersReduced ? undefined : { y: ch1NumY }}
            >
              01
            </motion.span>

            <motion.div
              className="relative z-10 aspect-[4/3] w-full overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-stone)] shadow-[0_26px_54px_rgba(22,25,5,0.16)]"
              style={prefersReduced ? { borderRadius: 24 } : { clipPath: ch1Clip }}
            >
              <motion.div
                className="relative h-full w-full"
                style={prefersReduced ? undefined : { scale: ch1ImgScale, y: ch1ImgY }}
              >
                {hasRainScenery ? (
                  <Image
                    alt="Jendela hujan Pekanbaru tempat Aby memulai perjalanan pemrograman"
                    className="object-cover"
                    fill
                    sizes="(max-width: 1024px) 94vw, 660px"
                    src="/scenery/story-pekanbaru-rain.png"
                  />
                ) : (
                  <div className="h-full w-full bg-[var(--bg-olive-deep)]" />
                )}
              </motion.div>
            </motion.div>

            {/* Counter-Parallax Floating Studio Plate */}
            <motion.div
              className="relative z-20 -mt-7 ml-auto mr-3 max-w-[260px] rounded-2xl border border-[var(--border-strong)] bg-[rgba(247,244,239,0.92)] px-4 py-3 shadow-lg backdrop-blur-md"
              style={prefersReduced ? undefined : { y: ch1CaptionY }}
            >
              <p className="font-code text-[10px] font-bold text-[var(--accent-berry)]">
                PEKANBARU · FONDASI
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[var(--bg-olive)]">
                RPL SMKN 2 · Java, PHP &amp; Juara 2 CSF 2024
              </p>
            </motion.div>
          </div>

          <motion.div
            className="relative flex min-w-0 gap-4 lg:col-span-5"
            style={prefersReduced ? undefined : { x: ch1TextX }}
          >
            {/* Self-drawing SVG margin ruler */}
            <svg
              aria-hidden="true"
              className="hidden h-44 w-3 shrink-0 sm:block"
              fill="none"
              viewBox="0 0 12 176"
            >
              <line stroke="rgba(37,42,8,0.14)" strokeWidth="2" x1="6" x2="6" y1="6" y2="170" />
              <motion.path
                d="M6 6 V 170"
                stroke="#B33E64"
                strokeLinecap="round"
                strokeWidth="2.5"
                style={{ pathLength: prefersReduced ? 1 : ch1Ruler }}
              />
            </svg>

            <div className="min-w-0">
              <span className="font-code inline-flex items-center gap-2 rounded-full bg-[var(--bg-olive)] px-3.5 py-1 text-xs font-semibold text-[var(--bg-paper)]">
                <span>01</span>
                <span className="opacity-65">·</span>
                <span>SMKN 2 Pekanbaru (Lulus 2025)</span>
              </span>
              <h2
                className="font-display mt-4 text-[clamp(1.9rem,4.2vw,3rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[var(--bg-olive)]"
                id="story-ch1"
              >
                Mulai dari RPL.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                Pengembangan Perangkat Lunak dan Gim — fondasi Java, PHP, basis data, dan UI/UX
                dimulai di sini (riwayat pendidikan).
              </p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {["Java & OOP", "PHP & Web", "Figma UI/UX", "Juara 2 CSF 2024"].map((chip) => (
                  <span key={chip} className="tag-chip font-code !text-xs">
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* INTERLUDE: Dual Opposing Velocity Credential Rail */}
      <VelocityScrollRail className="relative z-10 -mx-5 sm:-mx-8" rowA={RAIL_ROW_A} rowB={RAIL_ROW_B} />

      {/* CHAPTER 02: 2024 Industri — Nano Banana Server Backdrop + 3D Converging Cards + Fiber SVG */}
      <section
        ref={ch2Ref}
        aria-labelledby="story-ch2"
        className="relative z-10 my-14 overflow-hidden rounded-[30px] border border-[var(--border-strong)] bg-[var(--bg-olive-deep)] p-6 text-[var(--bg-paper)] shadow-[0_26px_60px_rgba(22,25,5,0.22)] sm:p-10"
        style={{ perspective: "1150px" }}
      >
        {hasServerScenery && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 opacity-28"
            style={prefersReduced ? undefined : { scale: ch2BgScale, y: ch2BgY }}
          >
            <Image
              alt=""
              className="object-cover"
              fill
              sizes="(max-width: 1200px) 96vw, 1160px"
              src="/scenery/story-server-night.png"
            />
          </motion.div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(22,25,5,0.72) 0%, rgba(22,25,5,0.82) 100%)",
          }}
        />

        <div className="relative z-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-code text-xs font-semibold text-[var(--accent-blush)]">
                02 · PENGALAMAN LAPANGAN (RIWAYAT)
              </span>
              <h2
                className="font-display mt-1.5 text-[clamp(1.85rem,4.2vw,3rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[var(--bg-paper)]"
                id="story-ch2"
              >
                Ritme Industri: PTPN IV &amp; Telkom.
              </h2>
            </div>

            <svg
              aria-hidden="true"
              className="hidden h-9 w-56 lg:block"
              fill="none"
              viewBox="0 0 224 36"
            >
              <motion.path
                d="M8 18 C 66 2, 158 34, 216 18"
                stroke="#F7F4EF"
                strokeLinecap="round"
                strokeWidth="2.4"
                style={{ pathLength: prefersReduced ? 1 : connectorLength }}
              />
              <circle cx="8" cy="18" fill="#B33E64" r="4.5" />
              <circle cx="216" cy="18" fill="#F7F4EF" r="4.5" />
            </svg>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <motion.article
              className="rounded-3xl border border-[var(--border-on-dark)] bg-[rgba(22,25,5,0.78)] p-6 backdrop-blur-md sm:p-8"
              style={
                prefersReduced
                  ? undefined
                  : { x: leftCardX, rotateY: leftRotY, rotateX: cardRotX }
              }
            >
              <div className="flex items-center justify-between gap-2">
                <span className="tag-chip-dark font-code">Jul–Des 2024 · 6 bln</span>
                <span className="font-code text-xs font-semibold text-[var(--accent-blush)]">
                  Predikat Amat Baik
                </span>
              </div>
              <h3 className="font-display mt-4 text-2xl font-bold text-[var(--bg-paper)]">
                PTPN IV Regional 3
              </h3>
              <p className="mt-1 text-sm font-semibold text-[var(--bg-stone)]">
                PKL — Infrastruktur TI &amp; Bisnis Support
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
                Operasional jaringan, troubleshooting perangkat keras/lunak, serta dukungan digital
                harian.
              </p>
            </motion.article>

            <motion.article
              className="rounded-3xl border border-[var(--border-strong)] bg-[rgba(247,244,239,0.95)] p-6 text-[var(--bg-olive)] backdrop-blur-md sm:p-8"
              style={
                prefersReduced
                  ? undefined
                  : { x: rightCardX, rotateY: rightRotY, rotateX: cardRotX }
              }
            >
              <div className="flex items-center justify-between gap-2">
                <span className="tag-chip font-code">Riwayat Magang</span>
                <span className="font-code text-xs font-semibold text-[var(--bg-olive-mid)]">
                  Data &amp; Visualisasi
                </span>
              </div>
              <h3 className="font-display mt-4 text-2xl font-bold text-[var(--bg-olive)]">
                Telkom Sudirman &amp; Telkom Akses
              </h3>
              <p className="mt-1 text-sm font-semibold text-[var(--bg-olive-mid)]">
                Internship Data Analyst
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                Analisis dataset perusahaan dan visualisasi metrik ringkas untuk evaluasi tim.
              </p>
            </motion.article>
          </div>
        </div>
      </section>

      {/* CHAPTER 03: Sticky Horizontal Cinema Track + Nano Banana Campus Parallax Backdrop */}
      <section
        ref={ch3Ref}
        aria-labelledby="story-ch3"
        className="relative z-10 py-10 lg:h-[235vh] lg:py-0"
      >
        <div className="relative overflow-hidden rounded-[30px] border border-[var(--border-subtle)] bg-[var(--bg-paper)] p-6 sm:p-8 lg:sticky lg:top-24 lg:flex lg:h-[calc(100svh-7rem)] lg:flex-col lg:justify-center">
          {hasCampusScenery && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-y-4 -left-4 -right-24 z-0 opacity-24"
              style={prefersReduced ? undefined : { x: campusBgX }}
            >
              <Image
                alt=""
                className="object-cover"
                fill
                sizes="100vw"
                src="/scenery/story-pcr-campus.png"
              />
            </motion.div>
          )}

          <div className="relative z-10">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="font-code text-xs font-semibold text-[var(--accent-berry)]">
                  03 · AKTIF SEKARANG (2025–2029)
                </span>
                <h2
                  className="font-display mt-1.5 text-[clamp(1.85rem,4.2vw,3rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[var(--bg-olive)]"
                  id="story-ch3"
                >
                  PCR, UKM &amp; Kepanitiaan.
                </h2>
              </div>

              <div className="hidden items-center gap-2.5 lg:flex">
                <span className="font-code text-[11px] font-semibold text-[var(--ink-muted)]">
                  SCROLL HORIZONTAL →
                </span>
                <svg aria-hidden="true" className="h-10 w-10 -rotate-90" viewBox="0 0 36 36">
                  <circle
                    cx="18"
                    cy="18"
                    fill="none"
                    r="14"
                    stroke="rgba(37,42,8,0.16)"
                    strokeWidth="2.5"
                  />
                  <motion.circle
                    cx="18"
                    cy="18"
                    fill="none"
                    r="14"
                    stroke="#B33E64"
                    strokeLinecap="round"
                    strokeWidth="2.8"
                    style={{ pathLength: prefersReduced ? 1 : arcProgress }}
                  />
                </svg>
              </div>
            </div>

            {/* Desktop Horizontal Scroll Filmstrip */}
            <div className="mt-7 hidden lg:block">
              <motion.div
                className="flex w-max gap-5"
                style={prefersReduced ? undefined : { x: trackX }}
              >
                {CAMPUS_CARDS.map((card) => (
                  <DepthCard3D
                    key={card.title}
                    className={`w-[325px] shrink-0 rounded-[24px] border ${
                      card.portrait
                        ? "border-[var(--bg-olive)] bg-[var(--bg-olive-deep)] text-[var(--bg-paper)]"
                        : "border-[var(--border-strong)] bg-[rgba(247,244,239,0.94)] text-[var(--bg-olive)] backdrop-blur-sm"
                    }`}
                    dark={card.portrait}
                  >
                    <article className="flex h-full flex-col justify-between p-6">
                      <div>
                        <span
                          className={`font-code text-[11px] font-semibold ${
                            card.portrait
                              ? "text-[var(--ink-on-dark-muted)]"
                              : "text-[var(--bg-olive-mid)]"
                          }`}
                        >
                          {card.code}
                        </span>

                        {card.portrait && (
                          <div className="relative mx-auto my-4 h-36 w-32 overflow-hidden rounded-2xl border border-[var(--border-on-dark)] bg-[var(--bg-canvas)]">
                            <Image
                              alt="Potret kartun Aby Amanullah"
                              className="object-contain p-1.5"
                              fill
                              sizes="128px"
                              src="/hero/aby-portrait-clean.png"
                            />
                          </div>
                        )}

                        <h3 className="font-display mt-3 text-xl font-bold leading-snug">
                          {card.title}
                        </h3>
                        <p
                          className={`font-code mt-1 text-xs font-semibold ${
                            card.portrait ? "text-[var(--bg-stone)]" : "text-[var(--accent-berry)]"
                          }`}
                        >
                          {card.meta}
                        </p>
                      </div>
                      <p
                        className={`mt-4 text-sm leading-relaxed ${
                          card.portrait
                            ? "text-[var(--ink-on-dark-muted)]"
                            : "text-[var(--ink-secondary)]"
                        }`}
                      >
                        {card.fact}
                      </p>
                    </article>
                  </DepthCard3D>
                ))}
              </motion.div>
            </div>

            {/* Mobile Grid */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:hidden">
              {CAMPUS_CARDS.map((card) => (
                <article
                  key={card.title}
                  className={`rounded-2xl border p-5 ${
                    card.portrait
                      ? "border-[var(--bg-olive)] bg-[var(--bg-olive-deep)] text-[var(--bg-paper)]"
                      : "border-[var(--border-subtle)] bg-[rgba(247,244,239,0.92)] text-[var(--bg-olive)]"
                  }`}
                >
                  <span className="font-code text-[11px] opacity-75">{card.code}</span>
                  <h3 className="font-display mt-1.5 text-lg font-bold">{card.title}</h3>
                  <p className="font-code mt-0.5 text-xs opacity-85">{card.meta}</p>
                  <p className="mt-2 text-sm opacity-80">{card.fact}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 04: 3D Expanding Kyoto Bridge Portal + Rising CTA */}
      <section
        ref={ch4Ref}
        aria-labelledby="story-ch4"
        className="relative z-10 overflow-x-clip py-12 sm:py-20"
        style={{ perspective: "1200px" }}
      >
        <motion.div
          className="relative overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-olive-deep)] shadow-[0_28px_64px_rgba(22,25,5,0.22)]"
          style={
            prefersReduced
              ? { borderRadius: 26 }
              : { scale: portalScale, rotateX: portalRotX, borderRadius: portalRadius }
          }
        >
          <div className="relative h-[390px] w-full sm:h-[470px]">
            <motion.div
              className="relative h-full w-full"
              style={prefersReduced ? undefined : { y: bridgeImgY, scale: 1.14 }}
            >
              {hasBridgeScenery ? (
                <Image
                  alt="Ilustrasi jembatan kayu kanal sakura bernuansa studio Kyoto"
                  className="object-cover"
                  fill
                  sizes="(max-width: 1200px) 96vw, 1120px"
                  src="/scenery/story-kyoto-bridge.png"
                />
              ) : (
                <div className="h-full w-full bg-[var(--bg-stone)]" />
              )}
            </motion.div>

            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(22,25,5,0.08) 0%, rgba(22,25,5,0.44) 56%, rgba(22,25,5,0.9) 100%)",
              }}
            />

            <motion.div
              className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-5 p-6 text-[var(--bg-paper)] sm:flex-row sm:items-end sm:p-10"
              style={prefersReduced ? undefined : { y: bridgeTextY }}
            >
              <div className="max-w-lg">
                <span className="font-code text-xs font-semibold text-[var(--bg-stone)]">
                  04 · FOKUS KARYA
                </span>
                <h2
                  className="font-display mt-1.5 text-[clamp(1.9rem,4.5vw,3.2rem)] font-bold leading-[1.02] tracking-[-0.03em]"
                  id="story-ch4"
                >
                  Kode, Data &amp; Visual.
                </h2>
                <p className="mt-2 text-sm text-[var(--ink-on-dark-muted)]">
                  Next.js, Laravel, Python, SQL, Figma &amp; 60fps WebGL dari Pekanbaru.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <Link
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[var(--bg-paper)] px-5 text-xs font-bold text-[var(--bg-olive-deep)] transition-transform hover:scale-[1.04]"
                  href="/karya"
                >
                  <span>13 Proyek</span>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                </Link>
                <Link
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--border-on-dark)] bg-[rgba(22,25,5,0.55)] px-5 text-xs font-bold text-[var(--bg-paper)] backdrop-blur-sm transition-colors hover:bg-[var(--bg-paper)] hover:text-[var(--bg-olive-deep)]"
                  href="/mainan"
                >
                  <span>Mini-Game</span>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
