"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import type { Product } from "@/lib/products";
import { useCart } from "@/store/cart";
import { formatPrice } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCart((s) => s.addItem);
  const defaultSize =
    product.sizes.find((s) => s.weight === product.defaultWeight) ??
    product.sizes[0];

  /* 3-D tilt ─────────────────────────────────────────────────── */
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [8, -8]), {
    stiffness: 160,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-8, 8]), {
    stiffness: 160,
    damping: 18,
  });
  const shineX = useTransform(mx, (v) => `${v * 100}%`);
  const shineY = useTransform(my, (v) => `${v * 100}%`);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  }
  function handleMouseLeave() {
    mx.set(0.5);
    my.set(0.5);
  }

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      slug: product.slug,
      name: product.name,
      weight: defaultSize.weight,
      priceCents: defaultSize.priceCents,
      image: product.image,
    });
  };

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block cursor-pointer focus-visible:outline-none"
      style={{ perspective: 1000 }}
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        whileHover={{ z: 10 }}
        className="relative"
      >
        {/* image ──────────────────────────────────────────────── */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-bg-raised rounded-sm">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
          />

          {/* gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent opacity-80" />

          {/* shine layer */}
          <motion.div
            aria-hidden
            className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-soft-light"
            style={{
              background: `radial-gradient(circle at ${shineX.get()} ${shineY.get()}, rgba(255,255,255,0.3) 0%, transparent 55%)`,
            }}
          />

          {/* roast chip */}
          <div className="absolute top-4 left-4" style={{ transform: "translateZ(20px)" }}>
            <span className="inline-flex items-center rounded-full border border-ink/20 bg-bg/40 backdrop-blur-md px-2.5 py-0.5 text-[10px] tracking-widest uppercase text-cream">
              {product.roast}
            </span>
          </div>

          {/* add to cart */}
          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Add ${product.name} to cart`}
            style={{ transform: "translateZ(30px)" }}
            className="absolute bottom-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream text-bg opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-amber transition-all duration-300 cursor-pointer focus-visible:opacity-100 focus-visible:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            <Plus className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>

        {/* meta ────────────────────────────────────────────────── */}
        <div className="pt-5 pb-2 flex items-start justify-between gap-4" style={{ transform: "translateZ(10px)" }}>
          <div className="min-w-0">
            <h3 className="font-display text-lg sm:text-xl text-ink tracking-tight transition-colors group-hover:text-amber">
              {product.name}
            </h3>
            <p className="mt-1 text-xs text-ink-muted truncate">
              {product.origin} · {defaultSize.weight}
            </p>
          </div>
          <span className="price text-base text-ink whitespace-nowrap">
            {formatPrice(defaultSize.priceCents)}
          </span>
        </div>
      </motion.div>
    </Link>
  );
}
