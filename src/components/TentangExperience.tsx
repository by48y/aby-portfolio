"use client";

import { ArrowUpRight, Award } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  ACTIVE_AFFILIATIONS,
  CERTIFICATES,
  CORE_SKILLS,
  EDUCATION_AND_EXPERIENCE,
  IDENTITY,
  TECH_STACK_DESIGN_DATA,
  TECH_STACK_FRAMEWORKS,
  TECH_STACK_LANGUAGES,
} from "@/data/profile";

export function TentangExperience() {
  return (
    <div className="bg-[var(--bg-canvas)] pb-20 pt-28 sm:pt-32">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <section className="grid items-center gap-8 md:grid-cols-12">
          <div className="min-w-0 md:col-span-8">
            <h1 className="font-display text-[clamp(2.4rem,6vw,4.4rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[var(--bg-olive)]">
              Tentang Aby Amanullah.
            </h1>
            <div className="mt-4 max-w-[58ch] space-y-3 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              {IDENTITY.story.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="tag-chip">{IDENTITY.city}, Riau</span>
              <span className="tag-chip">PCR · {IDENTITY.studyPeriod}</span>
              <span className="tag-chip">CTS · CSIRT · ISO &amp; PKM</span>
            </div>
          </div>

          <div className="md:col-span-4">
            <div className="surface-paper mx-auto max-w-[260px] overflow-hidden border-[var(--border-strong)] p-3">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[var(--bg-canvas)]">
                <Image
                  alt="Potret kartun Aby Amanullah"
                  className="object-contain p-2"
                  fill
                  sizes="240px"
                  src="/hero/aby-portrait-clean.png"
                />
              </div>
              <p className="font-code mt-2.5 text-center text-xs font-semibold text-[var(--bg-olive)]">
                {IDENTITY.name} · {IDENTITY.city}
              </p>
            </div>
          </div>
        </section>

        {/* Keahlian & Bahasa Pemrograman */}
        <section aria-labelledby="keahlian-tentang-heading" className="mt-14" id="keahlian">
          <div className="surface-paper p-6 sm:p-8">
            <h2
              className="font-display text-2xl font-bold text-[var(--bg-olive)]"
              id="keahlian-tentang-heading"
            >
              Bahasa Pemrograman &amp; Perangkat Kerja
            </h2>
            <div className="mt-5 grid gap-6 md:grid-cols-3">
              <div>
                <p className="font-code text-xs font-semibold text-[var(--bg-olive-mid)]">
                  BAHASA PEMROGRAMAN
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {TECH_STACK_LANGUAGES.map((lang) => (
                    <span key={lang} className="tag-chip font-code !text-xs">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-code text-xs font-semibold text-[var(--bg-olive-mid)]">
                  FRAMEWORK &amp; WEB
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {TECH_STACK_FRAMEWORKS.map((fw) => (
                    <span key={fw} className="tag-chip font-code !text-xs">
                      {fw}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-code text-xs font-semibold text-[var(--bg-olive-mid)]">
                  DATA, DESAIN &amp; MOTION
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {TECH_STACK_DESIGN_DATA.map((tool) => (
                    <span key={tool} className="tag-chip font-code !text-xs">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 grid gap-4 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-2">
              {CORE_SKILLS.map((skill) => (
                <div
                  key={skill.id}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5"
                >
                  <p className="font-code text-xs font-semibold text-[var(--bg-olive-mid)]">
                    {skill.name}
                  </p>
                  <h3 className="font-display mt-1 text-lg font-bold text-[var(--bg-olive)]">
                    {skill.headline}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {skill.deliverable}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Strict Separation: Aktif Sekarang vs Riwayat Pendidikan & PKL */}
        <section aria-labelledby="affiliations-heading" className="mt-12 grid gap-8 lg:grid-cols-12">
          <h2 className="sr-only" id="affiliations-heading">
            Aktivitas Sekarang dan Riwayat Pendidikan
          </h2>

          <div className="surface-olive min-w-0 p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-on-dark)] pb-4">
              <div>
                <p className="text-xs font-semibold text-[var(--ink-on-dark-muted)]">
                  Aktif Sekarang
                </p>
                <h3 className="font-display mt-1 text-2xl font-bold text-[var(--bg-paper)]">
                  Kampus, UKM &amp; Kepanitiaan
                </h3>
              </div>
              <span className="tag-chip-dark">2025–Sekarang</span>
            </div>

            <div className="mt-6 divide-y divide-[var(--border-on-dark)]">
              {ACTIVE_AFFILIATIONS.map((item) => (
                <article key={item.entity} className="py-5 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-lg font-bold text-[var(--bg-paper)]">
                      {item.entity}
                    </h4>
                    <span className="tag-chip-dark">{item.period}</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[var(--bg-stone)]">{item.role}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
                    {item.note}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="surface-paper min-w-0 p-6 sm:p-8 lg:col-span-5">
            <div className="border-b border-[var(--border-subtle)] pb-4">
              <p className="text-xs font-semibold text-[var(--bg-olive-mid)]">
                Riwayat (Bukan Afiliasi Aktif)
              </p>
              <h3 className="font-display mt-1 text-2xl font-bold text-[var(--bg-olive)]">
                Pendidikan &amp; PKL
              </h3>
            </div>

            <div className="mt-6 divide-y divide-[var(--border-subtle)]">
              {EDUCATION_AND_EXPERIENCE.map((item) => (
                <article key={item.entity} className="py-5 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-lg font-bold text-[var(--bg-olive)]">
                      {item.entity}
                    </h4>
                    <span className="font-code text-xs font-semibold text-[var(--bg-olive-mid)]">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[var(--ink-primary)]">
                    {item.role}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {item.note}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Verified Certificates */}
        <section aria-labelledby="certificates-heading" className="mt-14">
          <h2
            className="font-display text-2xl font-bold text-[var(--bg-olive)] sm:text-3xl"
            id="certificates-heading"
          >
            Sertifikat &amp; Program Tercatat
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {CERTIFICATES.map((cert) => (
              <article key={cert.title} className="surface-paper flex items-start gap-4 p-6">
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-stone)] text-[var(--bg-olive)]"
                >
                  <Award className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-code text-xs font-semibold text-[var(--bg-olive-mid)]">
                      {cert.year}
                    </span>
                    <span className="text-xs text-[var(--ink-muted)]">· {cert.organizer}</span>
                  </div>
                  <h3 className="font-display mt-1 text-xl font-bold text-[var(--bg-olive)]">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {cert.status}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-8">
          <Link className="btn-secondary" href="/karya">
            Kembali ke Karya
          </Link>
          <Link className="btn-primary" href="/kontak">
            <span>Hubungi Aby</span>
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        </div>
      </div>
    </div>
  );
}
