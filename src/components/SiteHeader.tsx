"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { IDENTITY, NAV_ROUTES } from "@/data/profile";

function isRouteActive(pathname: string | null, href: string): boolean {
  return href === "/" ? pathname === "/" : Boolean(pathname?.startsWith(href));
}

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between px-5 sm:px-8">
        <Link
          aria-label={`${IDENTITY.name} — Beranda`}
          className="inline-flex items-center gap-3 text-[var(--color-espresso)]"
          href="/"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-espresso)]"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-coral)]" />
          </span>
          <span className="font-display text-base font-extrabold tracking-tight sm:text-lg">
            ABY AMANULLAH
          </span>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1.5 md:flex">
          {NAV_ROUTES.map((route) => {
            const active = isRouteActive(pathname, route.href);
            return (
              <Link
                key={route.href}
                aria-current={active ? "page" : undefined}
                className="nav-route-link"
                href={route.href}
              >
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full ${
                    active ? "bg-[var(--color-coral)]" : "bg-[var(--color-teal)] opacity-55"
                  }`}
                />
                <span>{route.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <span className="font-code text-xs text-[var(--ink-muted)]">
            PCR · {IDENTITY.city}
          </span>
          <Link className="btn-teal !min-h-[40px] !px-5 !text-xs" href="/kontak">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--color-linen)]" />
            <span>Hubungi Aby</span>
          </Link>
        </div>

        <button
          aria-controls="mobile-route-drawer"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="btn-ghost mobile-only !px-3.5"
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? (
            <X aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
          ) : (
            <Menu aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
          )}
          <span>Menu</span>
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Navigasi mobile"
          className="mobile-only max-h-[80dvh] overflow-y-auto overscroll-contain border-b border-[var(--border-subtle)] bg-[var(--color-linen)] px-5 pb-6 pt-3 shadow-lg"
          id="mobile-route-drawer"
        >
          <ul className="flex flex-col gap-2">
            {NAV_ROUTES.map((route) => {
              const active = isRouteActive(pathname, route.href);
              return (
                <li key={route.href}>
                  <Link
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-[48px] items-center justify-between gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${
                      active
                        ? "border-[var(--color-espresso)] bg-[var(--color-espresso)] text-[var(--color-linen)]"
                        : "border-[var(--border-subtle)] bg-[var(--color-sand)] text-[var(--color-espresso)]"
                    }`}
                    href={route.href}
                    onClick={() => setMobileOpen(false)}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-code text-xs opacity-80">{route.index}</span>
                      <span>{route.label}</span>
                    </span>
                    <span className="font-code text-[11px] opacity-80">{route.artifactTitle}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
