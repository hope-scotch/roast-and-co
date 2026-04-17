import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-baseline gap-1 font-display text-lg tracking-tight text-ink cursor-pointer",
        className
      )}
      aria-label="Roast & Co. home"
    >
      <span className="leading-none">Roast</span>
      <span className="text-amber leading-none">&</span>
      <span className="leading-none">Co.</span>
    </Link>
  );
}
