import type { Metadata } from "next";

// UTKAST: butiken ska inte indexeras förrän den lanseras på riktigt.
// Ta bort noindex (och lägg till /butik i sitemap.ts) vid lansering.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return children;
}
