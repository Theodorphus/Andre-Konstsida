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

export const metadata: Metadata = {
  title: SHOP_NAME,
  description:
    "Akvarellpapper och färger i konstnärskvalitet – helt nya, i obrutna originalförpackningar och upp till 30 % under rekommenderat pris.",
};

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
  return (
    <section className="mx-auto max-w-6xl px-6 pt-32 pb-24">
      <Reveal as="header" className="mb-14 max-w-2xl">
        <h1 className="hero-name font-display text-4xl sm:text-5xl">
          {SHOP_NAME}
        </h1>
        <div className="mt-5 h-px w-24 bg-[linear-gradient(90deg,var(--accent),transparent)]" />
        <p className="mt-6 text-sm uppercase tracking-[0.3em] text-accent/80">
          Akvarellmaterial i konstnärskvalitet
        </p>
        <p className="mt-4 leading-relaxed text-muted">
          Vi köper in kvalitetsmaterial direkt från utlandet och oöppnade
          partier från konstnärsateljéer. Utan dyra butikslokaler eller
          mellanhänder kan vi erbjuda papper och färger i konstnärskvalitet till
          priser upp till 30 % under rekommenderat pris.
        </p>
      </Reveal>

      <Reveal className="mb-20 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {promises.map((p) => (
          <div key={p.title} className="bg-[var(--background)] px-5 py-6">
            <p className="font-display text-lg text-accent">{p.title}</p>
            <p className="mt-1.5 text-sm text-muted">{p.body}</p>
          </div>
        ))}
      </Reveal>

      <Reveal className="mb-10">
        <h2 className="font-display text-3xl text-accent sm:text-4xl">
          Utvalt sortiment
        </h2>
      </Reveal>

      <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 100}>
            <ProductCard product={p} />
          </Reveal>
        ))}
      </div>

      <div className="section-divider mt-24" />
      <div className="grid gap-10 pt-16 sm:grid-cols-3">
        {terms.map((t, i) => (
          <Reveal key={t.title} delay={i * 120}>
            <div className="border-l-2 border-accent pl-6">
              <h3 className="font-display text-xl text-accent">{t.title}</h3>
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
