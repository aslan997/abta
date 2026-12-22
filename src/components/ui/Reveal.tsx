"use client";

import { m, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  delay?: number;
  /** Vertical travel distance in px. */
  distance?: number;
  as?: "div" | "li" | "article";
};

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Gentle fade-and-rise as content scrolls into view. Only opacity and
 * transform animate, so there is no layout shift; with reduced motion the
 * MotionProvider strips the transform and leaves a short fade.
 */
export function Reveal({ children, className, id, delay = 0, distance = 22, as = "div" }: RevealProps) {
  const Component = as === "li" ? m.li : as === "article" ? m.article : m.div;
  return (
    <Component
      className={className}
      id={id}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </Component>
  );
}

type RevealImageProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

/**
 * A decorative line that "draws" itself from the top-left when scrolled into
 * view. clip-path works for both horizontal and vertical orientations.
 */
export function DrawLine({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <m.span
      aria-hidden="true"
      className={className}
      initial={{ clipPath: "inset(0% 100% 100% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={reduceMotion ? { duration: 0 } : { duration: 1.6, ease: EASE, delay: 0.2 }}
    />
  );
}

/** Soft clip-path "unveil" for imagery, plus a slight settle in scale. */
export function RevealImage({ children, className, delay = 0 }: RevealImageProps) {
  // clip-path is not covered by MotionConfig's reducedMotion, so make it instant.
  const reduceMotion = useReducedMotion();
  return (
    <m.div
      className={className}
      initial={{ clipPath: "inset(10% 6% 10% 6% round 28px)", opacity: 0.4 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 0px)", opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={reduceMotion ? { duration: 0 } : { duration: 1.1, ease: EASE, delay }}
    >
      {children}
    </m.div>
  );
}
