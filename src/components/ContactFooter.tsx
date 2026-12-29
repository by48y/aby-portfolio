"use client";

import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useState } from "react";
import { IDENTITY } from "@/data/profile";

const SOCIAL_CHANNELS = [
  {
    name: "LinkedIn",
    handle: "aby-amanullah-a72470391",
    href: IDENTITY.links.linkedin,
    note: "Profil akademik, organisasi, dan jaringan profesional",
  },
  {
    name: "GitHub",
    handle: "@by48y",
    href: IDENTITY.links.github,
    note: "Kode sumber BiteSavr, Proyeksi, dan eksperimen web",
  },
  {
    name: "Instagram",
    handle: "@by48y",
    href: IDENTITY.links.instagram,
    note: "Pembaruan ringan seputar karya visual dan keseharian",
  },
] as const;

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = IDENTITY.links.email;
    }
  };

  return (
    <section
      aria-labelledby="kontak-heading"
      className="border-t border-[#CED8E3] bg-[#F7F9FB]"
      id="kontak"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 py-20 sm:px-8 md:px-12 md:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <h2
              className="font-display text-[clamp(2rem,3.8vw,3.25rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#0F1A2B]"
              id="kontak-heading"
            >
              Terbuka untuk Diskusi, Magang, dan Kolaborasi
            </h2>
            <p className="mt-4 max-w-[52ch] text-base leading-[1.68] text-[#3F5268]">
              Jika Anda dosen, perekrut magang, rekan komunitas kampus, atau sekadar ingin
              berdiskusi soal web, dashboard data, dan gerak antarmuka, silakan hubungi
              langsung melalui email atau kanal resmi di samping.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a className="btn-primary" href={IDENTITY.links.email}>
                <Mail aria-hidden="true" size={16} />
                <span>Kirim Email</span>
              </a>

              <button
                className="btn-secondary"
                onClick={handleCopyEmail}
                type="button"
              >
                {copied ? (
                  <>
                    <Check aria-hidden="true" className="text-[#0B6E8C]" size={16} />
                    <span>Email Disalin</span>
                  </>
                ) : (
                  <>
                    <Copy aria-hidden="true" size={16} />
                    <span className="font-code text-xs sm:text-sm" translate="no">
                      {IDENTITY.email}
                    </span>
                  </>
                )}
              </button>
            </div>

            <p aria-live="polite" className="sr-only">
              {copied ? "Alamat email berhasil disalin ke papan klip." : ""}
            </p>
          </div>

          <div className="lg:col-span-6">
            <ul className="divide-y divide-[#CED8E3] rounded-xl border border-[#CED8E3] bg-[#EDF1F5]">
              {SOCIAL_CHANNELS.map((channel) => (
                <li key={channel.name}>
                  <a
                    className="group flex items-center justify-between gap-4 p-5 touch-manipulation transition-colors duration-150 hover:bg-[#F7F9FB]"
                    href={channel.href}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-2.5">
                        <span
                          className="font-display text-base font-bold text-[#0F1A2B] transition-colors group-hover:text-[#0B6E8C]"
                          translate="no"
                        >
                          {channel.name}
                        </span>
                        <span className="font-code text-xs text-[#0B6E8C]" translate="no">
                          {channel.handle}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#566A80]">
                        {channel.note}
                      </p>
                    </div>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="shrink-0 text-[#566A80] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0B6E8C] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                      size={18}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-[#CED8E3] bg-[#EDF1F5]">
      <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-4 px-5 py-8 text-xs text-[#566A80] sm:px-8 md:flex-row md:items-center md:justify-between md:px-12">
        <div>
          <p className="font-display text-sm font-semibold text-[#0F1A2B]" translate="no">
            {IDENTITY.name}
          </p>
          <p className="mt-0.5">
            {IDENTITY.major}, <span translate="no">{IDENTITY.institution}</span>, {IDENTITY.city}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          {SOCIAL_CHANNELS.map((channel) => (
            <a
              className="text-[#3F5268] touch-manipulation transition-colors hover:text-[#0B6E8C]"
              href={channel.href}
              key={channel.name}
              rel="noreferrer"
              target="_blank"
              translate="no"
            >
              {channel.name}
            </a>
          ))}
          <a
            className="inline-flex items-center gap-1.5 font-medium text-[#0F1A2B] touch-manipulation transition-colors hover:text-[#0B6E8C]"
            href="#hero-name"
          >
            <span>Kembali ke atas</span>
            <ArrowUp aria-hidden="true" size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
