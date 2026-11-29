"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";
import { getProduct } from "@/lib/shop";

interface Props {
  slug: string;
  /** Visa +/− för antal (produktsidan). */
  withQuantity?: boolean;
  className?: string;
}

export default function AddToCartButton({
  slug,
  withQuantity = false,
  className = "",
}: Props) {
  const { add, quantityOf } = useCart();
  const [qty, setQty] = useState(1);
  const product = getProduct(slug);
  if (!product) return null;

  const available = Math.max(product.stock - quantityOf(slug), 0);
  const amount = Math.min(qty, Math.max(available, 1));
  const label =
    product.stock === 0
      ? "Slutsåld"
      : available === 0
        ? "Alla finns i varukorgen"
        : "Lägg i varukorgen";

  return (
    <div className={`flex items-stretch gap-3 ${className}`}>
      {withQuantity && available > 0 && (
        <div className="flex items-center border border-line">
          <button
            type="button"
            aria-label="Minska antal"
            onClick={() => setQty(Math.max(1, amount - 1))}
            disabled={amount <= 1}
            className="h-full px-3 text-lg text-accent sm:px-4 transition-colors hover:bg-white/[0.04] disabled:opacity-30"
          >
            −
          </button>
          <span className="w-7 text-center tabular-nums" aria-live="polite">
            {amount}
          </span>
          <button
            type="button"
            aria-label="Öka antal"
            onClick={() => setQty(Math.min(available, amount + 1))}
            disabled={amount >= available}
            className="h-full px-3 text-lg text-accent sm:px-4 transition-colors hover:bg-white/[0.04] disabled:opacity-30"
          >
            +
          </button>
        </div>
      )}
      <button
        type="button"
        disabled={available === 0}
        onClick={() => {
          add(slug, amount);
          setQty(1);
        }}
        className="btn-gold isolate flex-1 whitespace-nowrap px-4 py-3.5 text-xs uppercase tracking-[0.16em] sm:px-6 sm:tracking-[0.2em] disabled:pointer-events-none disabled:opacity-40"
      >
        {label}
      </button>
    </div>
  );
}
