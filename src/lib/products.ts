export type ProductSize = {
  weight: string; // "250g"
  priceCents: number;
};

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  origin: string;
  roast: "Light" | "Medium" | "Medium-Dark" | "Dark";
  tastingNotes: string[];
  description: string;
  defaultWeight: string;
  sizes: ProductSize[];
  image: string;
};

export const products: Product[] = [
  {
    slug: "morning-ember",
    name: "Morning Ember",
    tagline: "Bright, honeyed, citrus-forward",
    origin: "Yirgacheffe, Ethiopia",
    roast: "Light",
    tastingNotes: ["Bergamot", "Honeycomb", "Jasmine"],
    description:
      "A washed Ethiopian yirgacheffe that opens with bergamot and closes on dried apricot. Delicate body, crystalline acidity — made for pour-over Sundays.",
    defaultWeight: "250g",
    sizes: [
      { weight: "250g", priceCents: 2200 },
      { weight: "500g", priceCents: 3900 },
      { weight: "1kg", priceCents: 7200 },
    ],
    image:
      "https://images.unsplash.com/photo-1587049352851-8d4e89133924?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "dusk-blend",
    name: "Dusk Blend",
    tagline: "Cocoa, molasses, a slow finish",
    origin: "Colombia · Brazil",
    roast: "Medium-Dark",
    tastingNotes: ["Dark chocolate", "Walnut", "Brown sugar"],
    description:
      "Our house blend — 70% Colombian Huila, 30% natural Brazil. Built for milk drinks and evening espressos; balanced enough to drink black, rich enough to stand up to oat.",
    defaultWeight: "250g",
    sizes: [
      { weight: "250g", priceCents: 1800 },
      { weight: "500g", priceCents: 3200 },
      { weight: "1kg", priceCents: 5800 },
    ],
    image:
      "https://images.unsplash.com/photo-1610889556528-9a770e32642f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "kenyan-aa",
    name: "Kenyan AA",
    tagline: "Blackcurrant, tomato-leaf, crisp",
    origin: "Nyeri, Kenya",
    roast: "Light",
    tastingNotes: ["Blackcurrant", "Tomato leaf", "Grapefruit"],
    description:
      "Grown at 1,800m on volcanic red soils. Washed processing gives it a sharp, wine-like acidity with an almost savory edge — a collector's cup.",
    defaultWeight: "250g",
    sizes: [
      { weight: "250g", priceCents: 2600 },
      { weight: "500g", priceCents: 4600 },
      { weight: "1kg", priceCents: 8400 },
    ],
    image:
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "sumatra-mandheling",
    name: "Sumatra Mandheling",
    tagline: "Earthy, low-acid, syrupy body",
    origin: "Lintong, Sumatra",
    roast: "Dark",
    tastingNotes: ["Cedar", "Dark cocoa", "Tobacco"],
    description:
      "Wet-hulled the traditional way. Heavy, syrupy, and grounded — an anchor of our dark roast line. Excellent for French press or a long espresso.",
    defaultWeight: "250g",
    sizes: [
      { weight: "250g", priceCents: 2100 },
      { weight: "500g", priceCents: 3700 },
      { weight: "1kg", priceCents: 6800 },
    ],
    image:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "decaf-nocturne",
    name: "Decaf Nocturne",
    tagline: "Sugar-cane processed, full flavor",
    origin: "Huila, Colombia",
    roast: "Medium",
    tastingNotes: ["Milk chocolate", "Pecan", "Vanilla"],
    description:
      "Decaf done right. Sugar-cane EA process preserves the cup and ditches the caffeine — 99.9% free, 100% satisfying.",
    defaultWeight: "250g",
    sizes: [
      { weight: "250g", priceCents: 2400 },
      { weight: "500g", priceCents: 4200 },
    ],
    image:
      "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "the-iron-mule",
    name: "The Iron Mule",
    tagline: "Our espresso, full-bodied and loud",
    origin: "Blend · 4 origins",
    roast: "Dark",
    tastingNotes: ["Burnt sugar", "Black walnut", "Orange peel"],
    description:
      "Engineered for espresso. Four origins tuned over 18 months to pull sweet, crema-rich shots on any machine you own.",
    defaultWeight: "250g",
    sizes: [
      { weight: "250g", priceCents: 2000 },
      { weight: "500g", priceCents: 3600 },
      { weight: "1kg", priceCents: 6600 },
    ],
    image:
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=1200&auto=format&fit=crop",
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getPriceForSize(product: Product, weight: string) {
  const size = product.sizes.find((s) => s.weight === weight);
  return size?.priceCents ?? product.sizes[0].priceCents;
}
