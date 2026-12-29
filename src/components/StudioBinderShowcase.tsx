"use client";

import { ArrowUpRight, Check, Copy, RotateCw } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  ACTIVE_AFFILIATIONS,
  CERTIFICATES,
  EDUCATION_AND_EXPERIENCE,
  IDENTITY,
  TECH_STACK_LANGUAGES,
  TECH_STACK_TOOLS,
} from "@/data/profile";
import { handleRovingTabKeyDown } from "@/lib/useRovingTabs";

const BINDER_TABS = [
  { id: "profil", label: "Profil", bg: "#ECE7DE", ink: "#252A08" },
  { id: "aktif", label: "Aktif PCR", bg: "#D8DEC3", ink: "#252A08" },
  { id: "riwayat", label: "Riwayat", bg: "#DFD9CE", ink: "#252A08" },
  { id: "sertifikat", label: "Sertifikat", bg: "#252A08", ink: "#F7F4EF" },
] as const;

export function StudioBinderShowcase() {
  const [activeTab, setActiveTab] = useState(0);
  const [badgeFlipped, setBadgeFlipped] = useState(false);
  const [copied, setCopied] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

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
      aria-labelledby="binder-heading"
      className="bg-[var(--bg-canvas)] py-20 sm:py-28"
      id="studio-binder"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2
            className="font-display text-[clamp(2rem,4.4vw,3.4rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[var(--bg-olive)]"
            id="binder-heading"
          >
            Folder Studio &amp; Identitas Kerja.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
            Ringkasan profil, afiliasi aktif di Politeknik Caltex Riau, riwayat SMKN 2 &amp; PKL
            PTPN IV, serta perangkat kerja dalam satu meja studio arsitektural.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* LEFT: Tactile 4-Tab Architectural Folder Binder with Paperclip */}
          <div className="min-w-0 lg:col-span-6">
            <div
              aria-label="Tab folder profil Aby Amanullah"
              className="flex flex-wrap gap-1.5 pl-3"
              role="tablist"
            >
              {BINDER_TABS.map((tab, idx) => {
                const selected = activeTab === idx;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    aria-controls={`binder-panel-${tab.id}`}
                    aria-selected={selected}
                    className={`min-h-[44px] rounded-t-2xl border border-b-0 border-[var(--border-strong)] px-4 text-sm font-semibold transition-transform ${
                      selected ? "translate-y-[1px] shadow-sm" : "opacity-80 hover:opacity-100"
                    }`}
                    id={`binder-tab-${tab.id}`}
                    role="tab"
                    style={{ backgroundColor: tab.bg, color: tab.ink }}
                    tabIndex={selected ? 0 : -1}
                    type="button"
                    onClick={() => setActiveTab(idx)}
                    onKeyDown={(e) =>
                      handleRovingTabKeyDown(e, idx, BINDER_TABS.length, tabRefs, setActiveTab)
                    }
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div
              aria-labelledby={`binder-tab-${BINDER_TABS[activeTab].id}`}
              className="surface-paper relative min-h-[390px] border-[var(--border-strong)] p-6 shadow-[0_18px_38px_rgba(37,42,8,0.08)] sm:p-8"
              id={`binder-panel-${BINDER_TABS[activeTab].id}`}
              role="tabpanel"
            >
              {/* Tactile Metallic Paperclip */}
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute -top-5 right-6 h-12 w-7 text-[var(--bg-olive)] opacity-75"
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

              {activeTab === 0 && (
                <div>
                  <h3 className="font-display text-2xl font-bold text-[var(--bg-olive)]">
                    {IDENTITY.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[var(--bg-olive-mid)]">
                    {IDENTITY.role}
                  </p>
                  <div className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {IDENTITY.story.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    <span className="tag-chip">{IDENTITY.city}, Riau</span>
                    <span className="tag-chip">PCR · {IDENTITY.studyPeriod}</span>
                    <span className="tag-chip">Tanpa Paket Jasa</span>
                  </div>
                </div>
              )}

              {activeTab === 1 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-[var(--bg-olive)]">
                      Afiliasi Aktif Sekarang
                    </h3>
                    <span className="tag-chip">2025–Sekarang</span>
                  </div>
                  <div className="divide-y divide-[var(--border-subtle)]">
                    {ACTIVE_AFFILIATIONS.map((item) => (
                      <div key={item.entity} className="py-3 first:pt-0 last:pb-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-semibold text-[var(--bg-olive)]">{item.entity}</h4>
                          <span className="font-code text-xs text-[var(--bg-olive-mid)]">
                            {item.period}
                          </span>
                        </div>
                        <p className="text-xs font-medium text-[var(--ink-primary)]">{item.role}</p>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                          {item.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 2 && (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[var(--bg-olive)]">
                      Riwayat Pendidikan &amp; PKL
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[var(--ink-muted)]">
                      Riwayat terdahulu — bukan afiliasi aktif saat ini.
                    </p>
                  </div>
                  <div className="divide-y divide-[var(--border-subtle)]">
                    {EDUCATION_AND_EXPERIENCE.map((item) => (
                      <div key={item.entity} className="py-4 first:pt-0 last:pb-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-semibold text-[var(--bg-olive)]">{item.entity}</h4>
                          <span className="font-code text-xs text-[var(--bg-olive-mid)]">
                            {item.period}
                          </span>
                        </div>
                        <p className="mt-0.5 text-sm font-medium text-[var(--ink-primary)]">
                          {item.role}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                          {item.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 3 && (
                <div className="space-y-4">
                  <h3 className="font-display text-xl font-bold text-[var(--bg-olive)]">
                    Sertifikat &amp; Pencapaian Tercatat
                  </h3>
                  <div className="space-y-3">
                    {CERTIFICATES.map((cert) => (
                      <div
                        key={cert.title}
                        className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-semibold text-[var(--bg-olive)]">{cert.title}</h4>
                          <span className="font-code text-xs text-[var(--bg-olive-mid)]">
                            {cert.year}
                          </span>
                        </div>
                        <p className="mt-1 text-xs font-medium text-[var(--ink-primary)]">
                          {cert.organizer}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                          {cert.status}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                <Link className="link-editorial text-sm" href="/tentang">
                  <span>Buka profil lengkap di halaman Tentang</span>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT: Masculine Architectural Drafting Mat with Dark-Olive 3D Flip ID Pass + Stack Matrix */}
          <div className="architect-drafting-mat min-w-0 p-6 sm:p-7 lg:col-span-6">
            <div className="grid items-center gap-6 sm:grid-cols-12">
              {/* Masculine Matte Dark-Olive Hanging Lanyard ID Pass */}
              <div className="flex flex-col items-center sm:col-span-5">
                <div aria-hidden="true" className="flex flex-col items-center">
                  <div className="h-7 w-5 rounded-t-md bg-[var(--bg-olive)]" />
                  <div className="-mt-1 h-4 w-9 rounded-md border-2 border-[var(--bg-olive)] bg-[var(--bg-paper)]" />
                </div>

                <div className="badge-scene -mt-1 w-full max-w-[235px]">
                  <button
                    aria-label={
                      badgeFlipped
                        ? "Balik kartu identitas Aby ke sisi depan"
                        : "Balik kartu identitas Aby untuk melihat kontak cepat"
                    }
                    className="badge-card-3d block h-[306px] w-full text-left"
                    data-flipped={badgeFlipped}
                    type="button"
                    onClick={() => setBadgeFlipped((f) => !f)}
                  >
                    {/* Front Face: Deep Matte Olive Studio Pass */}
                    <div className="badge-face absolute inset-0 flex flex-col justify-between rounded-[20px] border border-[rgba(247,244,239,0.22)] bg-[var(--bg-olive-deep)] p-4 text-[var(--bg-paper)] shadow-[0_16px_34px_rgba(22,25,5,0.24)]">
                      <div className="flex items-center justify-between">
                        <span className="font-code inline-flex items-center gap-1.5 rounded-full border border-[var(--border-on-dark)] px-2.5 py-0.5 text-[10px] font-semibold">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[var(--accent-pink)]"
                          />
                          STUDIO PASS
                        </span>
                        <RotateCw
                          aria-hidden="true"
                          className="h-3.5 w-3.5 text-[var(--ink-on-dark-muted)]"
                          strokeWidth={1.75}
                        />
                      </div>

                      <div className="relative mx-auto my-2 h-36 w-32 overflow-hidden rounded-xl border border-[var(--border-on-dark)] bg-[var(--bg-canvas)]">
                        <Image
                          alt="Potret kartun Aby Amanullah pada kartu identitas"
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
                        <p className="mt-2 text-[11px] text-[var(--ink-on-dark-muted)] opacity-75">
                          Klik untuk membalik kartu
                        </p>
                      </div>
                    </div>

                    {/* Back Face: Clean Architectural Cream Paper */}
                    <div className="badge-face badge-face-back absolute inset-0 flex flex-col justify-between rounded-[20px] border-2 border-[var(--bg-olive)] bg-[var(--bg-paper)] p-5 text-[var(--bg-olive)] shadow-[0_16px_34px_rgba(22,25,5,0.2)]">
                      <div>
                        <span className="font-code inline-block rounded-full bg-[var(--bg-olive)] px-3 py-1 text-[10px] font-semibold text-[var(--bg-paper)]">
                          PEKANBARU · 2026
                        </span>
                        <p className="font-display mt-3 text-lg font-bold leading-snug">
                          Terbuka untuk riset, proyek kampus &amp; magang.
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                          Web Developer, UI Designer, Motion Builder.
                        </p>
                      </div>

                      <div className="space-y-2">
                        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-center">
                          <span className="font-code block truncate text-[11px] text-[var(--bg-olive)]">
                            {IDENTITY.email}
                          </span>
                        </div>
                        <p className="text-center text-[11px] text-[var(--ink-muted)]">
                          Klik lagi untuk sisi depan
                        </p>
                      </div>
                    </div>
                  </button>
                </div>

                <button
                  className="mt-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-paper)] px-4 text-xs font-semibold text-[var(--bg-olive)] transition-colors hover:bg-[var(--bg-olive)] hover:text-[var(--bg-paper)]"
                  type="button"
                  onClick={copyEmail}
                >
                  {copied ? (
                    <Check aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
                  ) : (
                    <Copy aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
                  )}
                  <span>{copied ? "Email tersalin" : "Salin email Aby"}</span>
                </button>
              </div>

              {/* Concrete Technical Stack & Engineering Navigation Card */}
              <div className="flex flex-col gap-4 sm:col-span-7">
                <div className="surface-paper border-[var(--border-strong)] p-5">
                  <p className="font-code text-[11px] font-semibold text-[var(--ink-muted)]">
                    BAHASA PEMROGRAMAN
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {TECH_STACK_LANGUAGES.map((lang) => (
                      <span key={lang} className="tag-chip font-code !text-[11px]">
                        {lang}
                      </span>
                    ))}
                  </div>

                  <p className="font-code mt-4 text-[11px] font-semibold text-[var(--ink-muted)]">
                    FRAMEWORK, 3D &amp; DESAIN
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {TECH_STACK_TOOLS.map((tool) => (
                      <span key={tool} className="tag-chip font-code !text-[11px]">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Link
                    className="surface-paper group flex flex-col justify-between border-[var(--border-strong)] p-4 transition-colors hover:bg-[var(--bg-olive)] hover:text-[var(--bg-paper)]"
                    href="/cara-kerja"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-bold">Cara Kerja</span>
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                    </div>
                    <p className="mt-2 text-xs opacity-80">4 bidang, prinsip &amp; perakitan 3D</p>
                  </Link>
                  <Link
                    className="surface-paper group flex flex-col justify-between border-[var(--border-strong)] p-4 transition-colors hover:bg-[var(--bg-olive)] hover:text-[var(--bg-paper)]"
                    href="/kontak"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-bold">Kontak</span>
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                    </div>
                    <p className="mt-2 text-xs opacity-80">Magang, riset &amp; kolaborasi</p>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
