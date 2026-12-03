import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/shop/ProductCard";
import {
  CATEGORIES,
  FREE_SHIPPING_FROM,
  OPENING_DATE,
  SHIPPING_FEE,
  SHOP_NAME,
  productsIn,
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

        {OPENING_DATE && (
          <div className="mt-8 flex items-start gap-3.5 border border-line bg-[var(--surface)] px-5 py-4">
            <span
              aria-hidden
              className="mt-2 h-2 w-2 shrink-0 animate-pulse rounded-full bg-accent"
            />
            <p className="leading-relaxed text-muted">
              <strong className="font-medium text-foreground">
                Vi siktar på att öppna butiken den {OPENING_DATE}.
              </strong>{" "}
              Fram till dess kan du titta runt och lägga varor i varukorgen –
              kassan öppnar samma dag.
            </p>
          </div>
        )}
      </Reveal>

      <Reveal className="relative z-10 mb-20 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {promises.map((p) => (
          <div key={p.title} className="bg-[var(--surface)] px-5 py-6">
            <p className="font-display text-lg text-foreground">{p.title}</p>
            <p className="mt-1.5 text-sm text-muted">{p.body}</p>
          </div>
        ))}
      </Reveal>

      <nav aria-label="Avdelningar" className="mb-14 flex flex-wrap gap-3">
        {CATEGORIES.map((c) => (
          <a
            key={c.id}
            href={`#${c.id}`}
            className="border border-line bg-[var(--surface)] px-5 py-2.5 text-sm transition-colors hover:border-accent hover:text-accent"
          >
            {c.title}
            <span className="ml-2 text-muted">{productsIn(c.id).length}</span>
          </a>
        ))}
      </nav>

      {CATEGORIES.map((c, ci) => (
        <section
          key={c.id}
          id={c.id}
          aria-labelledby={`${c.id}-rubrik`}
          className={`scroll-mt-28 ${ci > 0 ? "mt-24" : ""}`}
        >
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
            <h2 id={`${c.id}-rubrik`} className="shop-title text-3xl sm:text-4xl">
              {c.title}
            </h2>
            <p className="max-w-md text-muted">{c.intro}</p>
          </Reveal>
          <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {productsIn(c.id).map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 100}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </section>
      ))}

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
