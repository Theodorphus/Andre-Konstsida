import Image from "next/image";
import type { ShopProduct } from "@/lib/shop";
import ProductArt from "./ProductArt";

interface Props {
  product: ShopProduct;
  /**
   * Var bilden visas. Ger SVG-reserven unika id:n – samma produkt kan synas
   * både på sidan och i varukorgen samtidigt.
   */
  variant: "card" | "main" | "cart";
  sizes: string;
  priority?: boolean;
  className?: string;
}

export default function ProductImage({
  product,
  variant,
  sizes,
  priority = false,
  className = "",
}: Props) {
  const alt = product.imageAlt ?? `Illustration av ${product.brand} ${product.name}`;

  return (
    <div className={`relative aspect-[4/5] ${className}`}>
      {product.image ? (
        <Image
          src={product.image}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <ProductArt
          uid={`${variant}-${product.slug}`}
          art={product.art}
          label={alt}
          className="h-full w-full"
        />
      )}
    </div>
  );
}
