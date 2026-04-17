"use client";

import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { useCart } from "@/store/cart";
import { formatPrice, cn } from "@/lib/utils";

export function ProductDetailActions({ product }: { product: Product }) {
  const [weight, setWeight] = useState(product.defaultWeight);
  const [qty, setQty] = useState(1);
  const addItem = useCart((s) => s.addItem);

  const selected =
    product.sizes.find((s) => s.weight === weight) ?? product.sizes[0];

  const handleAdd = () => {
    addItem(
      {
        slug: product.slug,
        name: product.name,
        weight: selected.weight,
        priceCents: selected.priceCents,
        image: product.image,
      },
      qty
    );
  };

  return (
    <div className="flex flex-col gap-8">
      <div>
        <div className="flex items-baseline justify-between">
          <span className="eyebrow">Size</span>
          <span className="price text-2xl text-ink">
            {formatPrice(selected.priceCents)}
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {product.sizes.map((s) => {
            const active = s.weight === weight;
            return (
              <button
                key={s.weight}
                type="button"
                onClick={() => setWeight(s.weight)}
                aria-pressed={active}
                className={cn(
                  "flex flex-col items-center justify-center rounded-md border px-3 py-3 transition-all cursor-pointer",
                  active
                    ? "border-amber bg-amber/10 text-ink"
                    : "border-line text-ink-muted hover:border-ink/40 hover:text-ink"
                )}
              >
                <span className="font-display text-sm text-ink">
                  {s.weight}
                </span>
                <span className="mt-0.5 text-[10px] tabular-nums text-ink-muted">
                  {formatPrice(s.priceCents)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <span className="eyebrow">Quantity</span>
        <div className="mt-3 inline-flex items-center border border-line rounded-full">
          <button
            onClick={() => setQty((v) => Math.max(1, v - 1))}
            aria-label="Decrease quantity"
            className="h-10 w-10 inline-flex items-center justify-center text-ink-muted hover:text-ink cursor-pointer"
          >
            −
          </button>
          <span className="px-4 tabular-nums text-ink min-w-[2.5rem] text-center">
            {qty}
          </span>
          <button
            onClick={() => setQty((v) => v + 1)}
            aria-label="Increase quantity"
            className="h-10 w-10 inline-flex items-center justify-center text-ink-muted hover:text-ink cursor-pointer"
          >
            +
          </button>
        </div>
      </div>

      <Button size="lg" onClick={handleAdd} className="w-full">
        <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
        Add to bag · {formatPrice(selected.priceCents * qty)}
      </Button>
    </div>
  );
}
