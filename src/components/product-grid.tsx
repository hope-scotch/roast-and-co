import { products } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";

export function ProductGrid() {
  return (
    <section id="shop" className="container py-24 sm:py-32">
      <div className="max-w-3xl mb-16 sm:mb-20">
        <Reveal variant="curtain">
          <span className="eyebrow mb-4">
            <span className="h-px w-8 bg-amber" />
            The Catalogue
          </span>
        </Reveal>
        <Reveal delay={100} variant="curtain">
          <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-ink">
            Six coffees.
            <br />
            <span className="italic text-ink-muted">
              All roasted this week.
            </span>
          </h2>
        </Reveal>
        <Reveal delay={200} variant="fade">
          <p className="mt-6 max-w-xl text-ink-muted leading-relaxed">
            A tight, edited lineup. No seasonal sprawl, no flavour-of-the-month
            — just the beans we&apos;d brew for ourselves.
          </p>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16">
        {products.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 140} variant="scale">
            <ProductCard product={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
