"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { CONTACT_TOPICS, IDENTITY } from "@/data/profile";
import { ScrollSculptureStage } from "./ScrollSculptureStage";
import { SculptureWorkbench } from "./SculptureWorkbench";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function KontakExperience() {
  const pageRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);

  const [selectedTopicIdx, setSelectedTopicIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [paused, setPaused] = useState(false);

  const currentTopic = CONTACT_TOPICS[selectedTopicIdx];

  useGSAP(
    () => {
      const container = pageRef.current;
      if (!container) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.create({
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            progressRef.current = self.progress;
          },
        });
      });

      return () => mm.revert();
    },
    { scope: pageRef }
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = `mailto:${IDENTITY.email}?subject=${encodeURIComponent(currentTopic.subject)}`;

  return (
    <div ref={pageRef} className="bg-[var(--color-linen)] pb-20 pt-28 sm:pt-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <p className="inline-flex items-center gap-2 font-code text-xs uppercase tracking-[0.16em] text-[var(--color-teal)]">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--color-coral)]" />
              <span>05 · /kontak · Kolaborasi, Magang &amp; Komunitas</span>
            </p>
            <h1 className="font-display mt-3 text-[clamp(2.25rem,6vw,4.5rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-[var(--color-espresso)]">
              Terbuka untuk Diskusi, Riset &amp; Peluang Magang.
            </h1>
            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              Portofolio ini tidak menawarkan paket website atau jasa komersial. Hubungi saya bila
              ingin meninjau repositori karya, berdiskusi proyek kampus, kegiatan komunitas, atau
              peluang magang di bidang Web, UI/UX, dan Data.
            </p>

            {/* Topic Intent Helper */}
            <div className="surface-sand mt-8 p-6 sm:p-7">
              <p className="font-code text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-teal)]">
                Pilih Konteks Percakapan
              </p>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {CONTACT_TOPICS.map((topic, idx) => {
                  const active = idx === selectedTopicIdx;
                  return (
                    <button
                      key={topic.id}
                      aria-pressed={active}
                      className={`min-h-[44px] rounded-full border px-4 text-xs font-semibold transition-colors sm:text-sm ${
                        active
                          ? "border-[var(--color-espresso)] bg-[var(--color-espresso)] text-[var(--color-linen)]"
                          : "border-[var(--border-subtle)] bg-[var(--color-linen)] text-[var(--color-espresso)] hover:border-[var(--color-teal)]"
                      }`}
                      type="button"
                      onClick={() => setSelectedTopicIdx(idx)}
                    >
                      {topic.label}
                    </button>
                  );
                })}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {currentTopic.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a className="btn-primary" href={mailtoHref}>
                  <Mail aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                  <span>Kirim Email Langsung</span>
                </a>
                <button className="btn-secondary" type="button" onClick={handleCopyEmail}>
                  {copied ? (
                    <Check
                      aria-hidden="true"
                      className="h-4 w-4 text-[var(--color-teal)]"
                      strokeWidth={1.75}
                    />
                  ) : (
                    <Copy aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                  )}
                  <span className="break-all">{copied ? "Email Tersalin" : IDENTITY.email}</span>
                </button>
              </div>
              <p aria-live="polite" className="sr-only">
                {copied ? `Alamat email ${IDENTITY.email} berhasil disalin ke papan klip.` : ""}
              </p>
            </div>

            {/* Verified External Channels */}
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                {
                  name: "GitHub",
                  handle: "github.com/by48y",
                  note: "Kode sumber BiteSavr, Proyeksi & portofolio ini",
                  href: IDENTITY.links.github,
                },
                {
                  name: "LinkedIn",
                  handle: "Aby Amanullah",
                  note: "Profil akademik PCR, riwayat PKL & aktivitas",
                  href: IDENTITY.links.linkedin,
                },
                {
                  name: "Instagram",
                  handle: "@by48y",
                  note: "Catatan visual dan aktivitas harian",
                  href: IDENTITY.links.instagram,
                },
              ].map((channel) => (
                <a
                  key={channel.name}
                  className="surface-sand group flex min-w-0 flex-col justify-between p-5 transition-colors hover:border-[var(--color-teal)]"
                  href={channel.href}
                  rel="noreferrer"
                  target="_blank"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-lg font-bold text-[var(--color-espresso)]">
                        {channel.name}
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 text-[var(--color-teal)]"
                        strokeWidth={1.75}
                      />
                    </div>
                    <p className="font-code mt-1 text-xs font-semibold text-[var(--color-teal)]">
                      {channel.handle}
                    </p>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {channel.note}
                  </p>
                </a>
              ))}
            </div>
          </div>

          <aside className="min-w-0 lg:sticky lg:top-24 lg:col-span-5">
            <div className="surface-espresso overflow-hidden">
              <div className="flex items-center justify-between border-b border-[var(--border-on-dark)] px-5 py-3.5">
                <span className="inline-flex items-center gap-2 font-code text-xs text-[var(--color-linen)]">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full"
                    style={{
                      backgroundColor:
                        currentTopic.accent === "coral"
                          ? "var(--color-coral)"
                          : "var(--color-teal)",
                    }}
                  />
                  <span>3D SIGNAL BEACON · {currentTopic.accent.toUpperCase()}</span>
                </span>
                <span className="font-code text-xs text-[var(--color-sand)]">PEKANBARU</span>
              </div>
              <div className="h-[340px] w-full sm:h-[400px]">
                <ScrollSculptureStage
                  ariaLabel="Objek 3D Signal Beacon yang merespons kursor dan pilihan topik kontak"
                  beaconAccent={currentTopic.accent}
                  mode="beacon"
                  paused={paused}
                  progressRef={progressRef}
                />
              </div>
              <div className="border-t border-[var(--border-on-dark)] px-5 py-4 text-xs text-[var(--ink-on-dark-muted)]">
                <p className="font-code text-[var(--color-sand)]">
                  Lokasi: {IDENTITY.city}, Riau · {IDENTITY.institution}
                </p>
                <p className="mt-1">
                  Arahkan kursor atau seret beacon 3D; warna inti berubah mengikuti konteks
                  percakapan yang dipilih.
                </p>
              </div>
              <SculptureWorkbench
                helperText="Beacon mengikuti arah kursor & pilihan topik"
                paused={paused}
                onTogglePause={() => setPaused((p) => !p)}
              />
            </div>
          </aside>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-8">
          <Link className="btn-secondary" href="/tentang">
            Kembali ke Tentang &amp; Sertifikat
          </Link>
          <Link className="btn-primary" href="/">
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
