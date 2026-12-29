"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { IDENTITY, NAV_ROUTES } from "@/data/profile";

function isRouteActive(pathname: string | null, href: string): boolean {
  return href === "/" ? pathname === "/" : Boolean(pathname?.startsWith(href));
}

export function SiteHeader() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();

  const [compact, setCompact] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pinnedOpen, setPinnedOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeRoute =
    NAV_ROUTES.find((r) => isRouteActive(pathname, r.href)) ?? NAV_ROUTES[0];
  const isExpanded = !compact || hovered || pinnedOpen;

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollPct(Math.min(100, Math.max(0, Math.round((y / maxScroll) * 100))));
      setCompact(y > 200);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
    setPinnedOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setPinnedOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className="pointer-events-none fixed inset-x-0 top-0 z-80 flex flex-col items-center px-4 pt-3 sm:pt-4"
      style={{ paddingTop: "max(14px, env(safe-area-inset-top, 14px))" }}
    >
      {/* Desktop Unconventional Floating Morph Capsule Navbar (Ref 3 + Ref 1 hybrid) */}
      <div
        className="pointer-events-auto hidden md:block"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <nav
          aria-label="Navigasi utama"
          className="flex items-center rounded-full border border-[rgba(247,244,239,0.18)] bg-[rgba(30,34,4,0.88)] p-1.5 text-[var(--bg-paper)] shadow-[0_14px_38px_rgba(30,34,4,0.22)] backdrop-blur-md transition-[padding,gap] duration-300"
        >
          {/* Compact Morphed Pill State when scrolled */}
          {!isExpanded ? (
            <button
              aria-expanded={false}
              aria-label={`Buka menu navigasi, halaman aktif ${activeRoute.label}`}
              className="flex min-h-[40px] items-center gap-3 rounded-full px-4 text-sm font-medium text-[var(--bg-paper)]"
              type="button"
              onClick={() => setPinnedOpen(true)}
            >
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full bg-[var(--accent-pink)]"
              />
              <span className="font-display font-semibold">{activeRoute.label}</span>
              <span className="font-code text-xs text-[var(--ink-on-dark-muted)]">
                {String(scrollPct).padStart(2, "0")}%
              </span>
              <ChevronDown
                aria-hidden="true"
                className="h-4 w-4 text-[var(--ink-on-dark-muted)]"
                strokeWidth={1.75}
              />
            </button>
          ) : (
            <div className="flex items-center gap-1">
              <Link
                aria-label={`${IDENTITY.name} — Beranda`}
                className="mr-1 inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[rgba(247,244,239,0.1)] px-3.5 text-sm font-bold tracking-tight text-[var(--bg-paper)] transition-colors hover:bg-[rgba(247,244,239,0.18)]"
                href="/"
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[var(--accent-pink)]"
                />
                <span className="font-display">ABY</span>
              </Link>

              {NAV_ROUTES.map((route) => {
                const active = isRouteActive(pathname, route.href);
                return (
                  <Link
                    key={route.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative inline-flex min-h-[40px] items-center rounded-full px-4 text-sm font-medium transition-colors ${
                      active
                        ? "text-[var(--bg-olive)]"
                        : "text-[var(--ink-on-dark-muted)] hover:text-[var(--bg-paper)]"
                    }`}
                    href={route.href}
                  >
                    {active && (
                      <motion.span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-[var(--bg-paper)]"
                        layoutId={prefersReduced ? undefined : "active-capsule-pill"}
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative z-10">{route.label}</span>
                  </Link>
                );
              })}

              {compact && pinnedOpen && (
                <button
                  aria-label="Kecilkan bilah navigasi"
                  className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink-on-dark-muted)] hover:bg-[rgba(247,244,239,0.14)] hover:text-[var(--bg-paper)]"
                  type="button"
                  onClick={() => setPinnedOpen(false)}
                >
                  <X aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                </button>
              )}
            </div>
          )}
        </nav>
      </div>

      {/* Mobile Floating Capsule + Tactile Drawer */}
      <div className="pointer-events-auto mobile-only w-full max-w-[390px]">
        <div className="flex items-center justify-between rounded-full border border-[rgba(247,244,239,0.18)] bg-[rgba(30,34,4,0.92)] px-3 py-1.5 text-[var(--bg-paper)] shadow-[0_12px_28px_rgba(30,34,4,0.22)] backdrop-blur-md">
          <Link
            aria-label={`${IDENTITY.name} — Beranda`}
            className="inline-flex min-h-[44px] items-center gap-2.5 pl-2 text-sm font-bold"
            href="/"
          >
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[var(--accent-pink)]" />
            <span className="font-display">ABY</span>
            <span className="text-xs font-normal text-[var(--ink-on-dark-muted)]">
              / {activeRoute.label}
            </span>
          </Link>

          <button
            aria-controls="mobile-capsule-drawer"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[rgba(247,244,239,0.12)] px-4 text-xs font-semibold text-[var(--bg-paper)]"
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            ) : (
              <Menu aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            )}
            <span>Menu</span>
          </button>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Navigasi mobile"
            className="mt-2.5 max-h-[75dvh] overflow-y-auto overscroll-contain rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-paper)] p-3 shadow-2xl"
            id="mobile-capsule-drawer"
          >
            <ul className="space-y-1.5">
              {NAV_ROUTES.map((route) => {
                const active = isRouteActive(pathname, route.href);
                return (
                  <li key={route.href}>
                    <Link
                      aria-current={active ? "page" : undefined}
                      className={`flex min-h-[48px] items-center justify-between gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition-colors ${
                        active
                          ? "bg-[var(--bg-olive)] text-[var(--bg-paper)]"
                          : "bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                      }`}
                      href={route.href}
                      onClick={() => setMobileOpen(false)}
                    >
                      <span>{route.label}</span>
                      <span className="text-xs font-normal opacity-80">{route.artifactTitle}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
