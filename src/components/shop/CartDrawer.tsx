"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useCart } from "./CartProvider";
import ProductImage from "./ProductImage";
import { FREE_SHIPPING_FROM, OPENING_DATE } from "@/lib/shop";
import { formatPrice } from "@/lib/artwork";

export default function CartDrawer() {
  const { open, setOpen, items, subtotal, shipping, setQty } = useCart();
  const closeRef = useRef<HTMLButtonElement>(null);

  // Fokus, Esc för att stänga och scroll-lås medan korgen är öppen
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, setOpen]);

  const remaining = Math.max(FREE_SHIPPING_FROM - subtotal, 0);
  const progress = Math.min(subtotal / FREE_SHIPPING_FROM, 1);
  const close = () => setOpen(false);

  return (
    <div
      className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`}
      inert={!open}
    >
      <div
        onClick={close}
        className={`absolute inset-0 bg-[var(--foreground)]/40 backdrop-blur-sm transition-opacity duration-500 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Varukorg"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-line bg-[var(--surface)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          // Skuggan bara när korgen är öppen – annars syns den i högerkanten
          open ? "translate-x-0 shadow-2xl" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <h2 className="font-display text-2xl text-foreground">Varukorg</h2>
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="Stäng varukorgen"
            className="text-muted transition-colors hover:text-accent"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <p className="font-display text-xl text-foreground">Varukorgen är tom</p>
            <p className="mt-2 text-sm text-muted">
              Titta in i butiken – partierna är begränsade.
            </p>
            <Link
              href="/butik"
              onClick={close}
              className="btn-shop isolate mt-6 px-6 py-3 text-xs uppercase tracking-[0.2em]"
            >
              Till butiken
            </Link>
          </div>
        ) : (
          <>
            <div className="px-6 pt-5">
              <p className="text-sm text-muted">
                {remaining > 0 ? (
                  <>
                    Handla för{" "}
                    <span className="text-accent">{formatPrice(remaining)}</span>{" "}
                    till så bjuder vi på frakten.
                  </>
                ) : (
                  <span className="text-accent">Du har fri frakt!</span>
                )}
              </p>
              <div className="mt-3 h-[2px] w-full bg-line">
                <div
                  className="h-full bg-accent transition-all duration-700"
                  style={{ width: `${progress * 100}%` }}
                />
              </div>
            </div>

            <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
              {items.map(({ product, qty }) => (
                <li key={product.slug} className="flex gap-4 py-5">
                  <Link
                    href={`/butik/${product.slug}`}
                    onClick={close}
                    className="block w-20 shrink-0 self-start overflow-hidden border border-line"
                  >
                    <ProductImage
                      product={product}
                      variant="cart"
                      sizes="80px"
                      className="block w-full"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
                      {product.brand}
                    </p>
                    <p className="font-display text-lg leading-tight text-foreground">
                      {product.name}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center border border-line text-sm">
                        <button
                          type="button"
                          aria-label={`Minska antal ${product.name}`}
                          onClick={() => setQty(product.slug, qty - 1)}
                          className="px-2.5 py-1 text-accent hover:bg-black/[0.04]"
                        >
                          −
                        </button>
                        <span className="w-7 text-center tabular-nums">{qty}</span>
                        <button
                          type="button"
                          aria-label={`Öka antal ${product.name}`}
                          onClick={() => setQty(product.slug, qty + 1)}
                          disabled={qty >= product.stock}
                          className="px-2.5 py-1 text-accent hover:bg-black/[0.04] disabled:opacity-30"
                        >
                          +
                        </button>
                      </div>
                      <p className="tabular-nums">{formatPrice(product.price * qty)}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setQty(product.slug, 0)}
                      className="link-underline mt-2 self-start text-xs text-muted hover:text-accent"
                    >
                      Ta bort
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-line px-6 py-6">
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between text-muted">
                  <dt>Delsumma</dt>
                  <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between text-muted">
                  <dt>Frakt (PostNord)</dt>
                  <dd className="tabular-nums">
                    {shipping === 0 ? "Fri frakt" : formatPrice(shipping)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-line pt-3 font-display text-xl text-foreground">
                  <dt>Totalt</dt>
                  <dd className="tabular-nums">{formatPrice(subtotal + shipping)}</dd>
                </div>
              </dl>
              <p className="mt-1 text-right text-xs text-muted">inkl. moms</p>

              {/* Kopplas till Stripe Checkout i nästa steg */}
              <button
                type="button"
                disabled
                className="btn-shop isolate mt-6 w-full px-6 py-3.5 text-xs uppercase tracking-[0.2em] disabled:pointer-events-none disabled:opacity-50"
              >
                Till kassan
              </button>
              <p className="mt-3 text-center text-xs text-muted">
                {OPENING_DATE
                  ? `Kassan öppnar ${OPENING_DATE} – då betalar du med kort eller Swish.`
                  : "Betalning med kort och Swish öppnar snart."}
              </p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
