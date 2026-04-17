"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

/* ── Curtain wipe: text slides up from behind a clipping mask ── */
const curtainVariants: Variants = {
  hidden: { clipPath: "inset(0 0 100% 0)", opacity: 0, y: 20 },
  shown: {
    clipPath: "inset(0 0 0% 0)",
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
  },
};

/* ── Standard fade-up (for body text / cards) ────────────────── */
const fadeVariants: Variants = {
  hidden: { opacity: 0, y: 32, filter: "blur(4px)" },
  shown: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

/* ── Scale-in (for cards / images) ──────────────────────────── */
const scaleVariants: Variants = {
  hidden: { opacity: 0, scale: 0.88, y: 24 },
  shown: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

type RevealVariant = "curtain" | "fade" | "scale";

const variantMap: Record<RevealVariant, Variants> = {
  curtain: curtainVariants,
  fade: fadeVariants,
  scale: scaleVariants,
};

export function Reveal({
  children,
  delay = 0,
  className,
  once = true,
  variant = "fade",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  once?: boolean;
  variant?: RevealVariant;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="shown"
      viewport={{ once, amount: 0.12 }}
      variants={variantMap[variant]}
      transition={{ delay: delay / 1000 }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
