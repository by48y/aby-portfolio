"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const SECTION_LINKS = [
  { id: "tentang", label: "Tentang", href: "/#tentang" },
  { id: "project", label: "Project", href: "/#project" },
  { id: "kontak", label: "Kontak", href: "/#kontak" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const isHome = pathname === "/";

  const [compact, setCompact] = useState(false);
  const [expanded, setExpanded] = useState(false);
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
    if (!isHome) {
      if (pathname?.startsWith("/karya")) setActiveSection("Project");
      else if (pathname?.startsWith("/tentang")) setActiveSection("Tentang");
      else if (pathname?.startsWith("/kontak")) setActiveSection("Kontak");
      else setActiveSection("Beranda");
      return;
    }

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

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpanded(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const showFullLinks = !compact || expanded;
  const ringR = 8.5;
  const ringCircumference = 2 * Math.PI * ringR;
  const ringOffset = ringCircumference * (1 - scrollPct / 100);

  return (
    <header
      className="pointer-events-none fixed inset-x-0 top-0 z-80 flex justify-center px-4"
      style={{ paddingTop: "max(14px, env(safe-area-inset-top, 14px))" }}
    >
      <nav
        aria-label="Navigasi utama"
        className="pointer-events-auto flex items-center rounded-full border border-[rgba(247,244,239,0.18)] bg-[rgba(24,28,6,0.88)] p-1.5 text-[var(--bg-paper)] shadow-[0_14px_38px_rgba(22,25,5,0.26)] backdrop-blur-md"
        onMouseEnter={() => {
          if (compact) setExpanded(true);
        }}
        onMouseLeave={() => {
          if (compact) setExpanded(false);
        }}
      >
        {!showFullLinks ? (
          <button
            aria-expanded={false}
            aria-label={`Buka menu navigasi, bagian aktif ${activeSection}`}
            className="flex min-h-[38px] items-center gap-2.5 rounded-full px-3.5 text-sm font-semibold text-[var(--bg-paper)]"
            type="button"
            onClick={() => setExpanded(true)}
          >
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
            <span className="font-display">{activeSection}</span>
            <Menu aria-hidden="true" className="h-3.5 w-3.5 opacity-70 md:hidden" strokeWidth={1.75} />
          </button>
        ) : (
          <div className="flex items-center gap-1">
            {compact && (
              <Link
                className="inline-flex min-h-[38px] items-center gap-2 rounded-full bg-[rgba(247,244,239,0.1)] px-3.5 text-xs font-bold tracking-wide text-[var(--bg-paper)] hover:bg-[rgba(247,244,239,0.18)]"
                href="/#beranda"
                onClick={() => setExpanded(false)}
              >
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--accent-pink)]" />
                <span>ABY</span>
              </Link>
            )}

            {SECTION_LINKS.map((item) => {
              const active = activeSection === item.label;
              return (
                <Link
                  key={item.id}
                  aria-current={active ? "location" : undefined}
                  className={`relative inline-flex min-h-[40px] items-center rounded-full px-4 text-sm font-semibold transition-colors sm:px-5 ${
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

            {compact && (
              <button
                aria-label="Kecilkan menu navigasi"
                className="ml-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--ink-on-dark-muted)] hover:bg-[rgba(247,244,239,0.14)] hover:text-[var(--bg-paper)] md:hidden"
                type="button"
                onClick={() => setExpanded(false)}
              >
                <X aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
              </button>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}
