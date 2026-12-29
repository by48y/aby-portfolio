"use client";

import { ArrowUpRight, Award, ExternalLink, FolderArchive } from "lucide-react";
import Link from "next/link";
import { AboutScrollStory } from "@/components/AboutScrollStory";
import {
  RevealOnScroll,
  StaggerGroup,
  StaggerItem,
  TactilePress,
} from "@/components/MotionPrimitives";
import { TechIcon } from "@/components/TechIcons";
import {
  ACTIVE_AFFILIATIONS,
  CERTIFICATES,
  COMMITTEE_ARCHIVE,
  CORE_SKILLS,
  EDUCATION_AND_EXPERIENCE,
  HELD_WORK_NOTE,
  TECH_STACK_DESIGN_DATA,
  TECH_STACK_FRAMEWORKS,
  TECH_STACK_LANGUAGES,
} from "@/data/profile";

interface TentangExperienceProps {
  hasRainScenery?: boolean;
  hasBridgeScenery?: boolean;
}

export function TentangExperience({
  hasRainScenery = false,
  hasBridgeScenery = false,
}: TentangExperienceProps) {
  return (
    <div className="bg-[var(--bg-canvas)] pb-20 pt-28 sm:pt-32">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        {/* Opening Centerpiece: Progressive Scroll Story */}
        <AboutScrollStory
          hasBridgeScenery={hasBridgeScenery}
          hasRainScenery={hasRainScenery}
        />

        {/* Keahlian & Bahasa Pemrograman */}
        <section aria-labelledby="keahlian-tentang-heading" className="mt-16" id="keahlian">
          <RevealOnScroll y={14}>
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
                      <span key={lang} className="tag-chip font-code gap-1.5 !text-xs">
                        <TechIcon name={lang} />
                        <span>{lang}</span>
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
                      <span key={fw} className="tag-chip font-code gap-1.5 !text-xs">
                        <TechIcon name={fw} />
                        <span>{fw}</span>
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
                      <span key={tool} className="tag-chip font-code gap-1.5 !text-xs">
                        <TechIcon name={tool} />
                        <span>{tool}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <StaggerGroup className="mt-7 grid gap-4 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-2">
                {CORE_SKILLS.map((skill) => (
                  <StaggerItem key={skill.id} pop>
                    <div className="h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5">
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
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </RevealOnScroll>
        </section>

        {/* Strict Separation: Aktif Sekarang vs Riwayat Pendidikan & PKL */}
        <section aria-labelledby="affiliations-heading" className="mt-12 grid gap-8 lg:grid-cols-12">
          <h2 className="sr-only" id="affiliations-heading">
            Aktivitas Sekarang dan Riwayat Pendidikan
          </h2>

          <RevealOnScroll className="min-w-0 lg:col-span-7" y={14}>
            <div className="surface-olive h-full p-6 sm:p-8">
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
          </RevealOnScroll>

          <RevealOnScroll className="min-w-0 lg:col-span-5" delay={0.05} y={14}>
            <div className="surface-paper h-full p-6 sm:p-8">
              <div className="border-b border-[var(--border-subtle)] pb-4">
                <p className="text-xs font-semibold text-[var(--bg-olive-mid)]">
                  Riwayat (Bukan Afiliasi Aktif)
                </p>
                <h3 className="font-display mt-1 text-2xl font-bold text-[var(--bg-olive)]">
                  Pendidikan &amp; PKL / Magang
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
          </RevealOnScroll>
        </section>

        {/* Kepanitiaan & Dokumentasi */}
        <section aria-labelledby="committee-heading" className="mt-14" id="kepanitiaan">
          <RevealOnScroll y={12}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="font-code text-xs font-semibold uppercase tracking-wider text-[var(--bg-olive-mid)]">
                  Arsip Peran &amp; Media
                </p>
                <h2
                  className="font-display mt-1 text-2xl font-bold text-[var(--bg-olive)] sm:text-3xl"
                  id="committee-heading"
                >
                  Kepanitiaan &amp; Dokumentasi
                </h2>
              </div>
              <span className="tag-chip font-code">2026</span>
            </div>
          </RevealOnScroll>

          <StaggerGroup className="mt-6 grid gap-5 md:grid-cols-3">
            {COMMITTEE_ARCHIVE.map((item) => (
              <StaggerItem key={item.id} pop>
                <article className="surface-paper flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--bg-stone)] text-[var(--bg-olive)]">
                        <FolderArchive aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                      <span className="font-code text-xs font-semibold text-[var(--bg-olive-mid)]">
                        {item.period}
                      </span>
                    </div>
                    <p className="font-code mt-4 text-xs font-semibold text-[var(--accent-berry)]">
                      {item.role}
                    </p>
                    <h3 className="font-display mt-1 text-xl font-bold text-[var(--bg-olive)]">
                      {item.entity}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {item.description}
                    </p>
                  </div>

                  {item.archiveUrl ? (
                    <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                      <TactilePress className="inline-block">
                        <a
                          className="btn-secondary !min-h-[40px] !px-4 !text-xs"
                          href={item.archiveUrl}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          <span>Arsip Google Drive</span>
                          <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
                        </a>
                      </TactilePress>
                    </div>
                  ) : null}
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>

        {/* Verified Certificates */}
        <section aria-labelledby="certificates-heading" className="mt-14" id="sertifikat">
          <RevealOnScroll y={12}>
            <h2
              className="font-display text-2xl font-bold text-[var(--bg-olive)] sm:text-3xl"
              id="certificates-heading"
            >
              Sertifikat &amp; Program Tercatat
            </h2>
          </RevealOnScroll>

          <StaggerGroup className="mt-6 grid gap-5 md:grid-cols-2">
            {CERTIFICATES.map((cert) => (
              <StaggerItem key={cert.title} pop>
                <article className="surface-paper flex h-full items-start gap-4 p-6">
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
                    {cert.credentialUrl && (
                      <div className="mt-3">
                        <TactilePress className="inline-block">
                          <a
                            className="btn-secondary !min-h-[36px] !px-3.5 !text-xs"
                            href={cert.credentialUrl}
                            rel="noopener noreferrer"
                            target="_blank"
                          >
                            <span>Verifikasi Credly</span>
                            <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
                          </a>
                        </TactilePress>
                      </div>
                    )}
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>

        {/* Transparent Hold Note */}
        <RevealOnScroll className="mt-10" y={10}>
          <p className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-paper)] px-5 py-3.5 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
            <span className="font-code mr-2 font-semibold text-[var(--accent-berry)]">
              Catatan Transparansi:
            </span>
            {HELD_WORK_NOTE}
          </p>
        </RevealOnScroll>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-8">
          <div className="flex flex-wrap gap-3">
            <TactilePress>
              <Link className="btn-secondary" href="/karya">
                Kembali ke Karya
              </Link>
            </TactilePress>
            <TactilePress>
              <Link className="btn-secondary" href="/mainan">
                Coba Mini-Game
              </Link>
            </TactilePress>
          </div>
          <TactilePress>
            <Link className="btn-primary" href="/kontak">
              <span>Hubungi Aby</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </TactilePress>
        </div>
      </div>
    </div>
  );
}
