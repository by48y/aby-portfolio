"use client";

import { ArrowUpRight, Check, Copy } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { CONTACT_TOPICS, IDENTITY } from "@/data/profile";
import { RevealOnScroll, StaggerGroup, StaggerItem, TactilePress } from "./MotionPrimitives";
import { GitHubIcon, InstagramIcon, LinkedInIcon, MailIcon } from "./SocialIcons";

export function KontakExperience() {
  const [selectedTopicIdx, setSelectedTopicIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const currentTopic = CONTACT_TOPICS[selectedTopicIdx] ?? CONTACT_TOPICS[0];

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

  const channels = [
    {
      name: "GitHub",
      handle: "github.com/by48y",
      note: "Kode sumber BiteSavr, Proyeksi & portofolio ini",
      href: IDENTITY.links.github,
      icon: GitHubIcon,
    },
    {
      name: "LinkedIn",
      handle: "Aby Amanullah",
      note: "Profil akademik PCR, riwayat PKL & aktivitas",
      href: IDENTITY.links.linkedin,
      icon: LinkedInIcon,
    },
    {
      name: "Instagram",
      handle: "@by48y",
      note: "Catatan visual dan aktivitas harian",
      href: IDENTITY.links.instagram,
      icon: InstagramIcon,
    },
  ];

  return (
    <div className="bg-[var(--bg-canvas)] pb-20 pt-28 sm:pt-32">
      <div className="mx-auto max-w-[960px] px-5 sm:px-8">
        <RevealOnScroll y={14}>
          <header>
            <h1 className="font-display text-[clamp(2.4rem,6vw,4.4rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[var(--bg-olive)]">
              Hubungi Aby Amanullah.
            </h1>
            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              Terbuka untuk diskusi proyek digital, kebutuhan website/data UMKM atau organisasi,
              peluang magang, riset, dan kolaborasi kampus. Portofolio ini tidak menampilkan paket
              jasa atau daftar harga.
            </p>
          </header>
        </RevealOnScroll>

        <RevealOnScroll delay={0.05} y={14}>
          <div className="surface-paper mt-8 p-6 sm:p-8">
            <p className="font-code text-xs font-bold text-[var(--bg-olive-mid)]">
              PILIH KONTEKS PERCAKAPAN
            </p>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {CONTACT_TOPICS.map((topic, idx) => {
                const active = idx === selectedTopicIdx;
                return (
                  <TactilePress key={topic.id}>
                    <button
                      aria-pressed={active}
                      className={`min-h-[44px] rounded-full border px-4 text-xs font-semibold transition-colors sm:text-sm ${
                        active
                          ? "border-[var(--bg-olive)] bg-[var(--bg-olive)] text-[var(--bg-paper)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--bg-olive)]"
                      }`}
                      type="button"
                      onClick={() => setSelectedTopicIdx(idx)}
                    >
                      {topic.label}
                    </button>
                  </TactilePress>
                );
              })}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {currentTopic.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <TactilePress>
                <a className="btn-primary" href={mailtoHref}>
                  <MailIcon className="h-4 w-4" />
                  <span>Kirim Email Langsung</span>
                </a>
              </TactilePress>
              <TactilePress>
                <button className="btn-secondary" type="button" onClick={handleCopyEmail}>
                  {copied ? (
                    <Check
                      aria-hidden="true"
                      className="h-4 w-4 text-[var(--bg-olive)]"
                      strokeWidth={1.75}
                    />
                  ) : (
                    <Copy aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                  )}
                  <span className="break-all">{copied ? "Email tersalin" : IDENTITY.email}</span>
                </button>
              </TactilePress>
            </div>
            <p aria-live="polite" className="sr-only">
              {copied ? `Alamat email ${IDENTITY.email} berhasil disalin ke papan klip.` : ""}
            </p>
          </div>
        </RevealOnScroll>

        <StaggerGroup className="mt-6 grid gap-4 sm:grid-cols-3" staggerDelay={0.06}>
          {channels.map((channel) => {
            const Icon = channel.icon;
            return (
              <StaggerItem key={channel.name} pop>
                <TactilePress className="h-full">
                  <a
                    className="surface-paper group flex h-full min-w-0 flex-col justify-between p-5 transition-colors hover:border-[var(--bg-olive)]"
                    href={channel.href}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--bg-olive)] transition-colors group-hover:border-[var(--bg-olive)] group-hover:bg-[var(--bg-olive)] group-hover:text-[var(--bg-paper)]">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="font-display text-lg font-bold text-[var(--bg-olive)]">
                            {channel.name}
                          </span>
                        </div>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-4 w-4 text-[var(--bg-olive-mid)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          strokeWidth={1.75}
                        />
                      </div>
                      <p className="font-code mt-3 text-xs font-semibold text-[var(--bg-olive-mid)]">
                        {channel.handle}
                      </p>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {channel.note}
                    </p>
                  </a>
                </TactilePress>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        <RevealOnScroll delay={0.1} y={10}>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-8">
            <TactilePress>
              <Link className="btn-secondary" href="/tentang">
                Kembali ke Tentang
              </Link>
            </TactilePress>
            <TactilePress>
              <Link className="btn-primary" href="/">
                Kembali ke Beranda
              </Link>
            </TactilePress>
          </div>
        </RevealOnScroll>
      </div>
    </div>
  );
}
