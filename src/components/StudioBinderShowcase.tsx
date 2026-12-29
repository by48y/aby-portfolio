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
  PROJECTS,
} from "@/data/profile";
import { handleRovingTabKeyDown } from "@/lib/useRovingTabs";

const BINDER_TABS = [
  { id: "profil", label: "Profil", bg: "#F5D9EA", ink: "#313607" },
  { id: "aktif", label: "Aktif PCR", bg: "#DCE6B8", ink: "#313607" },
  { id: "riwayat", label: "Riwayat", bg: "#E7DFD3", ink: "#313607" },
  { id: "sertifikat", label: "Sertifikat", bg: "#313607", ink: "#F7F4EF" },
] as const;

export function StudioBinderShowcase() {
  const [activeTab, setActiveTab] = useState(0);
  const [badgeFlipped, setBadgeFlipped] = useState(false);
  const [copied, setCopied] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const polaroidProjects = PROJECTS.filter((p) => p.visualType === "image");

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
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2
            className="font-display text-[clamp(2rem,4.4vw,3.4rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[var(--bg-olive)]"
            id="binder-heading"
          >
            Folder Studio &amp; Kartu Identitas Aby.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
            Ringkasan profil, afiliasi aktif di Politeknik Caltex Riau, riwayat SMKN 2 &amp; PKL
            PTPN IV, serta arsip sertifikat dalam folder ber-tab yang bisa langsung kamu buka.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* LEFT: Ref 3 Tactile 4-Tab Folder Binder with Paperclip */}
          <div className="min-w-0 lg:col-span-6 lg:-rotate-[0.8deg]">
            {/* Folder Tabs */}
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
                    className={`min-h-[44px] rounded-t-2xl border border-b-0 border-[var(--border-subtle)] px-4 text-sm font-semibold transition-transform ${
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

            {/* Folder Sheet with Metallic Paperclip */}
            <div
              aria-labelledby={`binder-tab-${BINDER_TABS[activeTab].id}`}
              className="surface-paper relative min-h-[380px] p-6 shadow-[0_18px_40px_rgba(49,54,7,0.08)] sm:p-8"
              id={`binder-panel-${BINDER_TABS[activeTab].id}`}
              role="tabpanel"
            >
              {/* Tactile SVG Paperclip */}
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
                  <p className="mt-1 text-sm font-semibold text-[var(--accent-berry)]">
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
                          <span className="font-code text-xs text-[var(--accent-berry)]">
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
                    <p className="mt-1 text-xs font-medium text-[var(--accent-berry)]">
                      Riwayat terdahulu — bukan afiliasi aktif saat ini.
                    </p>
                  </div>
                  <div className="divide-y divide-[var(--border-subtle)]">
                    {EDUCATION_AND_EXPERIENCE.map((item) => (
                      <div key={item.entity} className="py-4 first:pt-0 last:pb-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-semibold text-[var(--bg-olive)]">{item.entity}</h4>
                          <span className="font-code text-xs text-[var(--accent-berry)]">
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
                          <span className="font-code text-xs text-[var(--accent-berry)]">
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

          {/* RIGHT: Sakura Gingham Studio Mat with Flipping Hanging ID Badge + FHD Polaroid Snapshots */}
          <div className="sakura-gingham-mat min-w-0 p-6 sm:p-8 lg:col-span-6">
            <div className="grid items-center gap-6 sm:grid-cols-12">
              {/* Interactive Flipping Hanging Lanyard ID Badge (Ref 3) */}
              <div className="flex flex-col items-center sm:col-span-5">
                {/* Lanyard Clip & Strap */}
                <div aria-hidden="true" className="flex flex-col items-center">
                  <div className="h-8 w-5 rounded-t-md bg-[var(--bg-olive)]" />
                  <div className="-mt-1 h-4 w-9 rounded-md border-2 border-[var(--bg-olive)] bg-[var(--bg-paper)]" />
                </div>

                <div className="badge-scene -mt-1 w-full max-w-[235px]">
                  <button
                    aria-label={
                      badgeFlipped
                        ? "Balik kartu identitas Aby ke sisi depan"
                        : "Balik kartu identitas Aby untuk melihat kontak cepat"
                    }
                    className="badge-card-3d block h-[310px] w-full text-left"
                    data-flipped={badgeFlipped}
                    type="button"
                    onClick={() => setBadgeFlipped((f) => !f)}
                  >
                    {/* Front Face */}
                    <div className="badge-face absolute inset-0 flex flex-col justify-between rounded-[22px] border-2 border-[var(--bg-olive)] bg-[var(--accent-blush)] p-4 shadow-[0_16px_32px_rgba(49,54,7,0.16)]">
                      <div className="flex items-center justify-between">
                        <span className="font-code rounded-full bg-[var(--bg-olive)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--bg-paper)]">
                          STUDIO ID
                        </span>
                        <RotateCw
                          aria-hidden="true"
                          className="h-4 w-4 text-[var(--bg-olive)]"
                          strokeWidth={1.75}
                        />
                      </div>

                      <div className="relative mx-auto my-2 h-36 w-32 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-paper)]">
                        <Image
                          alt="Potret kartun Aby Amanullah pada kartu identitas"
                          className="object-contain p-1"
                          fill
                          sizes="128px"
                          src="/hero/aby-portrait-clean.png"
                        />
                      </div>

                      <div className="text-center">
                        <p className="font-display text-lg font-bold leading-tight text-[var(--bg-olive)]">
                          {IDENTITY.name}
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-[var(--accent-berry)]">
                          Teknik Informatika · PCR
                        </p>
                        <p className="mt-2 text-[11px] text-[var(--ink-secondary)]">
                          Klik untuk membalik kartu
                        </p>
                      </div>
                    </div>

                    {/* Back Face */}
                    <div className="badge-face badge-face-back absolute inset-0 flex flex-col justify-between rounded-[22px] border-2 border-[var(--bg-olive)] bg-[var(--bg-olive)] p-5 text-[var(--bg-paper)] shadow-[0_16px_32px_rgba(49,54,7,0.2)]">
                      <div>
                        <span className="inline-block rounded-full bg-[var(--accent-pink)] px-3 py-1 text-xs font-bold text-[var(--bg-paper)]">
                          Halo!
                        </span>
                        <p className="font-display mt-3 text-xl font-bold leading-snug">
                          Terbuka untuk riset, proyek kampus &amp; magang.
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--ink-on-dark-muted)]">
                          Web Developer, UI Designer, Motion Builder · Pekanbaru.
                        </p>
                      </div>

                      <div className="space-y-2">
                        <div className="rounded-xl border border-[rgba(247,244,239,0.2)] bg-[rgba(247,244,239,0.08)] px-3 py-2 text-center">
                          <span className="font-code block truncate text-[11px] text-[var(--bg-paper)]">
                            {IDENTITY.email}
                          </span>
                        </div>
                        <p className="text-center text-[11px] text-[var(--ink-on-dark-muted)]">
                          Klik lagi untuk sisi depan
                        </p>
                      </div>
                    </div>
                  </button>
                </div>

                <button
                  className="mt-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-paper)] px-4 text-xs font-semibold text-[var(--bg-olive)] transition-colors hover:border-[var(--accent-pink)] hover:text-[var(--accent-berry)]"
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

              {/* Tilted Full HD Polaroid Snapshots */}
              <div className="flex flex-col gap-5 sm:col-span-7">
                {polaroidProjects.map((proj, idx) => (
                  <Link
                    key={proj.id}
                    className="polaroid-frame block"
                    href={`/karya#${proj.id}`}
                    style={{
                      transform: idx === 0 ? "rotate(1.6deg)" : "rotate(-1.8deg)",
                    }}
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-[var(--bg-olive-deep)]">
                      {proj.imageSrc && (
                        <Image
                          alt={proj.imageAlt ?? proj.title}
                          className="object-cover"
                          fill
                          quality={95}
                          sizes="(max-width: 768px) 88vw, 340px"
                          src={proj.imageSrc}
                        />
                      )}
                    </div>
                    <div className="mt-2.5 flex items-center justify-between px-1">
                      <div>
                        <p className="font-display text-sm font-bold text-[var(--bg-olive)]">
                          {proj.shortTitle}
                        </p>
                        <p className="text-xs text-[var(--ink-muted)]">
                          Full HD · {proj.categories[0]}
                        </p>
                      </div>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 text-[var(--accent-berry)]"
                        strokeWidth={1.75}
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
