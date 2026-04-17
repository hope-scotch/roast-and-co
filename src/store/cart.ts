"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = {
  slug: string;
  name: string;
  weight: string;
  priceCents: number;
  image: string;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeItem: (slug: string, weight: string) => void;
  updateQuantity: (slug: string, weight: string, quantity: number) => void;
  clear: () => void;
};

const keyOf = (slug: string, weight: string) => `${slug}::${weight}`;

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set((s) => ({ isOpen: !s.isOpen })),
      addItem: (item, quantity = 1) => {
        const existing = get().items.find(
          (i) => keyOf(i.slug, i.weight) === keyOf(item.slug, item.weight)
        );
        if (existing) {
          set({
            items: get().items.map((i) =>
              keyOf(i.slug, i.weight) === keyOf(item.slug, item.weight)
                ? { ...i, quantity: i.quantity + quantity }
                : i
            ),
            isOpen: true,
          });
        } else {
          set({
            items: [...get().items, { ...item, quantity }],
            isOpen: true,
          });
        }
      },
      removeItem: (slug, weight) =>
        set({
          items: get().items.filter(
            (i) => keyOf(i.slug, i.weight) !== keyOf(slug, weight)
          ),
        }),
      updateQuantity: (slug, weight, quantity) => {
        if (quantity <= 0) {
          get().removeItem(slug, weight);
          return;
        }
        set({
          items: get().items.map((i) =>
            keyOf(i.slug, i.weight) === keyOf(slug, weight)
              ? { ...i, quantity }
              : i
          ),
        });
      },
      clear: () => set({ items: [] }),
    }),
    {
      name: "roast-co-cart",
      partialize: (state) => ({ items: state.items }),
    }
  )
);

export const selectSubtotalCents = (state: CartState) =>
  state.items.reduce((sum, i) => sum + i.priceCents * i.quantity, 0);

export const selectItemCount = (state: CartState) =>
  state.items.reduce((sum, i) => sum + i.quantity, 0);
