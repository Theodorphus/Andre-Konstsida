import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import ProductImage from "@/components/shop/ProductImage";
import ProductCard from "@/components/shop/ProductCard";
import AddToCartButton from "@/components/shop/AddToCartButton";
import {
  FREE_SHIPPING_FROM,
  LOW_STOCK_LIMIT,
  SHIPPING_FEE,
  SHOP_NAME,
  getProduct,
  products,
} from "@/lib/shop";
import { formatPrice } from "@/lib/artwork";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Produkten saknas" };
  return {
    title: `${product.brand} ${product.name} – ${SHOP_NAME}`,
    description: product.description,
  };
}

function StockNote({ stock }: { stock: number }) {
  const text =
    stock === 0
      ? "Slutsåld – nytt parti kan komma"
      : stock <= LOW_STOCK_LIMIT
        ? `Endast ${stock} kvar i detta parti`
        : "I lager – begränsat parti";
  return (
    <p className="mt-5 flex items-center gap-2.5 text-sm text-foreground/90">
      <span
        className={`h-2 w-2 rounded-full ${stock === 0 ? "bg-muted/50" : "bg-accent"}`}
      />
      {text}
    </p>
  );
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const others = products.filter((p) => p.slug !== product.slug);

  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pt-32 pb-20">
        <Reveal className="mb-10">
          <Link
            href="/butik"
            className="text-sm uppercase tracking-wide link-underline text-muted"
          >
            ← {SHOP_NAME}
          </Link>
        </Reveal>

        <div className="grid gap-12 md:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="border border-line bg-white/[0.02] p-3 sm:p-4">
              <ProductImage
                product={product}
                variant="main"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="w-full"
              />
            </div>
            <p className="mt-2 text-xs text-muted">
              Bilden är en illustration – förpackningen kan se annorlunda ut.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <p className="text-sm uppercase tracking-[0.3em] text-accent/80">
              {product.brand}
            </p>
            <h1 className="hero-name mt-3 font-display text-4xl sm:text-5xl">
              {product.name}
            </h1>
            <div className="mt-5 h-px w-24 bg-[linear-gradient(90deg,var(--accent),transparent)]" />
            <p className="mt-5 text-muted">{product.tagline}</p>

            <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <p className="font-display text-3xl text-accent">
                {formatPrice(product.price)}
              </p>
              {product.listPrice != null && (
                <p className="text-sm text-muted">
                  Rek. pris ca {formatPrice(product.listPrice)}
                </p>
              )}
            </div>
            <p className="mt-1 text-xs text-muted/70">Inkl. moms</p>

            <StockNote stock={product.stock} />

            <p className="mt-6 leading-relaxed text-muted">
              {product.description}
            </p>

            <AddToCartButton slug={product.slug} withQuantity className="mt-8" />

            <ul className="mt-8 space-y-2.5 border-t border-line pt-6 text-sm text-muted">
              <li>
                Frakt {SHIPPING_FEE} kr – fri frakt från {FREE_SHIPPING_FROM} kr
              </li>
              <li>Skickas spårbart med PostNord inom 1–3 vardagar</li>
              <li>
                14 dagars ångerrätt ·{" "}
                <Link
                  href="/butik/kopvillkor"
                  className="link-underline text-accent"
                >
                  Köpvillkor
                </Link>
              </li>
            </ul>

            <h2 className="mt-10 text-xs uppercase tracking-[0.3em] text-accent/80">
              Detaljer
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {product.details.map((d) => (
                <li key={d} className="flex gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {d}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {others.length > 0 && (
        <section>
          <div className="section-divider mx-auto max-w-6xl" />
          <div className="mx-auto max-w-6xl px-6 py-20">
            <Reveal className="mb-10 flex items-end justify-between">
              <h2 className="font-display text-3xl text-accent">Mer i butiken</h2>
              <Link
                href="/butik"
                className="text-sm uppercase tracking-wide link-underline text-muted"
              >
                Se alla
              </Link>
            </Reveal>
            <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((p, i) => (
                <Reveal key={p.slug} delay={i * 100}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
