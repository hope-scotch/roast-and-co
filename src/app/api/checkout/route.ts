import { NextResponse } from "next/server";
import Stripe from "stripe";
import { products } from "@/lib/products";
import type { CartItem } from "@/store/cart";

export const runtime = "nodejs";

type Body = { items: CartItem[] };

export async function POST(req: Request) {
  const secret = process.env.STRIPE_SECRET_KEY;

  if (!secret) {
    return NextResponse.json(
      {
        error:
          "Stripe is not configured. Add STRIPE_SECRET_KEY to .env.local and restart.",
      },
      { status: 500 }
    );
  }

  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!Array.isArray(body.items) || body.items.length === 0) {
    return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  }

  // Verify cart against server-side catalog (never trust client prices).
  const lineItems: Array<{
    quantity: number;
    price_data: {
      currency: string;
      unit_amount: number;
      product_data: {
        name: string;
        description: string;
        images: string[];
        metadata: Record<string, string>;
      };
    };
  }> = [];
  for (const item of body.items) {
    const product = products.find((p) => p.slug === item.slug);
    const size = product?.sizes.find((s) => s.weight === item.weight);
    if (!product || !size) {
      return NextResponse.json(
        { error: `Unknown product or size: ${item.slug} ${item.weight}` },
        { status: 400 }
      );
    }
    lineItems.push({
      quantity: Math.max(1, Math.floor(item.quantity)),
      price_data: {
        currency: "usd",
        unit_amount: size.priceCents,
        product_data: {
          name: `${product.name} · ${size.weight}`,
          description: product.tagline,
          images: [product.image],
          metadata: { slug: product.slug, weight: size.weight },
        },
      },
    });
  }

  const stripe = new Stripe(secret);
  const origin =
    req.headers.get("origin") ??
    process.env.NEXT_PUBLIC_SITE_URL ??
    "http://localhost:3000";

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: lineItems,
      success_url: `${origin}/confirmation?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/?canceled=1`,
      shipping_address_collection: { allowed_countries: ["US", "CA", "GB"] },
      allow_promotion_codes: true,
    });
    return NextResponse.json({ url: session.url });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Stripe session failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
