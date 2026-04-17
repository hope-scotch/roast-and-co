"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  useCart,
  selectSubtotalCents,
  selectItemCount,
} from "@/store/cart";
import { formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const isOpen = useCart((s) => s.isOpen);
  const close = useCart((s) => s.close);
  const items = useCart((s) => s.items);
  const updateQuantity = useCart((s) => s.updateQuantity);
  const removeItem = useCart((s) => s.removeItem);
  const subtotal = useCart(selectSubtotalCents);
  const count = useCart(selectItemCount);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = async () => {
    if (items.length === 0) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        throw new Error(data.error || "Checkout failed");
      }
      window.location.href = data.url;
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Something went wrong, try again."
      );
      setLoading(false);
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={(v) => (v ? undefined : close())}>
      <SheetContent side="right" className="flex flex-col p-0">
        <SheetHeader className="px-6 pt-6 pb-4">
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-amber" strokeWidth={1.75} />
            Your bag
            {count > 0 && (
              <span className="text-ink-muted font-sans text-sm font-normal">
                · {count} item{count === 1 ? "" : "s"}
              </span>
            )}
          </SheetTitle>
          <SheetDescription>
            Complimentary shipping on orders over $50.
          </SheetDescription>
        </SheetHeader>
        <Separator />

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center gap-3">
            <div className="h-14 w-14 rounded-full bg-bg-raised flex items-center justify-center">
              <ShoppingBag
                className="h-6 w-6 text-ink-faint"
                strokeWidth={1.5}
              />
            </div>
            <p className="font-display text-xl text-ink">Your bag is empty</p>
            <p className="text-sm text-ink-muted max-w-xs">
              Browse the shop and add your first bag of beans.
            </p>
            <Button
              variant="outline"
              onClick={close}
              className="mt-3"
            >
              Continue shopping
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-5">
              {items.map((item) => (
                <li
                  key={`${item.slug}-${item.weight}`}
                  className="flex gap-4"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={close}
                    className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md bg-bg-raised cursor-pointer"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </Link>
                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={close}
                          className="font-display text-base text-ink hover:text-amber transition-colors cursor-pointer truncate block"
                        >
                          {item.name}
                        </Link>
                        <div className="mt-0.5 text-xs text-ink-muted">
                          {item.weight}
                        </div>
                      </div>
                      <button
                        onClick={() => removeItem(item.slug, item.weight)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1 -m-1 text-ink-faint hover:text-ink cursor-pointer transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <QtyStepper
                        value={item.quantity}
                        onChange={(q) =>
                          updateQuantity(item.slug, item.weight, q)
                        }
                      />
                      <span className="price text-sm text-ink">
                        {formatPrice(item.priceCents * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-line px-6 py-5 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-ink-muted">Subtotal</span>
                <span className="price text-lg text-ink">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <div className="text-xs text-ink-faint">
                Shipping and taxes calculated at checkout.
              </div>
              {error && (
                <div
                  role="alert"
                  className="text-xs text-red-300/90 bg-red-900/20 border border-red-900/40 rounded-md px-3 py-2"
                >
                  {error}
                </div>
              )}
              <Button
                onClick={handleCheckout}
                disabled={loading}
                size="lg"
                className="w-full"
              >
                {loading ? "Redirecting..." : "Checkout"}
              </Button>
              <button
                onClick={close}
                className="w-full text-center text-xs text-ink-muted hover:text-ink cursor-pointer transition-colors py-1"
              >
                Continue shopping
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

function QtyStepper({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="inline-flex items-center border border-line rounded-full">
      <button
        onClick={() => onChange(value - 1)}
        aria-label="Decrease quantity"
        className="h-7 w-7 inline-flex items-center justify-center text-ink-muted hover:text-ink cursor-pointer transition-colors"
      >
        <Minus className="h-3 w-3" />
      </button>
      <span className="px-2 text-xs tabular-nums text-ink min-w-[1.5rem] text-center">
        {value}
      </span>
      <button
        onClick={() => onChange(value + 1)}
        aria-label="Increase quantity"
        className="h-7 w-7 inline-flex items-center justify-center text-ink-muted hover:text-ink cursor-pointer transition-colors"
      >
        <Plus className="h-3 w-3" />
      </button>
    </div>
  );
}
