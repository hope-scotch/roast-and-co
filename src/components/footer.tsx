import Link from "next/link";
import { Logo } from "@/components/logo";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="border-t border-line mt-32">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <Logo />
            <p className="mt-4 text-sm text-ink-muted max-w-sm leading-relaxed">
              Small-batch, slow-roasted coffee from independent farms. Roasted
              weekly in Brooklyn, shipped within 24 hours.
            </p>
          </div>
          <div>
            <div className="eyebrow mb-4">Shop</div>
            <ul className="space-y-2.5 text-sm">
              {["All coffee", "Subscriptions", "Gift cards", "Equipment"].map(
                (x) => (
                  <li key={x}>
                    <Link
                      href="/"
                      className="text-ink-muted hover:text-ink transition-colors cursor-pointer"
                    >
                      {x}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>
          <div>
            <div className="eyebrow mb-4">Company</div>
            <ul className="space-y-2.5 text-sm">
              {["Our story", "Sourcing", "Journal", "Contact"].map((x) => (
                <li key={x}>
                  <Link
                    href="/"
                    className="text-ink-muted hover:text-ink transition-colors cursor-pointer"
                  >
                    {x}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Separator className="my-10" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-faint">
          <span>© {new Date().getFullYear()} Roast & Co. Brooklyn, NY.</span>
          <div className="flex items-center gap-6">
            <Link href="/" className="hover:text-ink transition-colors">
              Privacy
            </Link>
            <Link href="/" className="hover:text-ink transition-colors">
              Terms
            </Link>
            <Link href="/" className="hover:text-ink transition-colors">
              Shipping
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
