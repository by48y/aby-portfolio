"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Award } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  ACTIVE_AFFILIATIONS,
  CERTIFICATES,
  EDUCATION_AND_EXPERIENCE,
  IDENTITY,
} from "@/data/profile";
import { ScrollSculptureStage } from "./ScrollSculptureStage";
import { SculptureWorkbench } from "./SculptureWorkbench";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function TentangExperience() {
  const pageRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);
  const [paused, setPaused] = useState(false);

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

  return (
    <div ref={pageRef} className="bg-[var(--color-linen)] pb-20 pt-28 sm:pt-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <section className="grid items-center gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <p className="inline-flex items-center gap-2 font-code text-xs uppercase tracking-[0.16em] text-[var(--color-teal)]">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--color-coral)]" />
              <span>04 · /tentang · Profil Terverifikasi &amp; Sertifikat</span>
            </p>
            <h1 className="font-display mt-3 text-[clamp(2.25rem,6vw,4.5rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-[var(--color-espresso)]">
              Tumbuh dari Rekayasa Perangkat Lunak Menuju Studio Digital Utuh.
            </h1>
            <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              Saya {IDENTITY.name}, mahasiswa {IDENTITY.major} di {IDENTITY.institution},{" "}
              {IDENTITY.city} ({IDENTITY.studyPeriod}). Saya menyukai pertemuan antara logika kode
              yang tertib, struktur data yang bersih, dan antarmuka visual yang enak dipakai orang
              sungguhan.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              <span className="tag-chip font-code">{IDENTITY.city}, Riau</span>
              <span className="tag-chip font-code">PCR · {IDENTITY.studyPeriod}</span>
              <span className="tag-chip font-code">CTS · CSIRT · ISO &amp; PKM</span>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="surface-espresso overflow-hidden">
              <div className="flex items-center justify-between border-b border-[var(--border-on-dark)] px-5 py-3.5">
                <span className="inline-flex items-center gap-2 font-code text-xs text-[var(--color-linen)]">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--color-coral)]" />
                  <span>3D STUDIO GYROSCOPE</span>
                </span>
                <span className="font-code text-xs text-[var(--color-sand)]">SCROLL-REAKTIF</span>
              </div>
              <div className="h-[300px] w-full sm:h-[340px]">
                <ScrollSculptureStage
                  ariaLabel="Giroskop 3D tiga cincin konsentris yang berputar mengikuti scroll halaman Tentang"
                  mode="gyroscope"
                  paused={paused}
                  progressRef={progressRef}
                />
              </div>
              <SculptureWorkbench
                helperText="Giroskop mengikuti progres gulir & tarikan kursor"
                paused={paused}
                onTogglePause={() => setPaused((p) => !p)}
              />
            </div>
          </div>
        </section>

        {/* Strict Separation: Aktif Sekarang vs Riwayat Pendidikan & Pengalaman */}
        <section aria-labelledby="affiliations-heading" className="mt-16 grid gap-8 lg:grid-cols-12">
          <h2 className="sr-only" id="affiliations-heading">
            Aktivitas Sekarang dan Riwayat Pendidikan
          </h2>

          <div className="surface-espresso min-w-0 p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-on-dark)] pb-4">
              <div>
                <p className="inline-flex items-center gap-2 font-code text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-sand)]">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--color-coral)]" />
                  <span>Aktif Sekarang</span>
                </p>
                <h3 className="font-display mt-1 text-2xl font-extrabold text-[var(--color-linen)]">
                  Kampus, UKM &amp; Kepanitiaan
                </h3>
              </div>
              <span className="tag-chip-dark font-code">2025–Sekarang</span>
            </div>

            <div className="mt-6 divide-y divide-[var(--border-on-dark)]">
              {ACTIVE_AFFILIATIONS.map((item) => (
                <article key={item.entity} className="py-5 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-lg font-bold text-[var(--color-linen)]">
                      {item.entity}
                    </h4>
                    <span className="tag-chip-dark font-code">{item.period}</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[var(--color-sand)]">{item.role}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
                    {item.note}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="surface-sand min-w-0 p-6 sm:p-8 lg:col-span-5">
            <div className="border-b border-[var(--border-subtle)] pb-4">
              <p className="font-code text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-teal)]">
                Riwayat (Bukan Afiliasi Aktif)
              </p>
              <h3 className="font-display mt-1 text-2xl font-extrabold text-[var(--color-espresso)]">
                Pendidikan &amp; Pengalaman PKL
              </h3>
            </div>

            <div className="mt-6 divide-y divide-[var(--border-subtle)]">
              {EDUCATION_AND_EXPERIENCE.map((item) => (
                <article key={item.entity} className="py-5 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-lg font-bold text-[var(--color-espresso)]">
                      {item.entity}
                    </h4>
                    <span className="font-code text-xs font-semibold text-[var(--color-teal)]">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[var(--color-espresso)]">
                    {item.role}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {item.note}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Verified Certificates */}
        <section aria-labelledby="certificates-heading" className="mt-16">
          <p className="inline-flex items-center gap-2 font-code text-xs uppercase tracking-[0.14em] text-[var(--color-teal)]">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--color-coral)]" />
            <span>Sertifikat &amp; Pencapaian Tercatat</span>
          </p>
          <h2
            className="font-display mt-2 text-3xl font-extrabold text-[var(--color-espresso)]"
            id="certificates-heading"
          >
            Arsip Terverifikasi Tanpa Nomor Buatan.
          </h2>

          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {CERTIFICATES.map((cert) => (
              <article key={cert.title} className="surface-sand flex items-start gap-4 p-6">
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-teal)] text-[var(--color-linen)]"
                >
                  <Award className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-code text-xs font-bold text-[var(--color-espresso)]">
                      {cert.year}
                    </span>
                    <span className="font-code text-xs text-[var(--ink-muted)]">
                      · {cert.organizer}
                    </span>
                  </div>
                  <h3 className="font-display mt-1 text-xl font-bold text-[var(--color-espresso)]">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {cert.status}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-8">
          <Link className="btn-secondary" href="/cara-kerja">
            Kembali ke Cara Kerja
          </Link>
          <Link className="btn-primary" href="/kontak">
            <span>Buka Halaman Kontak</span>
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        </div>
      </div>
    </div>
  );
}
