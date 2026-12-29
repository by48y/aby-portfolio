"use client";

import { ArrowUpRight, Award, ExternalLink, FolderArchive } from "lucide-react";
import Link from "next/link";
import { AboutScrollStory } from "@/components/AboutScrollStory";
import { RevealOnScroll, TactilePress } from "@/components/MotionPrimitives";
import { DepthCard3D } from "@/components/ScrollChoreography";
import { TechIcon } from "@/components/TechIcons";
import {
  CERTIFICATES,
  COMMITTEE_ARCHIVE,
  HELD_WORK_NOTE,
  TECH_STACK_DESIGN_DATA,
  TECH_STACK_FRAMEWORKS,
  TECH_STACK_LANGUAGES,
} from "@/data/profile";

interface TentangExperienceProps {
  hasRainScenery?: boolean;
  hasServerScenery?: boolean;
  hasCampusScenery?: boolean;
  hasBridgeScenery?: boolean;
}

export function TentangExperience({
  hasRainScenery = false,
  hasServerScenery = false,
  hasCampusScenery = false,
  hasBridgeScenery = false,
}: TentangExperienceProps) {
  return (
    <div className="bg-[var(--bg-canvas)] pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <AboutScrollStory
          hasBridgeScenery={hasBridgeScenery}
          hasCampusScenery={hasCampusScenery}
          hasRainScenery={hasRainScenery}
          hasServerScenery={hasServerScenery}
        />

        {/* Stack & Bahasa Pemrograman */}
        <section aria-labelledby="keahlian-tentang-heading" className="relative z-10 mt-10" id="keahlian">
          <DepthCard3D className="surface-paper p-6 sm:p-8">
            <h2
              className="font-display text-2xl font-bold text-[var(--bg-olive)]"
              id="keahlian-tentang-heading"
            >
              Stack &amp; Bahasa
            </h2>
            <div className="mt-5 grid gap-6 md:grid-cols-3">
              <div>
                <p className="font-code text-xs font-semibold text-[var(--bg-olive-mid)]">BAHASA</p>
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
                  FRAMEWORK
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
          </DepthCard3D>
        </section>

        {/* Arsip Kepanitiaan */}
        <section aria-labelledby="committee-heading" className="relative z-10 mt-12" id="kepanitiaan">
          <RevealOnScroll y={12}>
            <h2
              className="font-display text-2xl font-bold text-[var(--bg-olive)] sm:text-3xl"
              id="committee-heading"
            >
              Arsip Kepanitiaan
            </h2>
          </RevealOnScroll>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {COMMITTEE_ARCHIVE.map((item) => (
              <DepthCard3D key={item.id} className="surface-paper h-full p-5">
                <article className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--bg-stone)] text-[var(--bg-olive)]">
                        <FolderArchive aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                      <span className="font-code text-xs font-semibold text-[var(--bg-olive-mid)]">
                        {item.period}
                      </span>
                    </div>
                    <p className="font-code mt-3 text-[11px] font-semibold text-[var(--accent-berry)]">
                      {item.role}
                    </p>
                    <h3 className="font-display mt-1 text-lg font-bold leading-snug text-[var(--bg-olive)]">
                      {item.entity}
                    </h3>
                  </div>

                  {item.archiveUrl && (
                    <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
                      <TactilePress className="inline-block">
                        <a
                          className="btn-secondary !min-h-[36px] !px-3.5 !text-xs"
                          href={item.archiveUrl}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          <span>Arsip Drive</span>
                          <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
                        </a>
                      </TactilePress>
                    </div>
                  )}
                </article>
              </DepthCard3D>
            ))}
          </div>
        </section>

        {/* 10 Sertifikat & Pencapaian */}
        <section aria-labelledby="certificates-heading" className="relative z-10 mt-12" id="sertifikat">
          <RevealOnScroll y={12}>
            <h2
              className="font-display text-2xl font-bold text-[var(--bg-olive)] sm:text-3xl"
              id="certificates-heading"
            >
              Sertifikat &amp; Pencapaian ({CERTIFICATES.length})
            </h2>
          </RevealOnScroll>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {CERTIFICATES.map((cert) => (
              <DepthCard3D key={cert.title} className="surface-paper h-full p-5">
                <article className="flex h-full items-start gap-3.5">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-stone)] text-[var(--bg-olive)]"
                  >
                    <Award className="h-4.5 w-4.5" strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-code text-xs font-semibold text-[var(--bg-olive-mid)]">
                        {cert.year}
                      </span>
                      <span className="text-xs text-[var(--ink-muted)]">· {cert.organizer}</span>
                    </div>
                    <h3 className="font-display mt-1 text-lg font-bold leading-snug text-[var(--bg-olive)]">
                      {cert.title}
                    </h3>
                    {cert.credentialUrl && (
                      <div className="mt-2.5">
                        <TactilePress className="inline-block">
                          <a
                            className="btn-secondary !min-h-[34px] !px-3.5 !text-xs"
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
              </DepthCard3D>
            ))}
          </div>
        </section>

        <p className="relative z-10 mt-8 text-xs text-[var(--ink-muted)]">{HELD_WORK_NOTE}</p>

        <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-7">
          <div className="flex flex-wrap gap-3">
            <TactilePress>
              <Link className="btn-secondary" href="/karya">
                Karya
              </Link>
            </TactilePress>
            <TactilePress>
              <Link className="btn-secondary" href="/mainan">
                Mini-Game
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
