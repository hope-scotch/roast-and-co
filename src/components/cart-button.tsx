"use client";

import { ShoppingBag } from "lucide-react";
import { useCart, selectItemCount } from "@/store/cart";
import { cn } from "@/lib/utils";

export function CartButton({ className }: { className?: string }) {
  const open = useCart((s) => s.open);
  const count = useCart(selectItemCount);

  return (
    <button
      type="button"
      onClick={open}
      aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}
      className={cn(
        "relative inline-flex h-10 w-10 items-center justify-center rounded-full text-ink hover:text-amber hover:bg-bg-soft cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber",
        className
      )}
    >
      <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.75} />
      {count > 0 && (
        <span className="absolute -top-0.5 -right-0.5 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-amber px-1 text-[10px] font-semibold text-bg tabular-nums">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </button>
  );
}
