"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/magnetic-button";

/* Load Three.js canvas only on client — never SSR */
const CoffeeScene = dynamic(
  () => import("@/components/coffee-scene").then((m) => m.CoffeeScene),
  { ssr: false }
);

/* ─── Animation variants ────────────────────────────────────── */
const stagger: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.13, delayChildren: 0.15 } },
};

const line: Variants = {
  hidden: { opacity: 0, y: 32, filter: "blur(6px)" },
  shown: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
};

const sceneReveal: Variants = {
  hidden: { opacity: 0, scale: 0.88 },
  shown: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.2 },
  },
};

/* ─── Component ─────────────────────────────────────────────── */
export function Hero() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  /* parallax layers */
  const bgY        = useTransform(scrollYProgress, [0, 1], ["0%",   "22%"]);
  const bgScale    = useTransform(scrollYProgress, [0, 1], [1,      1.14]);
  const contentY   = useTransform(scrollYProgress, [0, 1], ["0%",  "-28%"]);
  const sceneY     = useTransform(scrollYProgress, [0, 1], ["0%",   "15%"]);
  const overlayOp  = useTransform(scrollYProgress, [0, 1], [1,      0.55]);

  return (
    <section
      ref={ref}
      className="relative -mt-[72px] h-[100vh] min-h-[720px] w-full overflow-hidden bg-bg"
    >
      {/* ── Parallax background image ────────────────────────── */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=2400&auto=format&fit=crop"
          alt=""
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* ── Gradient overlays ────────────────────────────────── */}
      <motion.div
        style={{ opacity: overlayOp }}
        className="absolute inset-0 bg-bg/50"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-bg/60 via-transparent to-bg" />
      <div className="absolute inset-0 bg-gradient-to-r from-bg/90 via-bg/30 to-transparent" />

      {/* ── 3-D Coffee Scene (right column) ──────────────────── */}
      <motion.div
        variants={sceneReveal}
        initial="hidden"
        animate="shown"
        style={{ y: sceneY }}
        className="absolute inset-y-0 right-0 w-full md:w-1/2 lg:w-[55%] pointer-events-none"
      >
        {/* outer glow behind canvas */}
        <div className="absolute inset-0 bg-amber/5 blur-[80px]" />
        <CoffeeScene />
      </motion.div>

      {/* ── Hero content (left column) ───────────────────────── */}
      <motion.div
        style={{ y: contentY }}
        className="relative h-full container flex flex-col justify-center gap-10 pt-28 pb-20 lg:py-0 max-w-2xl"
      >
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="shown"
          className="flex flex-col"
        >
          {/* eyebrow */}
          <motion.span variants={line} className="eyebrow text-amber/90 mb-6">
            <span className="h-px w-8 bg-amber inline-block" />
            Est. 2014 · Brooklyn
          </motion.span>

          {/* headline */}
          <motion.h1
            variants={line}
            className="font-display text-5xl sm:text-6xl lg:text-[5.5rem] leading-[1.0] tracking-tight text-cream"
          >
            Slow coffee,
            <br />
            <span className="italic text-amber-soft">patiently</span>{" "}
            roasted.
          </motion.h1>

          {/* subheading */}
          <motion.p
            variants={line}
            className="mt-7 max-w-md text-base sm:text-lg text-ink-muted leading-relaxed"
          >
            Six single-origins and house blends, roasted to order the morning
            your package ships. No shortcuts, no stale shelves.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={line}
            className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-3"
          >
            <MagneticButton>
              <Button size="lg" asChild>
                <Link href="#shop">Shop now</Link>
              </Button>
            </MagneticButton>

            <Button variant="ghost" size="lg" asChild>
              <Link href="#shop" className="text-ink hover:text-amber">
                Our story →
              </Link>
            </Button>
          </motion.div>

          {/* social proof strip */}
          <motion.div
            variants={line}
            className="mt-12 flex items-center gap-6 text-[11px] tracking-widest uppercase text-ink-faint"
          >
            <span>Roasted weekly</span>
            <span className="h-3 w-px bg-line inline-block" />
            <span>Ships in 24h</span>
            <span className="h-3 w-px bg-line inline-block" />
            <span>Free over $50</span>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* ── Scroll cue ───────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.7 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 text-ink-faint"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <motion.span
          animate={{ scaleY: [0.3, 1, 0.3], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="block h-10 w-px bg-ink-faint origin-top"
        />
      </motion.div>
    </section>
  );
}
