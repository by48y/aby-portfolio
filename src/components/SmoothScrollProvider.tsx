"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    // Official GSAP ScrollTrigger + Lenis synchronization
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const teardownLenis = () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };

    const onReducedMotionChange = () => {
      if (mq.matches) teardownLenis();
    };
    mq.addEventListener("change", onReducedMotionChange);

    // Smooth in-page hash anchor navigation coordinated through Lenis (supports #id and /#id on home)
    const onAnchorClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest("a");
      if (!target) return;
      const href = target.getAttribute("href");
      if (!href) return;
      let hashId = "";
      if (href.startsWith("#") && href.length > 1) {
        hashId = href.slice(1);
      } else if (href.startsWith("/#") && href.length > 2 && window.location.pathname === "/") {
        hashId = href.slice(2);
      } else {
        return;
      }
      const dest = document.getElementById(hashId);
      if (!dest) return;
      event.preventDefault();
      if (lenisRef.current) {
        lenisRef.current.scrollTo(dest, { offset: hashId === "beranda" ? 0 : -24 });
      } else {
        dest.scrollIntoView({ behavior: "auto" });
      }
    };
    document.addEventListener("click", onAnchorClick);

    let alive = true;
    document.fonts?.ready.then(() => {
      if (alive) ScrollTrigger.refresh();
    });

    return () => {
      alive = false;
      mq.removeEventListener("change", onReducedMotionChange);
      document.removeEventListener("click", onAnchorClick);
      teardownLenis();
    };
  }, []);

  // Honor fragment deep links (e.g. /karya#proyeksi) on multi-page route transitions
  useEffect(() => {
    const hash = window.location.hash;
    const rafId = window.requestAnimationFrame(() => {
      if (hash && hash.length > 1) {
        const target = document.getElementById(hash.slice(1));
        if (target) {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(target, { offset: -88, immediate: true });
          } else {
            target.scrollIntoView({ behavior: "auto" });
          }
          ScrollTrigger.refresh();
          return;
        }
      }
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
      ScrollTrigger.refresh();
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [pathname]);

  return <>{children}</>;
}
