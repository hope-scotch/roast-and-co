"use client";

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";

// Spotlight product featured in the hero. Tilts with cursor via 3D transforms.
export function HeroProductCard() {
  const rotateX = useSpring(useMotionValue(0), { stiffness: 140, damping: 14 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 140, damping: 14 });
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  const shineX = useTransform(mx, (v) => `${v * 100}%`);
  const shineY = useTransform(my, (v) => `${v * 100}%`);

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mx.set(x);
    my.set(y);
    rotateY.set((x - 0.5) * 14);
    rotateX.set(-(y - 0.5) * 14);
  }

  function handleLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: -2 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
      style={{ perspective: 1200 }}
      className="relative w-[280px] sm:w-[340px] lg:w-[380px]"
    >
      <motion.div
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative group"
      >
        {/* halo */}
        <div className="absolute -inset-10 bg-amber/20 blur-3xl rounded-full -z-10" />

        <Link
          href="/products/dusk-blend"
          className="relative block rounded-2xl overflow-hidden border border-ink/10 bg-gradient-to-br from-[#221a13] to-[#0e0a07] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] cursor-pointer"
          aria-label="View Dusk Blend"
        >
          <div
            className="relative aspect-[4/5] w-full"
            style={{ transform: "translateZ(40px)" }}
          >
            <Image
              src="https://images.unsplash.com/photo-1610889556528-9a770e32642f?q=80&w=1200&auto=format&fit=crop"
              alt="Dusk Blend coffee"
              fill
              priority
              sizes="(min-width: 1024px) 380px, 340px"
              className="object-cover"
            />
            {/* shine */}
            <motion.div
              aria-hidden
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-soft-light"
              style={{
                background: `radial-gradient(circle at ${shineX.get()} ${shineY.get()}, rgba(255,255,255,0.35) 0%, transparent 40%)`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </div>

          <div
            className="absolute left-5 top-5 inline-flex items-center rounded-full border border-white/15 bg-black/40 backdrop-blur-md px-2.5 py-0.5 text-[10px] tracking-[0.2em] uppercase text-cream"
            style={{ transform: "translateZ(60px)" }}
          >
            Featured · Medium-Dark
          </div>

          <div
            className="absolute left-5 right-5 bottom-5 flex items-end justify-between gap-4"
            style={{ transform: "translateZ(60px)" }}
          >
            <div>
              <div className="eyebrow text-amber/80 mb-1.5">House Blend</div>
              <div className="font-display text-2xl text-cream leading-tight">
                Dusk Blend
              </div>
              <div className="mt-1 text-xs text-ink-muted">
                Cocoa · Molasses · 250g
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <span className="price text-xl text-cream">$18</span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-cream text-bg transition-colors group-hover:bg-amber">
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </span>
            </div>
          </div>
        </Link>
      </motion.div>
    </motion.div>
  );
}
