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

interface AboutScrollStoryProps {
  hasRainScenery?: boolean;
  hasBridgeScenery?: boolean;
}

const RAIL_ROW_A = [
  "JUARA 2 CSF 2024",
  "BNSP SOFTWARE DEV",
  "2× CISCO CCNA",
  "SAMSUNG BATCH 6",
  "IDCAMP 2024",
  "JUARA 2 CSF 2024",
  "BNSP SOFTWARE DEV",
];

const RAIL_ROW_B = [
  "NEXT.JS · TYPESCRIPT",
  "LARAVEL · PHP · SQL",
  "WEBGL2 · THREE.JS",
  "DATA WAREHOUSE",
  "UI/UX · FIGMA",
  "NEXT.JS · TYPESCRIPT",
  "LARAVEL · PHP · SQL",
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
    fact: "Merancang antarmuka dan pengembangan aplikasi mobile & logistik acara.",
    portrait: false,
  },
  {
    code: "03 / KEAMANAN",
    title: ACTIVE_AFFILIATIONS[2]?.entity ?? "UKM CSIRT PCR",
    meta: "Divisi Publikasi · Aktif",
    fact: "Komunikasi visual keamanan siber dan edukasi mitigasi insiden.",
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
    fact: "Liputan sosialisasi Program Kreativitas Mahasiswa menuju PIMNAS.",
    portrait: false,
  },
] as const;

