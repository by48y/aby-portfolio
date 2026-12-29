"use client";

import { ArrowUpRight, Check, Copy } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { IDENTITY, NAV_ROUTES } from "@/data/profile";
import { SakuraAsciiBackdrop } from "./SakuraAsciiBackdrop";

export function SiteFooter() {
  const [copied, setCopied] = useState(false);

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
    <footer className="relative overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      {/* Scenic Tokyo Sakura ASCII Closing Band (Ref 3 lush closing + Aby's ASCII world) */}
      <SakuraAsciiBackdrop mode="hybrid" />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 py-16 sm:px-8 lg:py-20">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <h2 className="font-display text-[clamp(2.4rem,6vw,4.6rem)] font-bold leading-[0.95] tracking-[-0.035em] text-[var(--bg-olive)]">
              Terima kasih sudah berkunjung.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
              Studio digital satu orang milik {IDENTITY.name} di {IDENTITY.city}. Mahasiswa{" "}
              {IDENTITY.major} {IDENTITY.institution} ({IDENTITY.studyPeriod}).
            </p>
          </div>

          {/* Ref 3 Bottom Dark Translucent Pill Bar holding Email + Copy + Socials */}
          <div className="flex flex-wrap items-center gap-2 rounded-3xl border border-[rgba(247,244,239,0.2)] bg-[rgba(30,34,4,0.9)] p-2.5 text-[var(--bg-paper)] shadow-lg backdrop-blur-md">
            <button
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[rgba(247,244,239,0.12)] px-4 text-xs font-semibold text-[var(--bg-paper)] transition-colors hover:bg-[var(--accent-berry)]"
              type="button"
              onClick={copyEmail}
            >
              {copied ? (
                <Check aria-hidden="true" className="h-4 w-4 text-[var(--accent-blush)]" strokeWidth={1.75} />
              ) : (
                <Copy aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
              )}
              <span className="break-all">{copied ? "Email tersalin" : IDENTITY.email}</span>
            </button>
            <a
              className="inline-flex min-h-[44px] items-center gap-1 rounded-full px-3.5 text-xs font-semibold text-[var(--ink-on-dark-muted)] transition-colors hover:text-[var(--bg-paper)]"
              href={IDENTITY.links.github}
              rel="noreferrer"
              target="_blank"
            >
              <span>GitHub</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
            </a>
            <a
              className="inline-flex min-h-[44px] items-center gap-1 rounded-full px-3.5 text-xs font-semibold text-[var(--ink-on-dark-muted)] transition-colors hover:text-[var(--bg-paper)]"
              href={IDENTITY.links.linkedin}
              rel="noreferrer"
              target="_blank"
            >
              <span>LinkedIn</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
            </a>
            <a
              className="inline-flex min-h-[44px] items-center gap-1 rounded-full px-3.5 text-xs font-semibold text-[var(--ink-on-dark-muted)] transition-colors hover:text-[var(--bg-paper)]"
              href={IDENTITY.links.instagram}
              rel="noreferrer"
              target="_blank"
            >
              <span>Instagram</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--ink-secondary)] sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="Navigasi footer" className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_ROUTES.map((route) => (
              <Link
                key={route.href}
                className="font-medium transition-colors hover:text-[var(--accent-berry)]"
                href={route.href}
              >
                {route.label}
              </Link>
            ))}
          </nav>
          <p>
            © {new Date().getFullYear()} {IDENTITY.name} · {IDENTITY.city}
          </p>
        </div>
      </div>
    </footer>
  );
}
