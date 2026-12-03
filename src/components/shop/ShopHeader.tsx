"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import CartButton from "./CartButton";
import { ShopWordmark } from "./ShopBrand";
import { CATEGORIES, FREE_SHIPPING_FROM, OPENING_DATE, SHOP_NAME } from "@/lib/shop";

const links = [
  ...CATEGORIES.map((c) => ({ href: `/butik#${c.id}`, label: c.title })),
  { href: "/butik/kopvillkor", label: "Köpvillkor" },
];

/** Butikens egen header – länkar bara inom butiken. */
export default function ShopHeader() {
  const pathname = usePathname();

  return (
    <>
      <p className="bg-[var(--foreground)] px-6 py-2 text-center text-[11px] tracking-[0.12em] text-[var(--background)]">
        {OPENING_DATE && (
          <>
            <span className="font-semibold text-[var(--wash-ochre)]">
              Vi öppnar {OPENING_DATE}
            </span>
            <span aria-hidden className="mx-2.5 opacity-50">·</span>
          </>
        )}
        Fri frakt från {FREE_SHIPPING_FROM} kr
        <span className="hidden sm:inline">
          <span aria-hidden className="mx-2.5 opacity-50">·</span>
          Skickas inom 1–3 vardagar
          <span aria-hidden className="mx-2.5 opacity-50">·</span>
          14 dagars ångerrätt
        </span>
      </p>

      <header className="sticky top-0 z-40 border-b border-line bg-[var(--background)]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/butik" aria-label={`${SHOP_NAME} – startsida`}>
            <ShopWordmark />
          </Link>

          <div className="flex items-center gap-7">
            <nav className="hidden gap-7 text-sm sm:flex">
              {links.map((l) => {
                const active = pathname === l.href;
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={`link-underline transition-colors hover:text-accent ${
                      active ? "text-accent" : "text-foreground"
                    }`}
                  >
                    {l.label}
                  </Link>
                );
              })}
            </nav>
            <CartButton />
          </div>
        </div>
      </header>
    </>
  );
}
