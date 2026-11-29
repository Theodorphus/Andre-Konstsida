import Link from "next/link";
import ProductArt from "./ProductArt";
import AddToCartButton from "./AddToCartButton";
import { LOW_STOCK_LIMIT, type ShopProduct } from "@/lib/shop";
import { formatPrice } from "@/lib/artwork";

export default function ProductCard({ product }: { product: ShopProduct }) {
  const { stock } = product;
  const badge =
    stock === 0
      ? "Slutsåld"
      : stock <= LOW_STOCK_LIMIT
        ? `Endast ${stock} kvar`
        : null;

  return (
    <article className="group flex h-full flex-col">
      <Link href={`/butik/${product.slug}`} className="block">
        <div className="tile !aspect-[4/5]">
          <ProductArt
            uid={`card-${product.slug}`}
            art={product.art}
            label={`Illustration av ${product.brand} ${product.name}`}
            className={`product-art h-full w-full ${stock === 0 ? "opacity-60 saturate-50" : ""}`}
          />
          {badge && (
            <span className="absolute left-3 top-3 border border-line bg-[var(--background)]/85 px-3 py-1 text-xs uppercase tracking-widest text-accent backdrop-blur-sm">
              {badge}
            </span>
          )}
        </div>

        <div className="mt-5">
          <p className="text-xs uppercase tracking-[0.25em] text-accent/70">
            {product.brand}
          </p>
          <h3 className="mt-1.5 font-display text-xl leading-tight text-accent transition-colors duration-300 group-hover:text-[var(--accent-soft)]">
            {product.name}
          </h3>
          <p className="mt-1 text-sm text-muted">{product.tagline}</p>
        </div>
      </Link>

      <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <p className="font-display text-2xl text-foreground">
          {formatPrice(product.price)}
        </p>
        {product.listPrice != null && (
          <p className="text-xs text-muted">
            Rek. pris ca {formatPrice(product.listPrice)}
          </p>
        )}
      </div>

      <div className="mt-auto pt-5">
        <AddToCartButton slug={product.slug} />
      </div>
    </article>
  );
}
