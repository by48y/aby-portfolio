"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { id: "karya", label: "Karya" },
  { id: "nilai", label: "Nilai" },
  { id: "proses", label: "Proses" },
  { id: "tentang", label: "Tentang" },
  { id: "sertifikat", label: "Sertifikat" },
  { id: "kontak", label: "Kontak" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <div className="mx-auto flex h-full w-full max-w-[1320px] items-center justify-between px-5 sm:px-8 md:px-12">
        <a
          className="font-display text-base font-semibold tracking-[-0.025em] text-[#0F1A2B] transition-colors duration-150 hover:text-[#0B6E8C] touch-manipulation"
          href="#hero-name"
          translate="no"
        >
          Aby Amanullah
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                className="nav-link"
                data-active={isActive}
                href={`#${item.id}`}
                key={item.id}
              >
                <span>{item.label}</span>
                {isActive ? (
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-1 h-[2px] rounded-full bg-[#0B6E8C]"
                    layoutId="activeNavUnderline"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 34 }
                    }
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        <button
          aria-controls="mobile-nav-drawer"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="btn-ghost mobile-only"
          onClick={() => setMenuOpen((prev) => !prev)}
          type="button"
        >
          {menuOpen ? <X aria-hidden="true" size={18} /> : <Menu aria-hidden="true" size={18} />}
        </button>
      </div>

      {/* Compositor-friendly scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#0B6E8C]/75"
        style={{ scaleX: shouldReduceMotion ? scrollYProgress : scaleX }}
      />

      {menuOpen ? (
        <nav
          aria-label="Navigasi seluler"
          className="max-h-[calc(100svh-56px)] overflow-y-auto overscroll-contain border-b border-[#CED8E3] bg-[#F7F9FB]/98 px-5 py-4 shadow-sm md:hidden"
          id="mobile-nav-drawer"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  className="block rounded-md px-3 py-2.5 text-sm font-medium text-[#0F1A2B] touch-manipulation hover:bg-[#E2E9F0]"
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
