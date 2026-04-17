"use client";

import { useEffect } from "react";
import { useCart } from "@/store/cart";

// Clears the cart once the user lands on the confirmation page.
export function ConfirmationClient() {
  const clear = useCart((s) => s.clear);
  useEffect(() => {
    clear();
  }, [clear]);
  return null;
}
