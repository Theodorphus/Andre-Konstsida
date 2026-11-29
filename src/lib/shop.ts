/**
 * Butiken för akvarellmaterial – UTKAST.
 *
 * Produkterna ligger här som platshållardata tills de flyttas in i Sanity
 * (så att kunden kan lägga in dem själv i Studio). Lagersaldona är påhittade.
 * Betalning (Stripe) kopplas på senare – varukorgen sparas än så länge bara
 * i besökarens webbläsare.
 *
 * Produktbilder: lägg originalen i public/images/butik/_original/ och kör
 * `npm run prep:butik` – då kopplas de in automatiskt via shopImages.ts.
 */

import { productImages } from "./shopImages";

export type ProductArtConfig =
  | { kind: "block"; wash: string[] }
  | { kind: "set"; tin: "silver" | "black"; pans: string[] };

export interface ShopProduct {
  slug: string;
  brand: string;
  name: string;
  /** Kort rad under namnet, t.ex. format och material. */
  tagline: string;
  description: string;
  details: string[];
  /** Pris i kronor inkl. moms. */
  price: number;
  /** Tillverkarens rekommenderade cirkapris – visas som jämförpris. */
  listPrice?: number;
  stock: number;
  /** Illustration som visas tills riktiga produktfoton finns. */
  art: ProductArtConfig;
  /** Bearbetad produktbild – sätts automatiskt från shopImages.ts. */
  image?: string;
  /** Saklig alternativtext för produktfotot. */
  imageAlt?: string;
}

export const SHOP_NAME = "Saras färger och papper";

export const SHIPPING_FEE = 49;
export const FREE_SHIPPING_FROM = 700;
/** Vid så här få kvar visas "Endast X kvar". */
export const LOW_STOCK_LIMIT = 3;

const productData: ShopProduct[] = [
  {
    slug: "arches-akvarellblock-300g",
    brand: "Arches",
    name: "Akvarellblock 300 g",
    tagline: "100 % bomull · fin gräng · 23 × 31 cm",
    description:
      "Världsledande, syrafritt akvarellpapper i 100 % bomull med fin gräng (kallpressat). Säljs endast i hela, obrutna block om 20 ark – inga lösa ark.",
    details: [
      "20 ark per block",
      "Format 23 × 31 cm",
      "300 g/m²",
      "100 % bomull, syrafritt",
      "Fin gräng (kallpressat)",
      "Nytt block i obruten förpackning",
    ],
    price: 275,
    listPrice: 395,
    stock: 8,
    imageAlt: "Akvarellblock med mörkblått omslag och ett synligt ark med struktur.",
    art: {
      kind: "block",
      wash: ["#3c7fc0", "#c75a86", "#d9a441", "#2e4aa6"],
    },
  },
  {
    slug: "winsor-newton-professional-akvarellset-12",
    brand: "Winsor & Newton",
    name: "Professional Akvarellset",
    tagline: "12 helkoppar i metallask",
    description:
      "Konstnärsfärg med högsta pigmenttäthet och ljusäkthet i en tålig metallask. Helt ny vara i obruten originalförpackning.",
    details: [
      "12 helkoppar",
      "Konstnärskvalitet (Professional)",
      "Hög pigmenttäthet och ljusäkthet",
      "Tålig metallask",
      "Ny vara i obruten originalförpackning",
    ],
    price: 595,
    listPrice: 850,
    stock: 3,
    imageAlt: "Öppen svart metallask med tolv akvarellfärger.",
    art: {
      kind: "set",
      tin: "black",
      pans: [
        "#f3d23b", "#efa82c", "#e0662a", "#cf3b2c",
        "#a3213a", "#c75a86", "#5a3f8f", "#2e4aa6",
        "#3c8cc6", "#2b8a6c", "#7a9b3a", "#9b532c",
      ],
    },
  },
  {
    slug: "schmincke-horadam-akvarellset-12",
    brand: "Schmincke",
    name: "Horadam Akvarellset",
    tagline: "12 helkoppar",
    description:
      "Tysk toppkvalitet med de renaste pigmenten och en suverän färgåtergivning. Helt nytt set i obruten förpackning.",
    details: [
      "12 helkoppar",
      "Konstnärskvalitet (Horadam)",
      "Rena pigment, hög färgintensitet",
      "Tillverkad i Tyskland",
      "Nytt set i obruten förpackning",
    ],
    price: 665,
    listPrice: 950,
    stock: 2,
    imageAlt: "Öppen silverfärgad metallask med tolv akvarellfärger.",
    art: {
      kind: "set",
      tin: "silver",
      pans: [
        "#f6e05a", "#f2b52f", "#d9932f", "#e0582c",
        "#c4302f", "#8e1f3c", "#2f3f97", "#2f78b8",
        "#1f7a7a", "#4f8a3c", "#6b4426", "#3c3f4a",
      ],
    },
  },
];

export const products: ShopProduct[] = productData.map((p) => ({
  ...p,
  image: p.image ?? productImages[p.slug],
}));

export function getProduct(slug: string): ShopProduct | undefined {
  return products.find((p) => p.slug === slug);
}

export function shippingFor(subtotal: number): number {
  return subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
}
