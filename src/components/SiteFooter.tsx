"use client";

import { ArrowUp, Check, Copy, Mail } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { IDENTITY } from "@/data/profile";
import { BrandLogo, useAssetAvailability } from "./BrandLogo";
import { RevealOnScroll, TactilePress } from "./MotionPrimitives";
import { SakuraAsciiBackdrop } from "./SakuraAsciiBackdrop";
import { Sculpted3DText } from "./Sculpted3DText";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "./SocialIcons";

export interface SiteFooterProps {
  hasLogoPng?: boolean;
}

export function SiteFooter({ hasLogoPng }: SiteFooterProps) {
  const [copied, setCopied] = useState(false);
  const assets = useAssetAvailability();
  const resolvedHasLogo = hasLogoPng ?? assets.hasLogoPng;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      className="relative flex min-h-[78svh] flex-col justify-between overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
      id="kontak"
    >
      {/* Full-Bleed Tokyo Sakura Riverside Live ASCII Backdrop (Full-Circle Closing World) */}
      <SakuraAsciiBackdrop mode="hybrid" />

      <div aria-hidden="true" className="h-12 shrink-0" />

      {/* Centerpiece: Sculpted 3D "terima kasih" + Floating Dark-Olive Contact Pill */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col items-center px-5 py-10 sm:px-8">
        <div className="h-[180px] w-full max-w-[980px] sm:h-[250px] lg:h-[290px]">
          <Sculpted3DText
            ariaLabel="Tipografi 3D terima kasih pada penutup portofolio Aby Amanullah"
            text="terima kasih"
            variant="footer"
          />
        </div>

        {/* Translucent Dark-Olive Contact Pill (Exact Arilla Calm Contact Bar in Aby's Palette) */}
        <RevealOnScroll className="mt-6 w-full max-w-fit" pop y={12}>
          <div className="flex flex-wrap items-center justify-center gap-3 rounded-full border border-[rgba(247,244,239,0.22)] bg-[rgba(24,28,6,0.88)] px-5 py-3 text-[var(--bg-paper)] shadow-[0_18px_44px_rgba(22,25,5,0.28)] backdrop-blur-md sm:gap-5 sm:px-7">
            <div className="text-left">
              <p className="text-[11px] font-medium text-[var(--ink-on-dark-muted)]">Kirim pesan</p>
              <p className="font-display text-sm font-bold text-[var(--bg-paper)] sm:text-base">
                {IDENTITY.email}
              </p>
            </div>

            <button
              className="tactile-press inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--border-on-dark)] bg-[rgba(247,244,239,0.12)] px-4 text-xs font-semibold text-[var(--bg-paper)] transition-colors hover:bg-[var(--bg-paper)] hover:text-[var(--bg-olive-deep)]"
              type="button"
              onClick={copyEmail}
            >
              {copied ? (
                <Check aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
              ) : (
                <Copy aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
              )}
              <span>{copied ? "Tersalin" : "Salin"}</span>
            </button>

            <div className="flex items-center gap-2">
              {[
                { label: "GitHub", href: IDENTITY.links.github, icon: <GitHubIcon />, ext: true },
                { label: "LinkedIn", href: IDENTITY.links.linkedin, icon: <LinkedInIcon />, ext: true },
                { label: "Instagram", href: IDENTITY.links.instagram, icon: <InstagramIcon />, ext: true },
                {
                  label: "Email",
                  href: IDENTITY.links.email,
                  icon: <Mail aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />,
                  ext: false,
                },
              ].map(({ label, href, icon, ext }) => (
                <TactilePress key={label}>
                  <a
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg-paper)] text-[var(--bg-olive-deep)] transition-colors hover:bg-[var(--bg-stone)]"
                    href={href}
                    rel={ext ? "noreferrer" : undefined}
                    target={ext ? "_blank" : undefined}
                    title={label}
                  >
                    {icon}
                  </a>
                </TactilePress>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>

      {/* Minimal Bottom Strip with BrandLogo & Route Links */}
      <RevealOnScroll y={8}>
        <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-wrap items-center justify-between gap-4 px-5 pb-6 pt-4 text-xs font-semibold text-[var(--bg-olive)] sm:px-8">
          <div className="inline-flex items-center gap-2.5">
            <BrandLogo hasLogoPng={resolvedHasLogo} size={24} variant="dark" />
            <span>
              Portofolio {new Date().getFullYear()} · {IDENTITY.name}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link className="transition-colors hover:text-[var(--accent-berry)]" href="/karya">
              Arsip Karya
            </Link>
            <Link className="transition-colors hover:text-[var(--accent-berry)]" href="/tentang">
              Profil Lengkap
            </Link>
            <Link className="transition-colors hover:text-[var(--accent-berry)]" href="/mainan">
              Mainan
            </Link>
            <Link className="transition-colors hover:text-[var(--accent-berry)]" href="/kontak">
              Kontak
            </Link>
          </div>
          <a
            className="tactile-press inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[rgba(247,244,239,0.85)] px-3.5 py-1.5 backdrop-blur-sm transition-colors hover:bg-[var(--bg-olive)] hover:text-[var(--bg-paper)]"
            href="#beranda"
          >
            <span>Kembali ke atas</span>
            <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
          </a>
        </div>
      </RevealOnScroll>
    </footer>
  );
}
