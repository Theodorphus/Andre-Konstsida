import Link from "next/link";
import { ShopWordmark } from "./ShopBrand";
import { CATEGORIES, FREE_SHIPPING_FROM, SHOP_NAME } from "@/lib/shop";

/** Butikens egen footer – inga länkar ut till konstsidan. */
export default function ShopFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-[var(--footer-bg)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/butik" aria-label={`${SHOP_NAME} – startsida`}>
            <ShopWordmark />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
            Akvarellpapper och färger i konstnärskvalitet – helt nya, i
            obrutna förpackningar och upp till 30 % under rekommenderat pris.
          </p>
        </div>

        <div className="text-sm">
          <p className="mb-4 font-display text-lg text-foreground">Butiken</p>
          <ul className="space-y-2.5 text-muted">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <Link href={`/butik#${c.id}`} className="hover:text-accent">
                  {c.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/butik/kopvillkor" className="hover:text-accent">
                Köpvillkor
              </Link>
            </li>
            <li>
              <Link href="/butik/kopvillkor#foretag" className="hover:text-accent">
                Kontakt & företagsuppgifter
              </Link>
            </li>
          </ul>
        </div>

        <div className="text-sm">
          <p className="mb-4 font-display text-lg text-foreground">
            Handla tryggt
          </p>
          <ul className="space-y-2.5 text-muted">
            <li>Kort eller Swish</li>
            <li>Fri frakt från {FREE_SHIPPING_FROM} kr</li>
            <li>Spårbart med PostNord</li>
            <li>14 dagars ångerrätt</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line py-5 text-center text-xs text-muted">
        © {new Date().getFullYear()} {SHOP_NAME}
      </div>
    </footer>
  );
}
