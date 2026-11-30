import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/shop/ProductCard";
import {
  FREE_SHIPPING_FROM,
  SHIPPING_FEE,
  SHOP_NAME,
  products,
} from "@/lib/shop";

// Titel och beskrivning ärvs från butik/layout.tsx.
export const metadata: Metadata = {};

const promises = [
  {
    title: "Nytt & oöppnat",
    body: "Allt ligger i obruten originalförpackning.",
  },
  {
    title: "Upp till 30 % under rek. pris",
    body: "Direktimport och ateljépartier utan mellanhänder.",
  },
  {
    title: "Begränsade partier",
    body: "När ett parti är slut är det slut.",
  },
  {
    title: "Spårbart med PostNord",
    body: "Skickas inom 1–3 vardagar.",
  },
];

const terms = [
  {
    title: "Frakt",
    body: `${SHIPPING_FEE} kr inom Sverige. Handlar du för ${FREE_SHIPPING_FROM} kr eller mer bjuder vi på frakten.`,
  },
  {
    title: "Betalning",
    body: "Betala tryggt med kort eller Swish direkt i kassan.",
  },
  {
    title: "Ångerrätt",
    body: "14 dagars ångerrätt från den dag du tar emot paketet.",
  },
];

export default function ShopPage() {
  const [first, ...rest] = SHOP_NAME.split(" ");

  return (
    <section className="relative mx-auto max-w-6xl overflow-x-clip px-6 pt-16 pb-24 sm:pt-20">
      <div aria-hidden className="shop-wash" />
      <Reveal as="header" className="relative z-10 mb-14 max-w-2xl">
        <p className="shop-eyebrow">Akvarellmaterial i konstnärskvalitet</p>
        <h1 className="shop-title mt-4 text-5xl sm:text-6xl">
          <span className="italic text-accent">{first}</span> {rest.join(" ")}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted">
          Vi köper in kvalitetsmaterial direkt från utlandet och oöppnade
          partier från konstnärsateljéer. Utan dyra butikslokaler eller
          mellanhänder kan vi erbjuda papper och färger i konstnärskvalitet till
          priser upp till 30 % under rekommenderat pris.
        </p>
      </Reveal>

      <Reveal className="relative z-10 mb-20 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {promises.map((p) => (
          <div key={p.title} className="bg-[var(--surface)] px-5 py-6">
            <p className="font-display text-lg text-foreground">{p.title}</p>
            <p className="mt-1.5 text-sm text-muted">{p.body}</p>
          </div>
        ))}
      </Reveal>

      <Reveal className="mb-10">
        <h2 className="shop-title text-3xl sm:text-4xl">Utvalt sortiment</h2>
      </Reveal>

      <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 100}>
            <ProductCard product={p} />
          </Reveal>
        ))}
      </div>

      <div className="shop-divider mt-24" />
      <div className="grid gap-10 pt-16 sm:grid-cols-3">
        {terms.map((t, i) => (
          <Reveal key={t.title} delay={i * 120}>
            <div className="border-l-2 border-accent pl-6">
              <h3 className="font-display text-xl text-foreground">{t.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{t.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-10">
        <Link
          href="/butik/kopvillkor"
          className="link-underline text-sm uppercase tracking-wide text-accent"
        >
          Läs alla köpvillkor →
        </Link>
      </Reveal>
    </section>
  );
}
