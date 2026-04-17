import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { products, getProduct } from "@/lib/products";
import { ProductDetailActions } from "@/components/product-detail-actions";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

type PageProps = { params: { slug: string } };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const product = getProduct(params.slug);
  if (!product) return { title: "Not found" };
  return {
    title: `${product.name} — Roast & Co.`,
    description: product.tagline,
  };
}

export default function ProductPage({ params }: PageProps) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  const relatedProducts = products
    .filter((p) => p.slug !== product.slug)
    .slice(0, 3);

  return (
    <div className="container pt-10 pb-24">
      <nav
        className="mb-8 flex items-center gap-2 text-xs text-ink-muted"
        aria-label="Breadcrumb"
      >
        <Link href="/" className="hover:text-ink cursor-pointer transition-colors">
          Shop
        </Link>
        <span className="text-ink-faint">/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
        {/* Image */}
        <div className="lg:col-span-7">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-bg-raised">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Details */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
          <Badge className="mb-5">{product.roast} Roast</Badge>
          <h1 className="font-display text-4xl sm:text-5xl leading-[1.05] tracking-tight text-ink">
            {product.name}
          </h1>
          <p className="mt-3 text-lg text-amber-soft italic font-display">
            {product.tagline}
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-y-4 text-sm border-y border-line py-6">
            <dt className="text-ink-muted">Origin</dt>
            <dd className="text-ink text-right">{product.origin}</dd>
            <dt className="text-ink-muted">Roast</dt>
            <dd className="text-ink text-right">{product.roast}</dd>
            <dt className="text-ink-muted">Tasting notes</dt>
            <dd className="text-ink text-right">
              {product.tastingNotes.join(" · ")}
            </dd>
          </dl>

          <p className="mt-6 text-ink-muted leading-relaxed">
            {product.description}
          </p>

          <Separator className="my-8" />

          <ProductDetailActions product={product} />

          <div className="mt-8 grid grid-cols-3 gap-4 text-[11px] tracking-wider uppercase text-ink-faint">
            <span>Roasted weekly</span>
            <span>Free shipping $50+</span>
            <span>Carbon-neutral</span>
          </div>
        </div>
      </div>

      {/* Related */}
      <div className="mt-32">
        <div className="flex items-end justify-between mb-10">
          <h2 className="font-display text-2xl sm:text-3xl text-ink">
            You may also like
          </h2>
          <Link
            href="/#shop"
            className="text-sm text-ink-muted hover:text-amber cursor-pointer transition-colors"
          >
            Shop all →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-10">
          {relatedProducts.map((p) => (
            <Link
              key={p.slug}
              href={`/products/${p.slug}`}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-bg-raised">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="pt-4 flex items-baseline justify-between">
                <span className="font-display text-lg text-ink group-hover:text-amber transition-colors">
                  {p.name}
                </span>
                <span className="price text-sm text-ink-muted">
                  from $
                  {(p.sizes[0].priceCents / 100).toFixed(2).replace(".00", "")}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