export function AboutScrollStory({
  hasRainScenery = false,
  hasBridgeScenery = false,
}: AboutScrollStoryProps) {
  const prefersReduced = useReducedMotion();

  const rootRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const ch1Ref = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const ch2Ref = useRef<HTMLElement>(null);
  const ch3Ref = useRef<HTMLElement>(null);
  const ch4Ref = useRef<HTMLElement>(null);

  // Movement 1: Page-level spring scroll progress beam + velocity skew
  const { scrollYProgress: pageProgress, scrollY } = useScroll({
    target: rootRef,
    offset: ["start start", "end end"],
  });
  const smoothBeam = useSpring(pageProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });
  const scrollVel = useVelocity(scrollY);
  const smoothVel = useSpring(scrollVel, { stiffness: 260, damping: 36 });
  const velSkew = useTransform(smoothVel, [-1800, 0, 1800], [-6, 0, 6]);

  // Movement 2: Opposite-direction kinetic split-headline parallax
  const { scrollYProgress: heroP } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const topWordX = useTransform(heroP, [0, 1], [0, 120]);
  const botWordX = useTransform(heroP, [0, 1], [0, -120]);
  const heroScale = useTransform(heroP, [0, 1], [1, 1.07]);

  // Movement 3 (Chapter 01 - SMKN 2): clipPath curtain wipe + inner zoom parallax + floating numeral
  const { scrollYProgress: ch1P } = useScroll({
    target: ch1Ref,
    offset: ["start end", "end start"],
  });
  const ch1Smooth = useSpring(ch1P, { stiffness: 140, damping: 26 });
  const ch1Clip = useTransform(
    ch1Smooth,
    [0.05, 0.45],
    ["inset(16% 7% 16% 7% round 32px)", "inset(0% 0% 0% 0% round 24px)"]
  );
  const ch1ImgScale = useTransform(ch1Smooth, [0, 0.65, 1], [1.24, 1.04, 1.0]);
  const ch1ImgY = useTransform(ch1Smooth, [0, 1], [-38, 38]);
  const ch1NumY = useTransform(ch1Smooth, [0, 1], [72, -72]);
  const ch1TextX = useTransform(ch1Smooth, [0.05, 0.45], [52, 0]);

  // Movement 4: Dual opposite kinetic credential rails driven directly by vertical scroll
  const { scrollYProgress: railP } = useScroll({
    target: railRef,
    offset: ["start end", "end start"],
  });
  const railAX = useTransform(railP, [0, 1], ["2%", "-24%"]);
  const railBX = useTransform(railP, [0, 1], ["-22%", "4%"]);

  // Movement 5 (Chapter 02 - Industri): 3D tilt convergence + live SVG pathLength connector
  const { scrollYProgress: ch2P } = useScroll({
    target: ch2Ref,
    offset: ["start end", "end start"],
  });
  const ch2Smooth = useSpring(ch2P, { stiffness: 150, damping: 28 });
  const leftCardX = useTransform(ch2Smooth, [0.08, 0.46], [-56, 0]);
  const rightCardX = useTransform(ch2Smooth, [0.08, 0.46], [56, 0]);
  const cardRotateX = useTransform(ch2Smooth, [0.08, 0.46], [14, 0]);
  const cardScale = useTransform(ch2Smooth, [0.08, 0.46], [0.92, 1]);
  const connectorLength = useTransform(ch2Smooth, [0.16, 0.56], [0, 1]);

  // Movement 6 (Chapter 03 - PCR & Komunitas): Sticky Horizontal Scroll Filmstrip + Circular Arc
  const { scrollYProgress: ch3P } = useScroll({
    target: ch3Ref,
    offset: ["start start", "end end"],
  });
  const ch3Smooth = useSpring(ch3P, { stiffness: 130, damping: 26 });
  const trackX = useTransform(ch3Smooth, [0, 1], ["0%", "-52%"]);
  const arcProgress = useTransform(ch3Smooth, [0, 1], [0.08, 1]);

  // Movement 7 (Chapter 04 - Kyoto Bridge Portal): Full-width scale expansion + rising headline
  const { scrollYProgress: ch4P } = useScroll({
    target: ch4Ref,
    offset: ["start end", "end start"],
  });
  const ch4Smooth = useSpring(ch4P, { stiffness: 140, damping: 26 });
  const portalScale = useTransform(ch4Smooth, [0.05, 0.48], [0.85, 1]);
  const portalRadius = useTransform(ch4Smooth, [0.05, 0.48], [44, 26]);
  const bridgeImgY = useTransform(ch4Smooth, [0, 1], [-42, 42]);
  const bridgeTextY = useTransform(ch4Smooth, [0.1, 0.5], [46, 0]);

  return (
    <div ref={rootRef} className="relative">
      {/* Movement 1: Top spring-smoothed scroll progress beam */}
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-70 h-[3px] origin-left bg-[var(--accent-pink)]"
        style={{ scaleX: prefersReduced ? 1 : smoothBeam }}
      />

      {/* Movement 2: Kinetic Split-Title Opening (Zero bio bloat) */}
      <div
        ref={heroRef}
        className="overflow-x-clip border-b border-[var(--border-subtle)] pb-12 pt-4 sm:pb-16"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[var(--ink-muted)]">
          <span className="font-code">{IDENTITY.city}, Riau · PCR {IDENTITY.studyPeriod}</span>
          <span className="font-code text-[var(--accent-berry)]">SCROLL STORY · 01–04</span>
        </div>

        <h1 className="sr-only">Perjalanan {IDENTITY.name}</h1>

        <div aria-hidden="true" className="mt-4 select-none overflow-hidden py-1">
          <motion.div
            className="font-display text-[clamp(3.1rem,10.5vw,7.8rem)] font-extrabold leading-[0.88] tracking-[-0.045em] text-[var(--bg-olive)]"
            style={prefersReduced ? undefined : { x: topWordX, skewX: velSkew, scale: heroScale }}
          >
            ABY
          </motion.div>
          <motion.div
            className="font-display text-right text-[clamp(2.7rem,9.2vw,7.2rem)] font-extrabold leading-[0.9] tracking-[-0.045em] text-[var(--bg-olive-mid)]"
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

      {/* Movement 3 — CHAPTER 01: SMKN 2 Pekanbaru (Clip-Path Curtain Wipe + Deep Image Parallax) */}
      <section
        ref={ch1Ref}
        aria-labelledby="story-ch1"
        className="relative overflow-x-clip py-16 sm:py-24"
      >
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="relative lg:col-span-7">
            {/* Counter-moving architectural numeral watermark */}
            <motion.span
              aria-hidden="true"
              className="font-display pointer-events-none absolute -left-3 -top-12 z-0 select-none text-[clamp(5rem,12vw,9rem)] font-extrabold leading-none text-[var(--bg-olive)] opacity-10"
              style={prefersReduced ? undefined : { y: ch1NumY }}
            >
              01
            </motion.span>

            <motion.div
              className="relative z-10 aspect-[4/3] w-full overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-stone)] shadow-[0_24px_48px_rgba(22,25,5,0.14)]"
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
          </div>

          <motion.div
            className="min-w-0 lg:col-span-5"
            style={prefersReduced ? undefined : { x: ch1TextX }}
          >
            <span className="font-code inline-flex items-center gap-2 rounded-full bg-[var(--bg-olive)] px-3.5 py-1 text-xs font-semibold text-[var(--bg-paper)]">
              <span>01</span>
              <span className="opacity-65">·</span>
              <span>SMKN 2 Pekanbaru (Lulus 2025)</span>
            </span>
            <h2
              className="font-display mt-4 text-[clamp(1.85rem,4vw,2.9rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[var(--bg-olive)]"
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
          </motion.div>
        </div>
      </section>

      {/* Movement 4: Dual Opposite Scroll-Linked Credential Rails */}
      <div
        ref={railRef}
        aria-hidden="true"
        className="-mx-5 overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-olive-deep)] py-4 text-[var(--bg-paper)] sm:-mx-8"
      >
        <motion.div
          className="flex w-max items-center gap-8 whitespace-nowrap"
          style={prefersReduced ? undefined : { x: railAX, skewX: velSkew }}
        >
          {RAIL_ROW_A.map((item, idx) => (
            <span key={`a-${idx}`} className="inline-flex items-center gap-8">
              <span className="font-display text-lg font-bold tracking-tight sm:text-2xl">
                {item}
              </span>
              <span className="text-xs text-[var(--accent-pink)]">✦</span>
            </span>
          ))}
        </motion.div>
        <motion.div
          className="mt-2 flex w-max items-center gap-8 whitespace-nowrap text-[var(--ink-on-dark-muted)]"
          style={prefersReduced ? undefined : { x: railBX, skewX: velSkew }}
        >
          {RAIL_ROW_B.map((item, idx) => (
            <span key={`b-${idx}`} className="inline-flex items-center gap-8">
              <span className="font-code text-xs font-semibold tracking-wider sm:text-sm">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--bg-stone)] opacity-60" />
            </span>
          ))}
        </motion.div>
      </div>

      {/* Movement 5 — CHAPTER 02: 2024 Industri (3D Perspective Convergence + SVG Drawing Connector) */}
      <section
        ref={ch2Ref}
        aria-labelledby="story-ch2"
        className="overflow-x-clip py-16 sm:py-24"
        style={{ perspective: "1100px" }}
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-code text-xs font-semibold text-[var(--accent-berry)]">
              02 · PENGALAMAN LAPANGAN (RIWAYAT)
            </span>
            <h2
              className="font-display mt-1.5 text-[clamp(1.85rem,4.2vw,3rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[var(--bg-olive)]"
              id="story-ch2"
            >
              Ritme Industri: PTPN IV &amp; Telkom.
            </h2>
          </div>

          {/* Live Scroll-Drawn SVG Connector */}
          <svg
            aria-hidden="true"
            className="hidden h-8 w-52 lg:block"
            fill="none"
            viewBox="0 0 208 32"
          >
            <motion.path
              d="M6 16 C 58 2, 150 30, 202 16"
              stroke="#252A08"
              strokeLinecap="round"
              strokeWidth="2.5"
              style={{ pathLength: prefersReduced ? 1 : connectorLength }}
            />
            <circle cx="6" cy="16" fill="#B33E64" r="4" />
            <circle cx="202" cy="16" fill="#252A08" r="4" />
          </svg>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <motion.article
            className="surface-olive p-6 sm:p-8"
            style={
              prefersReduced
                ? undefined
                : { x: leftCardX, rotateX: cardRotateX, scale: cardScale }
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
            className="surface-paper border-[var(--border-strong)] p-6 sm:p-8"
            style={
              prefersReduced
                ? undefined
                : { x: rightCardX, rotateX: cardRotateX, scale: cardScale }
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
              Analisis dataset perusahaan dan penyusunan visualisasi metrik ringkas untuk evaluasi
              tim.
            </p>
          </motion.article>
        </div>
      </section>

      {/* Movement 6 — CHAPTER 03: Sticky Horizontal Scroll Showcase Track (PCR & Komunitas Aktif) */}
      <section
        ref={ch3Ref}
        aria-labelledby="story-ch3"
        className="relative py-12 lg:h-[215vh] lg:py-0"
      >
        <div className="lg:sticky lg:top-24 lg:flex lg:h-[calc(100svh-7rem)] lg:flex-col lg:justify-center lg:overflow-hidden">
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

            {/* Live Circular SVG Scroll Progress Arc */}
            <div className="hidden items-center gap-2.5 lg:flex">
              <span className="font-code text-[11px] font-semibold text-[var(--ink-muted)]">
                GESER VERTIKAL →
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

          {/* Desktop Horizontal Scroll-Linked Filmstrip */}
          <div className="mt-7 hidden lg:block">
            <motion.div
              className="flex w-max gap-5"
              style={prefersReduced ? undefined : { x: trackX }}
            >
              {CAMPUS_CARDS.map((card) => (
                <article
                  key={card.title}
                  className={`flex w-[320px] shrink-0 flex-col justify-between rounded-[24px] border p-6 ${
                    card.portrait
                      ? "border-[var(--bg-olive)] bg-[var(--bg-olive-deep)] text-[var(--bg-paper)]"
                      : "border-[var(--border-strong)] bg-[var(--bg-paper)] text-[var(--bg-olive)]"
                  }`}
                >
                  <div>
                    <span
                      className={`font-code text-[11px] font-semibold ${
                        card.portrait ? "text-[var(--ink-on-dark-muted)]" : "text-[var(--bg-olive-mid)]"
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
                      card.portrait ? "text-[var(--ink-on-dark-muted)]" : "text-[var(--ink-secondary)]"
                    }`}
                  >
                    {card.fact}
                  </p>
                </article>
              ))}
            </motion.div>
          </div>

          {/* Mobile / Tablet Touch-Friendly Grid (< lg) */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:hidden">
            {CAMPUS_CARDS.map((card) => (
              <article
                key={card.title}
                className={`rounded-2xl border p-5 ${
                  card.portrait
                    ? "border-[var(--bg-olive)] bg-[var(--bg-olive-deep)] text-[var(--bg-paper)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-paper)] text-[var(--bg-olive)]"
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
      </section>

      {/* Movement 7 — CHAPTER 04: Expanding Full-Width Kyoto Bridge Portal + Rising CTA */}
      <section ref={ch4Ref} aria-labelledby="story-ch4" className="overflow-x-clip py-12 sm:py-20">
        <motion.div
          className="relative overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-olive-deep)] shadow-[0_26px_60px_rgba(22,25,5,0.2)]"
          style={
            prefersReduced
              ? { borderRadius: 26 }
              : { scale: portalScale, borderRadius: portalRadius }
          }
        >
          <div className="relative h-[380px] w-full sm:h-[460px]">
            <motion.div
              className="relative h-full w-full"
              style={prefersReduced ? undefined : { y: bridgeImgY, scale: 1.12 }}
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

            {/* Grounded bottom scrim for razor-sharp contrast */}
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(22,25,5,0.06) 0%, rgba(22,25,5,0.45) 56%, rgba(22,25,5,0.88) 100%)",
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
                  className="font-display mt-1.5 text-[clamp(1.9rem,4.5vw,3.1rem)] font-bold leading-[1.02] tracking-[-0.03em]"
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
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[var(--bg-paper)] px-5 text-xs font-bold text-[var(--bg-olive-deep)] transition-transform hover:scale-[1.03]"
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
