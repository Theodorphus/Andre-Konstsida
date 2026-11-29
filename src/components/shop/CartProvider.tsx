"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import {
  getCartSnapshot,
  getServerCartSnapshot,
  subscribeCart,
  writeCart,
} from "@/lib/cartStore";
import { getProduct, shippingFor, type ShopProduct } from "@/lib/shop";

export interface CartItem {
  product: ShopProduct;
  qty: number;
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  shipping: number;
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  quantityOf: (slug: string) => number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const lines = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    getServerCartSnapshot,
  );
  const [open, setOpen] = useState(false);

  // Okända produkter rensas bort och antal begränsas till lagersaldot
  const items = useMemo<CartItem[]>(
    () =>
      lines.flatMap((l) => {
        const product = getProduct(l.slug);
        const qty = product ? Math.min(l.qty, product.stock) : 0;
        return product && qty > 0 ? [{ product, qty }] : [];
      }),
    [lines],
  );

  const setQty = useCallback((slug: string, qty: number) => {
    const product = getProduct(slug);
    if (!product) return;
    const current = getCartSnapshot();
    const clamped = Math.max(0, Math.min(Math.floor(qty), product.stock));
    const exists = current.some((l) => l.slug === slug);
    const next =
      clamped === 0
        ? current.filter((l) => l.slug !== slug)
        : exists
          ? current.map((l) => (l.slug === slug ? { ...l, qty: clamped } : l))
          : [...current, { slug, qty: clamped }];
    writeCart(next);
  }, []);

  const add = useCallback(
    (slug: string, qty = 1) => {
      const inCart = getCartSnapshot().find((l) => l.slug === slug)?.qty ?? 0;
      setQty(slug, inCart + qty);
      setOpen(true);
    },
    [setQty],
  );

  const value = useMemo<CartContextValue>(() => {
    const subtotal = items.reduce((s, i) => s + i.qty * i.product.price, 0);
    return {
      items,
      count: items.reduce((s, i) => s + i.qty, 0),
      subtotal,
      shipping: shippingFor(subtotal),
      open,
      setOpen,
      add,
      setQty,
      quantityOf: (slug) => items.find((i) => i.product.slug === slug)?.qty ?? 0,
    };
  }, [items, open, add, setQty]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart måste användas inuti <CartProvider>");
  return ctx;
}
