"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const TOKYO_EASE = [0.16, 1, 0.3, 1] as const;

export interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  pop?: boolean;
}

export function RevealOnScroll({
  children,
  className = "",
  delay = 0,
  y = 14,
  pop = false,
}: RevealOnScrollProps) {
  const prefersReduced = useReducedMotion();
  const safeY = Math.min(18, Math.max(-18, y));
  const initialScale = pop ? 0.97 : 1;

  return (
    <motion.div
      animate={prefersReduced ? { opacity: 1, y: 0, scale: 1 } : undefined}
      className={className}
      initial={
        prefersReduced
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: safeY, scale: initialScale }
      }
      transition={
        prefersReduced
          ? { duration: 0 }
          : { duration: 0.44, delay, ease: TOKYO_EASE }
      }
      viewport={{ once: true, amount: "some" }}
      whileInView={prefersReduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
    >
      {children}
    </motion.div>
  );
}

export interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}

export function StaggerGroup({
  children,
  className = "",
  staggerDelay = 0.06,
}: StaggerGroupProps) {
  const prefersReduced = useReducedMotion();

  const groupVariants: Variants = {
    hidden: {},
    visible: {
      transition: prefersReduced
        ? { staggerChildren: 0, delayChildren: 0 }
        : { staggerChildren: staggerDelay },
    },
  };

  return (
    <motion.div
      animate={prefersReduced ? "visible" : undefined}
      className={className}
      initial={prefersReduced ? "visible" : "hidden"}
      variants={groupVariants}
      viewport={{ once: true, amount: "some" }}
      whileInView={prefersReduced ? undefined : "visible"}
    >
      {children}
    </motion.div>
  );
}

export interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  pop?: boolean;
}

export function StaggerItem({ children, className = "", pop = false }: StaggerItemProps) {
  const prefersReduced = useReducedMotion();
  const initialScale = pop ? 0.97 : 1;

  const itemVariants: Variants = {
    hidden: prefersReduced
      ? { opacity: 1, y: 0, scale: 1 }
      : { opacity: 0, y: 14, scale: initialScale },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: prefersReduced
        ? { duration: 0 }
        : { duration: 0.4, ease: TOKYO_EASE },
    },
  };

  return (
    <motion.div
      animate={prefersReduced ? { opacity: 1, y: 0, scale: 1 } : undefined}
      className={className}
      initial={prefersReduced ? { opacity: 1, y: 0, scale: 1 } : undefined}
      transition={prefersReduced ? { duration: 0 } : undefined}
      variants={itemVariants}
    >
      {children}
    </motion.div>
  );
}

export interface TactilePressProps {
  children: ReactNode;
  className?: string;
}

export function TactilePress({ children, className = "" }: TactilePressProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      transition={prefersReduced ? { duration: 0 } : { duration: 0.2, ease: TOKYO_EASE }}
      whileHover={prefersReduced ? undefined : { scale: 1.015 }}
      whileTap={prefersReduced ? undefined : { scale: 0.975 }}
    >
      {children}
    </motion.div>
  );
}
