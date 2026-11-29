"use client";

import { usePathname } from "next/navigation";
import { useCart } from "./CartProvider";

/** Varukorgsikon i headern – visas i butiken, eller överallt om korgen har varor. */
export default function CartButton() {
  const { count, setOpen } = useCart();
  const pathname = usePathname();
  if (!pathname?.startsWith("/butik") && count === 0) return null;

  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-label={`Öppna varukorgen (${count} ${count === 1 ? "vara" : "varor"})`}
      className="relative text-accent transition-colors hover:text-[var(--accent-soft)]"
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M5.5 8h13l-1.1 12.2H6.6L5.5 8Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M9 8V6.5a3 3 0 0 1 6 0V8"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
      {count > 0 && (
        <span className="absolute -right-2.5 -top-2 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-accent px-1 text-[10px] font-semibold text-[var(--background)] tabular-nums">
          {count}
        </span>
      )}
    </button>
  );
}
