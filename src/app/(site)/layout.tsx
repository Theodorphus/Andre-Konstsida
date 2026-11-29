import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/shop/CartProvider";
import CartDrawer from "@/components/shop/CartDrawer";
import { getSettings } from "@/sanity/lib/queries";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSettings();

  return (
    <CartProvider>
      <Header name={settings?.name ?? "André Roslund"} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
      <CartDrawer />
    </CartProvider>
  );
}
