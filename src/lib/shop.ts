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
 * Nya produkter behöver också ett nyckelord i scripts/prep-butik.mjs.
 */

import { productImages } from "./shopImages";

export type ProductArtConfig =
  | { kind: "block"; wash: string[] }
  | { kind: "set"; tin: "silver" | "black"; pans: string[] }
  | { kind: "tubes"; tubes: string[] };

export type ShopCategory = "farger" | "papper";

/** Butikens avdelningar, i den ordning de visas. `id` används som ankare. */
export const CATEGORIES: { id: ShopCategory; title: string; intro: string }[] = [
  {
    id: "farger",
    title: "Färger",
    intro: "Akvarell i konstnärskvalitet från ledande tillverkare – i koppar och tuber.",
  },
  {
    id: "papper",
    title: "Papper",
    intro: "Akvarellpapper i 100 % bomull. Säljs i hela, obrutna block.",
  },
];

export interface ShopProduct {
  slug: string;
  category: ShopCategory;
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

/**
 * Datumet vi siktar på att öppna butiken (kassan). Visas i banner, intro,
 * produktsidor och varukorg. Ändra om datumet flyttas – sätt till null när
 * butiken har öppnat, så försvinner alla öppningsnotiser.
 */
export const OPENING_DATE: string | null = "15 december";

export const SHIPPING_FEE = 49;
export const FREE_SHIPPING_FROM = 700;
/** Vid så här få kvar visas "Endast X kvar". */
export const LOW_STOCK_LIMIT = 3;

const productData: ShopProduct[] = [
  {
    slug: "arches-akvarellblock-300g",
    category: "papper",
    brand: "Arches",
    name: "Akvarellblock 300 g – fin gräng",
    tagline: "100 % bomull · 23 × 31 cm",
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
    category: "farger",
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
    category: "farger",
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
  // ---------- Utökat sortiment (december 2026) ----------
  // Priser, rek. priser och lagersaldon är uppskattade – justera vid behov.
  // Utan foto visas en illustration (se ProductArt) tills bilder läggs in
  // via prep:butik.
  {
    slug: "daniel-smith-extra-fine-essentials-6",
    category: "farger",
    brand: "Daniel Smith",
    name: "Extra Fine Akvarell – Essentials",
    tagline: "6 tuber à 5 ml",
    description:
      "Amerikansk konstnärsakvarell med högt pigmentinnehåll och klara, intensiva kulörer. Sex grundkulörer som tillsammans räcker långt i blandningar. Ny vara i obruten förpackning.",
    details: [
      "6 tuber à 5 ml",
      "Konstnärskvalitet (Extra Fine)",
      "Högt pigmentinnehåll",
      "Tillverkad i USA",
      "Ny vara i obruten förpackning",
    ],
    price: 395,
    listPrice: 565,
    stock: 6,
    imageAlt: "Sex akvarelltuber med färgade etiketter och svarta korkar på en ljus stenyta.",
    art: {
      kind: "tubes",
      tubes: ["#f2c230", "#e9a21f", "#d8402b", "#c2386f", "#2f4aa0", "#1f6f8f"],
    },
  },
  {
    slug: "sennelier-laquarelle-12-halvkoppar",
    category: "farger",
    brand: "Sennelier",
    name: "l'Aquarelle Metallask",
    tagline: "12 halvkoppar i metallask",
    description:
      "Fransk konstnärsakvarell gjord med honung, vilket ger lysande kulörer som löser sig lätt. Kompakt metallask som passar lika bra i ateljén som på resan. Helt ny i obruten förpackning.",
    details: [
      "12 halvkoppar",
      "Konstnärskvalitet",
      "Honungsbaserad – löser sig lätt",
      "Tillverkad i Frankrike",
      "Ny vara i obruten förpackning",
    ],
    price: 625,
    listPrice: 895,
    stock: 4,
    imageAlt: "Öppen svart metallask med tolv halvkoppar akvarellfärg i två rader.",
    art: {
      kind: "set",
      tin: "black",
      pans: [
        "#f4d64a", "#f0a92c", "#e2672b", "#c93a2e",
        "#9c2443", "#b85a9a", "#4a3c8c", "#2c4f9e",
        "#2a86b8", "#2f8a5c", "#8a7a2c", "#7a4326",
      ],
    },
  },
  {
    slug: "rembrandt-akvarellset-12-halvkoppar",
    category: "farger",
    brand: "Rembrandt",
    name: "Akvarellset Metallask",
    tagline: "12 halvkoppar i metallask",
    description:
      "Nederländsk konstnärsakvarell från Royal Talens med hög ljusäkthet och rena, klara kulörer. Ett välbalanserat grundsortiment i en robust metallask. Ny vara i obruten förpackning.",
    details: [
      "12 halvkoppar",
      "Konstnärskvalitet",
      "Hög ljusäkthet",
      "Tillverkad i Nederländerna",
      "Ny vara i obruten förpackning",
    ],
    price: 545,
    listPrice: 779,
    stock: 5,
    imageAlt: "Öppen silverfärgad metallask med tolv halvkoppar akvarellfärg och en pensel bredvid.",
    art: {
      kind: "set",
      tin: "silver",
      pans: [
        "#f6dc4e", "#eeb23a", "#e07a2e", "#d2412f",
        "#b02a3a", "#7c2d5e", "#33479a", "#3a86c0",
        "#2a7d74", "#5f8f3a", "#a0612e", "#4a3a30",
      ],
    },
  },
  {
    slug: "arches-akvarellblock-300g-grov",
    category: "papper",
    brand: "Arches",
    name: "Akvarellblock 300 g – grov gräng",
    tagline: "100 % bomull · 26 × 36 cm",
    description:
      "Samma klassiska Arches-papper i 100 % bomull, men med grov gräng som ger en levande, kornig yta – fint för stora laveringar och torrpensel. Större format. Säljs endast i hela, obrutna block om 20 ark.",
    details: [
      "20 ark per block",
      "Format 26 × 36 cm",
      "300 g/m²",
      "100 % bomull, syrafritt",
      "Grov gräng (rough)",
      "Nytt block i obruten förpackning",
    ],
    price: 465,
    listPrice: 665,
    stock: 4,
    imageAlt: "Akvarellblock med mörkgrönt omslag och ett synligt ark med grov, kornig struktur.",
    art: {
      kind: "block",
      wash: ["#2f78b8", "#d9932f", "#4f8a3c", "#1f5a7a"],
    },
  },
  {
    slug: "saunders-waterford-akvarellblock-300g",
    category: "papper",
    brand: "Saunders Waterford",
    name: "Akvarellblock 300 g",
    tagline: "100 % bomull · fin gräng · 23 × 31 cm",
    description:
      "Engelskt formpapper i 100 % bomull från St Cuthberts Mill, uppskattat för sin tåliga yta som tål upprepade laveringar och maskering. Säljs i hela, obrutna block om 20 ark.",
    details: [
      "20 ark per block",
      "Format 23 × 31 cm",
      "300 g/m²",
      "100 % bomull, syrafritt",
      "Fin gräng (kallpressat)",
      "Nytt block i obruten förpackning",
    ],
    price: 335,
    listPrice: 479,
    stock: 6,
    imageAlt: "Akvarellblock med gråbeige omslag och ett vitt ark med fin struktur.",
    art: {
      kind: "block",
      wash: ["#c4302f", "#efa82c", "#7a4326", "#a3213a"],
    },
  },
  {
    slug: "fabriano-artistico-akvarellblock-300g",
    category: "papper",
    brand: "Fabriano",
    name: "Artistico Akvarellblock 300 g",
    tagline: "100 % bomull · extra vit · 23 × 30,5 cm",
    description:
      "Italienskt formpapper i 100 % bomull med extra vit ton som får färgerna att lysa, och en jämn absorption för kontrollerade laveringar. Säljs i hela, obrutna block om 20 ark.",
    details: [
      "20 ark per block",
      "Format 23 × 30,5 cm",
      "300 g/m²",
      "100 % bomull, syrafritt",
      "Fin gräng, extra vit",
      "Nytt block i obruten förpackning",
    ],
    price: 315,
    listPrice: 449,
    stock: 7,
    imageAlt: "Akvarellblock med vitt omslag och ett extra vitt ark med fin struktur.",
    art: {
      kind: "block",
      wash: ["#3c8cc6", "#7a9b3a", "#f3d23b", "#2b8a6c"],
    },
  },
];

export const products: ShopProduct[] = productData.map((p) => ({
  ...p,
  image: p.image ?? productImages[p.slug],
}));

export function productsIn(category: ShopCategory): ShopProduct[] {
  return products.filter((p) => p.category === category);
}

export function getProduct(slug: string): ShopProduct | undefined {
  return products.find((p) => p.slug === slug);
}

export function shippingFor(subtotal: number): number {
  return subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
}
