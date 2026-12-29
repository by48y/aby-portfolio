"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandLogo, useAssetAvailability } from "./BrandLogo";

const NAV_LINKS = [
  { id: "beranda", label: "Beranda", href: "/#beranda" },
  { id: "tentang", label: "Tentang", href: "/#tentang" },
  { id: "project", label: "Project", href: "/#project" },
  { id: "mainan", label: "Mainan", href: "/mainan" },
  { id: "kontak", label: "Kontak", href: "/#kontak" },
] as const;

export interface SiteHeaderProps {
  hasLogoPng?: boolean;
}

export function SiteHeader({ hasLogoPng }: SiteHeaderProps) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const assets = useAssetAvailability();
  const resolvedHasLogo = hasLogoPng ?? assets.hasLogoPng;
  const isHome = pathname === "/";

  const navRef = useRef<HTMLElement | null>(null);
  const [compact, setCompact] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeSection, setActiveSection] = useState<string>("Beranda");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollPct(Math.min(100, Math.max(0, (y / maxScroll) * 100)));
      setCompact(y > 260);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
    setExpanded(false);

    if (!isHome) {
      if (pathname?.startsWith("/karya")) setActiveSection("Project");
      else if (pathname?.startsWith("/tentang")) setActiveSection("Tentang");
      else if (pathname?.startsWith("/mainan")) setActiveSection("Mainan");
      else if (pathname?.startsWith("/kontak")) setActiveSection("Kontak");
      else setActiveSection("Beranda");
      return;
    }

    setActiveSection("Beranda");
    const ids = ["beranda", "tentang", "project", "kontak"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const labelMap: Record<string, string> = {
      beranda: "Beranda",
      tentang: "Tentang",
      project: "Project",
      kontak: "Kontak",
    };

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const topId = visible[0]?.target.id;
        if (topId && labelMap[topId]) {
          setActiveSection(labelMap[topId]);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.35, 0.65] }
    );
    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [isHome, pathname]);

  // Close on Escape key or outside click
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setExpanded(false);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!navRef.current) return;
      if (!navRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
        setExpanded(false);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  const showDesktopFullLinks = !compact || expanded;
  const ringR = 8.5;
  const ringCircumference = 2 * Math.PI * ringR;
  const ringOffset = ringCircumference * (1 - scrollPct / 100);

  return (
    <header
      className="pointer-events-none fixed inset-x-0 top-0 z-80 flex justify-center px-3 sm:px-4"
      style={{ paddingTop: "max(14px, env(safe-area-inset-top, 14px))" }}
    >
      <nav ref={navRef} aria-label="Navigasi utama" className="pointer-events-auto flex flex-col items-center">
        {/* Mobile (< 640px): Compact single-row pill + popover menu (zero horizontal overflow at 390px) */}
        <div className="sm:hidden">
          <div className="flex max-w-[calc(100vw-24px)] items-center gap-2 rounded-full border border-[rgba(247,244,239,0.18)] bg-[rgba(24,28,6,0.9)] p-1.5 text-[var(--bg-paper)] shadow-[0_14px_38px_rgba(22,25,5,0.28)] backdrop-blur-md">
            <Link
              aria-label="Kembali ke beranda Aby"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[rgba(247,244,239,0.08)] px-2.5 text-xs font-bold tracking-wide text-[var(--bg-paper)]"
              href="/#beranda"
              onClick={() => setMobileOpen(false)}
            >
              <BrandLogo hasLogoPng={resolvedHasLogo} size={22} variant="light" />
              <span>ABY</span>
            </Link>

            <div className="flex min-w-0 items-center gap-1.5 px-1.5">
              {compact && (
                <svg aria-hidden="true" className="h-4 w-4 shrink-0 -rotate-90" viewBox="0 0 22 22">
                  <circle
                    cx="11"
                    cy="11"
                    fill="none"
                    r={ringR}
                    stroke="rgba(247,244,239,0.22)"
                    strokeWidth="2.2"
                  />
                  <circle
                    cx="11"
                    cy="11"
                    fill="none"
                    r={ringR}
                    stroke="var(--accent-pink)"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                    strokeLinecap="round"
                    strokeWidth="2.4"
                  />
                </svg>
              )}
              <span className="truncate font-display text-xs font-semibold text-[var(--bg-paper)]">
                {activeSection}
              </span>
            </div>

            <button
              aria-controls="mobile-nav-popover"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-full bg-[rgba(247,244,239,0.12)] px-3 text-xs font-semibold text-[var(--bg-paper)] transition-colors hover:bg-[rgba(247,244,239,0.2)] active:scale-[0.97]"
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? (
                <X aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
              ) : (
                <Menu aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
              )}
            </button>
          </div>

          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                key="mobile-nav-popover"
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className="mt-2 w-[min(320px,calc(100vw-24px))] rounded-2xl border border-[rgba(247,244,239,0.18)] bg-[rgba(24,28,6,0.95)] p-2 text-[var(--bg-paper)] shadow-[0_20px_48px_rgba(22,25,5,0.38)] backdrop-blur-md"
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
                id="mobile-nav-popover"
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6, scale: 0.98 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex flex-col gap-1">
                  {NAV_LINKS.map((item) => {
                    const active = activeSection === item.label;
                    return (
                      <Link
                        key={item.id}
                        aria-current={active ? "location" : undefined}
                        className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 text-sm font-semibold transition-colors ${
                          active
                            ? "bg-[var(--bg-paper)] text-[var(--bg-olive-deep)]"
                            : "text-[var(--ink-on-dark-muted)] hover:bg-[rgba(247,244,239,0.1)] hover:text-[var(--bg-paper)]"
                        }`}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                      >
                        <span>{item.label}</span>
                        {active && (
                          <span
                            aria-hidden="true"
                            className="h-2 w-2 rounded-full bg-[var(--accent-pink)]"
                          />
                        )}
                      </Link>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Desktop (>= 640px): Dynamic Island horizontal bar with BrandLogo at y=0 and compact mode */}
        <div
          className="hidden sm:flex items-center rounded-full border border-[rgba(247,244,239,0.18)] bg-[rgba(24,28,6,0.88)] p-1.5 text-[var(--bg-paper)] shadow-[0_14px_38px_rgba(22,25,5,0.26)] backdrop-blur-md"
          onMouseEnter={() => {
            if (compact) setExpanded(true);
          }}
          onMouseLeave={() => {
            if (compact) setExpanded(false);
          }}
        >
          {!showDesktopFullLinks ? (
            <button
              aria-expanded={false}
              aria-label={`Buka menu navigasi, bagian aktif ${activeSection}`}
              className="flex min-h-[38px] items-center gap-2.5 rounded-full px-3 text-sm font-semibold text-[var(--bg-paper)] transition-colors hover:bg-[rgba(247,244,239,0.1)]"
              type="button"
              onClick={() => setExpanded(true)}
            >
              <BrandLogo hasLogoPng={resolvedHasLogo} size={22} variant="light" />
              <span className="text-xs font-bold tracking-wide text-[var(--ink-on-dark-muted)]">
                ABY
              </span>
              <span aria-hidden="true" className="h-3.5 w-px bg-[rgba(247,244,239,0.22)]" />
              {/* Dynamic Island SVG circular scroll-progress ring */}
              <svg aria-hidden="true" className="h-5 w-5 -rotate-90" viewBox="0 0 22 22">
                <circle
                  cx="11"
                  cy="11"
                  fill="none"
                  r={ringR}
                  stroke="rgba(247,244,239,0.22)"
                  strokeWidth="2.2"
                />
                <circle
                  cx="11"
                  cy="11"
                  fill="none"
                  r={ringR}
                  stroke="var(--accent-pink)"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  strokeLinecap="round"
                  strokeWidth="2.4"
                />
              </svg>
              <span className="font-display pr-1">{activeSection}</span>
            </button>
          ) : (
            <div className="flex items-center gap-1">
              <Link
                className="inline-flex min-h-[38px] items-center gap-2 rounded-full bg-[rgba(247,244,239,0.1)] px-3 text-xs font-bold tracking-wide text-[var(--bg-paper)] transition-colors hover:bg-[rgba(247,244,239,0.18)]"
                href="/#beranda"
                onClick={() => setExpanded(false)}
              >
                <BrandLogo hasLogoPng={resolvedHasLogo} size={22} variant="light" />
                <span>ABY</span>
              </Link>

              {NAV_LINKS.map((item) => {
                const active = activeSection === item.label;
                return (
                  <Link
                    key={item.id}
                    aria-current={active ? "location" : undefined}
                    className={`relative inline-flex min-h-[38px] items-center rounded-full px-3.5 text-sm font-semibold transition-colors md:px-4 ${
                      active
                        ? "text-[var(--bg-olive-deep)]"
                        : "text-[var(--ink-on-dark-muted)] hover:text-[var(--bg-paper)]"
                    }`}
                    href={item.href}
                    onClick={() => setExpanded(false)}
                  >
                    {active && (
                      <motion.span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-[var(--bg-paper)]"
                        layoutId={prefersReduced ? undefined : "dynamic-island-pill"}
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
