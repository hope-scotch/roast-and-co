import Link from "next/link";
import { Suspense } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmationClient } from "@/components/confirmation-client";

export const dynamic = "force-dynamic";

export default function ConfirmationPage({
  searchParams,
}: {
  searchParams: { session_id?: string };
}) {
  const sessionId = searchParams.session_id;
  const orderNumber =
    "RC-" +
    (sessionId
      ? sessionId.slice(-8).toUpperCase()
      : Math.random().toString(36).slice(2, 10).toUpperCase());

  return (
    <div className="container py-24">
      <Suspense fallback={null}>
        <ConfirmationClient />
      </Suspense>
      <div className="max-w-xl mx-auto text-center">
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-amber/15 border border-amber/30 text-amber mx-auto">
          <Check className="h-6 w-6" strokeWidth={1.75} />
        </div>
        <span className="eyebrow mt-8 block">Order Confirmed</span>
        <h1 className="font-display text-4xl sm:text-5xl tracking-tight text-ink mt-4 leading-[1.05]">
          Thank you. Your coffee is on its way.
        </h1>
        <p className="mt-6 text-ink-muted leading-relaxed">
          We&apos;ve sent a confirmation to your email with tracking details. Beans
          are roasted the morning of shipment — expect delivery in 2–4 business
          days.
        </p>

        <div className="mt-10 rounded-md border border-line bg-bg-soft p-6 text-left">
          <div className="flex items-center justify-between">
            <span className="eyebrow">Order</span>
            <span className="font-display text-lg text-ink">#{orderNumber}</span>
          </div>
          <div className="mt-4 flex items-center justify-between text-sm">
            <span className="text-ink-muted">Status</span>
            <span className="text-ink">Preparing to roast</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-sm">
            <span className="text-ink-muted">Next update</span>
            <span className="text-ink">Within 24 hours</span>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-3 items-center justify-center">
          <Button asChild>
            <Link href="/">Continue shopping</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/">View my orders</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
