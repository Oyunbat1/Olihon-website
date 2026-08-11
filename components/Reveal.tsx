"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const container = (stagger: number, delay: number): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

const maskChild: Variants = {
  hidden: { y: "115%" },
  visible: { y: "0%", transition: { duration: 1, ease: EASE } },
};

const fadeChild: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
};

/**
 * Masked line reveal — the olivierlarose/text-mask-animation technique:
 * each line sits in its own overflow-hidden box (`.mask-box`, globals.css)
 * and only the line itself travels, curtain-style, rather than fading.
 *
 * The viewport trigger deliberately sits on this outer element, never on the
 * translated child: IntersectionObserver clips a target by every ancestor's
 * overflow before measuring it, and the pre-animation child lies entirely
 * outside its mask — so a `whileInView` placed on it would never fire.
 */
export function RevealLines({
  lines,
  className = "",
  stagger = 0.09,
  delay = 0,
  amount = 0.4,
}: {
  lines: readonly string[];
  className?: string;
  stagger?: number;
  delay?: number;
  amount?: number;
}) {
  return (
    <motion.span
      variants={container(stagger, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      className={`block ${className}`}
    >
      {lines.map((line, i) => (
        <span key={`${line}-${i}`} className="mask-box block">
          <motion.span variants={maskChild} className="block">
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/** Fade-and-rise container for body copy, cards and small print. */
export function Rise({
  children,
  className = "",
  delay = 0,
  stagger = 0.08,
  amount = 0.25,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
  amount?: number;
}) {
  return (
    <motion.div
      variants={container(stagger, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Child of <Rise>. */
export function RiseItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div variants={fadeChild} className={className}>
      {children}
    </motion.div>
  );
}
