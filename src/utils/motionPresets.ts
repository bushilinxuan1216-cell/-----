import type { Variants } from "framer-motion";

export const silkyEase: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const slowEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const titleReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 118,
    scale: 0.9,
    filter: "blur(18px)",
    clipPath: "inset(0 0 100% 0)",
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: 1.15, ease: silkyEase },
  },
};

export const copyReveal: Variants = {
  hidden: { opacity: 0, y: 48, filter: "blur(12px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.95, ease: silkyEase },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.18,
      staggerChildren: 0.16,
    },
  },
};

export const cardReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 92,
    scale: 0.94,
    filter: "blur(14px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 1.05, ease: slowEase },
  },
};

export const visualReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 72,
    scale: 1.12,
    filter: "blur(18px)",
    clipPath: "inset(0 0 100% 0 round 20px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    clipPath: "inset(0 0 0% 0 round 20px)",
    transition: { duration: 1.15, ease: silkyEase },
  },
};
