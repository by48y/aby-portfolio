"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";

export function PageTransitionShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();

  // Avoid animating SSR/initial paint when preference is unknown or reduced,
  // and never translate <main> vertically so position:sticky and ScrollTrigger stay exact.
  if (prefersReduced !== false) {
    return <main id="main-content">{children}</main>;
  }

  return (
    <motion.main
      key={pathname}
      animate={{ opacity: 1 }}
      id="main-content"
      initial={{ opacity: 0 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      onAnimationComplete={() => ScrollTrigger.refresh()}
    >
      {children}
    </motion.main>
  );
}
