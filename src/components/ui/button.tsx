"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium tracking-tight transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-amber text-bg hover:bg-amber-soft shadow-soft",
        solidDark:
          "bg-ink text-bg hover:bg-cream shadow-soft",
        outline:
          "border border-ink/30 text-ink hover:border-amber hover:text-amber bg-transparent",
        ghost: "text-ink-muted hover:text-ink hover:bg-bg-soft",
        link: "text-amber underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-6 text-sm",
        lg: "h-14 px-10 text-base",
        sm: "h-9 px-4 text-xs",
        icon: "h-10 w-10",
      },
      radius: {
        default: "rounded-full",
        square: "rounded-none",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      radius: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, radius, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, radius, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
