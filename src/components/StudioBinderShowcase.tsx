"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, Briefcase, Check, Copy, Mail, MapPin, RotateCw } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  ACTIVE_AFFILIATIONS,
  CERTIFICATES,
  EDUCATION_AND_EXPERIENCE,
  IDENTITY,
  TECH_STACK_DESIGN_DATA,
  TECH_STACK_FRAMEWORKS,
  TECH_STACK_LANGUAGES,
} from "@/data/profile";
import { handleRovingTabKeyDown } from "@/lib/useRovingTabs";
import { AsciiPortraitDeskUnit } from "./AsciiPortraitDeskUnit";
import { BrandLogo } from "./BrandLogo";
import { RevealOnScroll, TactilePress } from "./MotionPrimitives";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { TechIcon } from "./TechIcons";

const FOLDER_TABS = [
  { id: "profil", label: "Profil", bg: "#F7F4EF", ink: "#252A08" },
  { id: "pendidikan", label: "Pendidikan", bg: "#D7DFC2", ink: "#252A08" },
  { id: "keahlian", label: "Keahlian", bg: "#E5DFD2", ink: "#252A08" },
  { id: "sertifikat", label: "Sertifikat", bg: "#252A08", ink: "#F7F4EF" },
] as const;

export function StudioBinderShowcase() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState(0);
  const [badgeFlipped, setBadgeFlipped] = useState(false);
  const [swingDeg, setSwingDeg] = useState(0);
  const [copied, setCopied] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const dragOriginX = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothDesk = useSpring(scrollYProgress, { stiffness: 145, damping: 26 });
  const bgScale = useTransform(smoothDesk, [0, 1], [1.09, 1]);
  const bgY = useTransform(smoothDesk, [0, 1], [-22, 22]);
  const folderY = useTransform(smoothDesk, [0, 1], [40, -24]);
  const folderRot = useTransform(smoothDesk, [0, 0.5, 1], [-2.2, -0.9, 0.6]);
  const badgeY = useTransform(smoothDesk, [0, 1], [-18, 30]);
  const badgeRot = useTransform(smoothDesk, [0, 0.5, 1], [2.2, 0, -1.8]);
  const asciiY = useTransform(smoothDesk, [0, 1], [48, -28]);
  const asciiRot = useTransform(smoothDesk, [0, 0.5, 1], [1.8, 0, -1.1]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Tentang Aby Amanullah di meja studio"
      className="relative overflow-hidden py-16 sm:py-24 lg:py-28"
      id="tentang"
    >
      {/* Bespoke Nano Banana Kyoto Minimalist Studio Desk Flat-Lay with subtle scroll parallax */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={prefersReduced ? undefined : { scale: bgScale, y: bgY }}
      >
        <Image
          alt=""
          className="object-cover object-center"
          fill
          sizes="100vw"
          src="/scenery/studio-desk-fhd.webp"
        />
      </motion.div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 88% 82% at 50% 50%, rgba(235, 231, 226, 0.14) 0%, rgba(22, 25, 5, 0.24) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-7">
          {/* LEFT (5 cols): Tactile 4-Tab Manila/Architectural Studio Folder with Paperclip */}
          <motion.div
            className="min-w-0 lg:col-span-5"
            style={prefersReduced ? undefined : { y: folderY, rotate: folderRot }}
          >
            <RevealOnScroll y={12}>
              <div
                aria-label="Tab folder profil Aby Amanullah"
                className="flex flex-wrap gap-1 pl-2"
                role="tablist"
              >
                {FOLDER_TABS.map((tab, idx) => {
                  const selected = activeTab === idx;
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      aria-controls={`desk-panel-${tab.id}`}
                      aria-selected={selected}
                      className={`min-h-[42px] rounded-t-[16px] border border-b-0 border-[var(--border-strong)] px-3.5 text-xs font-bold transition-transform sm:px-4 sm:text-sm ${
                        selected ? "translate-y-[1px] shadow-sm" : "opacity-85 hover:opacity-100"
                      }`}
                      id={`desk-tab-${tab.id}`}
                      role="tab"
                      style={{ backgroundColor: tab.bg, color: tab.ink }}
                      tabIndex={selected ? 0 : -1}
                      type="button"
                      onClick={() => setActiveTab(idx)}
                      onKeyDown={(e) =>
                        handleRovingTabKeyDown(e, idx, FOLDER_TABS.length, tabRefs, setActiveTab)
                      }
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div
                aria-labelledby={`desk-tab-${FOLDER_TABS[activeTab].id}`}
                className="relative flex min-h-[430px] flex-col justify-between rounded-b-[24px] rounded-tr-[24px] border border-[var(--border-strong)] bg-[var(--bg-paper)] p-6 shadow-[0_24px_52px_rgba(22,25,5,0.2)] sm:p-8"
                id={`desk-panel-${FOLDER_TABS[activeTab].id}`}
                role="tabpanel"
              >
                {/* Metallic Paperclip */}
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-5 right-6 h-12 w-7 text-[var(--bg-olive)] opacity-80"
                  fill="none"
                  viewBox="0 0 28 52"
                >
                  <path
                    d="M8 14v24a6 6 0 0 0 12 0V10a8 8 0 0 0-16 0v26a10 10 0 0 0 20 0V16"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2.4"
                  />
                </svg>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={FOLDER_TABS[activeTab].id}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                    initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                    transition={{ duration: 0.2 }}
                  >
                    {activeTab === 0 && (
                      <div>
                        <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--bg-olive)]">
                          {IDENTITY.name}
                        </h2>
                        <p className="mt-1 text-sm font-semibold text-[var(--accent-berry)]">
                          {IDENTITY.role}
                        </p>
                        <p className="mt-3.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                          Mahasiswa Teknik Informatika {IDENTITY.institution} ({IDENTITY.studyPeriod}).
                          Fokus pada website, dashboard data, UI/UX, dan motion interaktif.
                        </p>

                        {/* Clean 2-Row Info Strip (Location & Availability) */}
                        <div className="mt-5 space-y-3 border-y border-[var(--border-subtle)] py-4">
                          <div className="flex items-center gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-stone)] text-[var(--bg-olive)]">
                              <MapPin aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                            </span>
                            <div>
                              <p className="text-[11px] font-medium text-[var(--ink-muted)]">Lokasi</p>
                              <p className="text-sm font-semibold text-[var(--bg-olive)]">
                                {IDENTITY.city}, Riau
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-stone)] text-[var(--bg-olive)]">
                              <Briefcase aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                            </span>
                            <div>
                              <p className="text-[11px] font-medium text-[var(--ink-muted)]">Status</p>
                              <p className="text-sm font-semibold text-[var(--bg-olive)]">
                                Terbuka untuk proyek, riset &amp; magang
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* 3 Dark-Olive Direct Social Pills */}
                        <div className="mt-5 flex flex-wrap gap-2">
                          <TactilePress>
                            <a
                              className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[var(--bg-olive)] px-4 text-xs font-semibold text-[var(--bg-paper)] transition-colors hover:bg-[var(--bg-olive-mid)]"
                              href={IDENTITY.links.github}
                              rel="noreferrer"
                              target="_blank"
                            >
                              <GitHubIcon className="h-3.5 w-3.5" />
                              <span>GitHub</span>
                            </a>
                          </TactilePress>
                          <TactilePress>
                            <a
                              className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[var(--bg-olive)] px-4 text-xs font-semibold text-[var(--bg-paper)] transition-colors hover:bg-[var(--bg-olive-mid)]"
                              href={IDENTITY.links.linkedin}
                              rel="noreferrer"
                              target="_blank"
                            >
                              <LinkedInIcon className="h-3.5 w-3.5" />
                              <span>LinkedIn</span>
                            </a>
                          </TactilePress>
                          <TactilePress>
                            <a
                              className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[var(--bg-olive)] px-4 text-xs font-semibold text-[var(--bg-paper)] transition-colors hover:bg-[var(--bg-olive-mid)]"
                              href={IDENTITY.links.email}
                            >
                              <Mail aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
                              <span>Email</span>
                            </a>
                          </TactilePress>
                        </div>
                      </div>
                    )}

                    {activeTab === 1 && (
                      <div className="space-y-4">
                        <div>
                          <p className="font-code text-[11px] font-semibold text-[var(--bg-olive-mid)]">
                            AKTIF SEKARANG (2025–SEKARANG)
                          </p>
                          <div className="mt-2 divide-y divide-[var(--border-subtle)]">
                            {ACTIVE_AFFILIATIONS.map((item) => (
                              <div key={item.entity} className="py-2.5 first:pt-0 last:pb-0">
                                <div className="flex flex-wrap items-baseline justify-between gap-2">
                                  <h3 className="text-sm font-bold text-[var(--bg-olive)]">
                                    {item.entity}
                                  </h3>
                                  <span className="font-code text-[11px] text-[var(--ink-muted)]">
                                    {item.period}
                                  </span>
                                </div>
                                <p className="text-xs text-[var(--ink-secondary)]">{item.role}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="border-t border-[var(--border-subtle)] pt-3.5">
                          <p className="font-code text-[11px] font-semibold text-[var(--ink-muted)]">
                            RIWAYAT PENDIDIKAN &amp; PKL (BUKAN AFILIASI AKTIF)
                          </p>
                          <div className="mt-2 divide-y divide-[var(--border-subtle)]">
                            {EDUCATION_AND_EXPERIENCE.map((item) => (
                              <div key={item.entity} className="py-2.5 first:pt-0 last:pb-0">
                                <div className="flex flex-wrap items-baseline justify-between gap-2">
                                  <h3 className="text-sm font-bold text-[var(--bg-olive)]">
                                    {item.entity}
                                  </h3>
                                  <span className="font-code text-[11px] text-[var(--ink-muted)]">
                                    {item.period}
                                  </span>
                                </div>
                                <p className="text-xs text-[var(--ink-secondary)]">{item.role}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === 2 && (
                      <div className="space-y-4">
                        <div>
                          <p className="font-code text-[11px] font-semibold text-[var(--bg-olive-mid)]">
                            BAHASA PEMROGRAMAN
                          </p>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {TECH_STACK_LANGUAGES.map((lang) => (
                              <span
                                key={lang}
                                className="font-code inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1 text-xs font-semibold text-[var(--bg-olive)]"
                              >
                                <TechIcon className="h-3.5 w-3.5" name={lang} />
                                <span>{lang}</span>
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="border-t border-[var(--border-subtle)] pt-3.5">
                          <p className="font-code text-[11px] font-semibold text-[var(--bg-olive-mid)]">
                            FRAMEWORK &amp; WEB
                          </p>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {TECH_STACK_FRAMEWORKS.map((fw) => (
                              <span
                                key={fw}
                                className="font-code inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-olive)] px-3 py-1 text-xs font-semibold text-[var(--bg-paper)]"
                              >
                                <TechIcon className="h-3.5 w-3.5" name={fw} />
                                <span>{fw}</span>
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="border-t border-[var(--border-subtle)] pt-3.5">
                          <p className="font-code text-[11px] font-semibold text-[var(--bg-olive-mid)]">
                            DATA, UI/UX &amp; MOTION
                          </p>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {TECH_STACK_DESIGN_DATA.map((tool) => (
                              <span
                                key={tool}
                                className="font-code inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-stone)] px-3 py-1 text-xs font-semibold text-[var(--bg-olive)]"
                              >
                                <TechIcon className="h-3.5 w-3.5" name={tool} />
                                <span>{tool}</span>
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === 3 && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display text-lg font-bold text-[var(--bg-olive)]">
                            Sertifikat &amp; Pencapaian ({CERTIFICATES.length})
                          </h3>
                          <Link
                            className="font-code text-[11px] font-semibold text-[var(--accent-berry)] hover:underline"
                            href="/tentang#sertifikat"
                          >
                            Lihat semua →
                          </Link>
                        </div>
                        <div className="max-h-[330px] space-y-2.5 overflow-y-auto pr-1">
                          {CERTIFICATES.map((cert) => (
                            <div
                              key={cert.title}
                              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5"
                            >
                              <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <h4 className="text-xs font-bold text-[var(--bg-olive)] sm:text-sm">
                                  {cert.title}
                                </h4>
                                <span className="font-code text-[11px] text-[var(--bg-olive-mid)]">
                                  {cert.year}
                                </span>
                              </div>
                              <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                                <p className="text-xs font-medium text-[var(--ink-primary)]">
                                  {cert.organizer}
                                </p>
                                {cert.credentialUrl && (
                                  <a
                                    className="font-code text-[11px] font-semibold text-[var(--accent-berry)] hover:underline"
                                    href={cert.credentialUrl}
                                    rel="noopener noreferrer"
                                    target="_blank"
                                  >
                                    Credly ↗
                                  </a>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                  <span className="font-code text-[11px] text-[var(--ink-muted)]">
                    PERJALANAN, UKM &amp; KEPANITIAAN
                  </span>
                  <TactilePress>
                    <Link className="link-editorial !min-h-[38px] text-xs sm:text-sm" href="/tentang">
                      <span>Baca kisah lengkap &amp; arsip</span>
                      <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                    </Link>
                  </TactilePress>
                </div>
              </div>
            </RevealOnScroll>
          </motion.div>

          {/* CENTER (3 cols): Swinging & Click-to-Flip Dark-Olive Lanyard Studio ID Pass */}
          <motion.div
            className="flex flex-col items-center lg:col-span-3"
            style={prefersReduced ? undefined : { y: badgeY, rotate: badgeRot }}
          >
            <RevealOnScroll className="flex flex-col items-center" delay={0.08} y={14}>
              {/* Interactive Swing Pivot */}
              <div
                className="flex flex-col items-center transition-transform duration-300 ease-out"
                style={{
                  transformOrigin: "top center",
                  transform: `rotate(${swingDeg}deg)`,
                }}
                onPointerDown={(e) => {
                  dragOriginX.current = e.clientX;
                }}
                onPointerMove={(e) => {
                  if (dragOriginX.current === null || prefersReduced) return;
                  const dx = e.clientX - dragOriginX.current;
                  setSwingDeg(Math.max(-12, Math.min(12, -dx * 0.14)));
                }}
                onPointerUp={() => {
                  dragOriginX.current = null;
                  setSwingDeg(0);
                }}
                onPointerLeave={() => {
                  dragOriginX.current = null;
                  setSwingDeg(0);
                }}
              >
                {/* Woven Dark-Olive Lanyard Strap */}
                <div aria-hidden="true" className="flex flex-col items-center">
                  <div className="h-10 w-6 rounded-t-md bg-[var(--bg-olive-deep)] shadow-sm" />
                  <div className="-mt-1 h-4 w-9 rounded-md border-2 border-[var(--bg-olive)] bg-[var(--bg-paper)]" />
                </div>

                <div className="badge-scene -mt-1 w-[228px]">
                  <button
                    aria-label={
                      badgeFlipped
                        ? "Balik kartu identitas Aby ke sisi depan"
                        : "Balik kartu identitas Aby untuk melihat kontak cepat"
                    }
                    className="badge-card-3d block h-[304px] w-full text-left"
                    data-flipped={badgeFlipped}
                    type="button"
                    onClick={() => setBadgeFlipped((f) => !f)}
                  >
                    <div className="badge-face absolute inset-0 flex flex-col justify-between rounded-[20px] border border-[rgba(247,244,239,0.22)] bg-[var(--bg-olive-deep)] p-4 text-[var(--bg-paper)] shadow-[0_22px_44px_rgba(22,25,5,0.28)]">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <BrandLogo size={22} variant="light" />
                          <span className="font-code inline-flex items-center gap-1.5 rounded-full border border-[var(--border-on-dark)] px-2.5 py-0.5 text-[10px] font-semibold">
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full bg-[var(--accent-pink)]"
                            />
                            STUDIO ID
                          </span>
                        </div>
                        <RotateCw
                          aria-hidden="true"
                          className="h-3.5 w-3.5 text-[var(--ink-on-dark-muted)]"
                          strokeWidth={1.75}
                        />
                      </div>

                      <div className="relative mx-auto my-2 h-36 w-32 overflow-hidden rounded-xl border border-[var(--border-on-dark)] bg-[var(--bg-canvas)]">
                        <Image
                          alt="Potret kartun Aby Amanullah"
                          className="object-contain p-1"
                          fill
                          sizes="128px"
                          src="/hero/aby-portrait-clean.png"
                        />
                      </div>

                      <div className="text-center">
                        <p className="font-display text-lg font-bold leading-tight text-[var(--bg-paper)]">
                          {IDENTITY.name}
                        </p>
                        <p className="font-code mt-0.5 text-[11px] text-[var(--ink-on-dark-muted)]">
                          Teknik Informatika · PCR
                        </p>
                        <p className="mt-2 text-[10px] text-[var(--ink-on-dark-muted)] opacity-75">
                          Geser atau klik kartu
                        </p>
                      </div>
                    </div>

                    <div className="badge-face badge-face-back absolute inset-0 flex flex-col justify-between rounded-[20px] border-2 border-[var(--bg-olive)] bg-[var(--bg-paper)] p-5 text-[var(--bg-olive)] shadow-[0_22px_44px_rgba(22,25,5,0.22)]">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-code inline-block rounded-full bg-[var(--bg-olive)] px-3 py-1 text-[10px] font-semibold text-[var(--bg-paper)]">
                            PEKANBARU
                          </span>
                          <BrandLogo size={22} variant="dark" />
                        </div>
                        <p className="font-display mt-3 text-lg font-bold leading-snug">
                          Web, UI/UX, Dashboard Data &amp; Motion.
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                          Tanpa paket jasa — fokus pada kualitas arsitektur dan bukti karya.
                        </p>
                      </div>

                      <div className="space-y-2">
                        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-center">
                          <span className="font-code block truncate text-[11px] text-[var(--bg-olive)]">
                            {IDENTITY.email}
                          </span>
                        </div>
                        <p className="text-center text-[10px] text-[var(--ink-muted)]">
                          Klik untuk sisi depan
                        </p>
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              <TactilePress>
                <button
                  className="mt-3.5 inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[rgba(247,244,239,0.92)] px-4 text-xs font-semibold text-[var(--bg-olive)] shadow-sm backdrop-blur-sm transition-colors hover:bg-[var(--bg-olive)] hover:text-[var(--bg-paper)]"
                  type="button"
                  onClick={copyEmail}
                >
                  {copied ? (
                    <Check aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
                  ) : (
                    <Copy aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
                  )}
                  <span>{copied ? "Email tersalin" : "Salin email"}</span>
                </button>
              </TactilePress>

              {/* Minimal Masculine Studio Pins underneath the ID pass */}
              <div className="mt-4 flex items-center gap-2">
                {[
                  { label: "</> TS", rotate: "-3deg" },
                  { label: "SQL", rotate: "2deg" },
                  { label: "PCR · 25", rotate: "-1.5deg" },
                ].map((pin) => (
                  <span
                    key={pin.label}
                    className="font-code inline-block rounded-lg border border-[var(--border-strong)] bg-[rgba(247,244,239,0.9)] px-2.5 py-1 text-[10px] font-bold text-[var(--bg-olive)] shadow-sm"
                    style={{ transform: `rotate(${pin.rotate})` }}
                  >
                    {pin.label}
                  </span>
                ))}
              </div>
            </RevealOnScroll>
          </motion.div>

          {/* RIGHT (4 cols): Aby's Approved Live Interactive 3D ASCII Cartoon Portrait on the Desk */}
          <motion.div
            className="min-w-0 lg:col-span-4"
            style={prefersReduced ? undefined : { y: asciiY, rotate: asciiRot }}
          >
            <RevealOnScroll delay={0.12} y={14}>
              <AsciiPortraitDeskUnit />
            </RevealOnScroll>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
