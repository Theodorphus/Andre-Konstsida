import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import ShopHeader from "@/components/shop/ShopHeader";
import ShopFooter from "@/components/shop/ShopFooter";
import { CartProvider } from "@/components/shop/CartProvider";
import CartDrawer from "@/components/shop/CartDrawer";
import { SHOP_NAME } from "@/lib/shop";
import "./shop.css";

// Butiken är en egen sajt: eget skal (header/footer utan länkar till
// konstsidan), eget tema i shop.css och eget rubriktypsnitt.
const shopDisplay = Fraunces({
  variable: "--font-shop-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const description =
  "Akvarellpapper och färger i konstnärskvalitet – helt nya, i obrutna originalförpackningar och upp till 30 % under rekommenderat pris.";

export const metadata: Metadata = {
  title: { absolute: SHOP_NAME, template: `%s | ${SHOP_NAME}` },
  description,
  openGraph: {
    title: SHOP_NAME,
    description,
    siteName: SHOP_NAME,
    locale: "sv_SE",
    type: "website",
  },
  // UTKAST: butiken ska inte indexeras förrän den lanseras på riktigt.
  // Ta bort noindex (och lägg till /butik i sitemap.ts) vid lansering.
  robots: { index: false, follow: false },
};

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`shop ${shopDisplay.variable} flex flex-1 flex-col`}>
      <CartProvider>
        <ShopHeader />
        <main className="flex-1">{children}</main>
        <ShopFooter />
        <CartDrawer />
      </CartProvider>
    </div>
  );
}
