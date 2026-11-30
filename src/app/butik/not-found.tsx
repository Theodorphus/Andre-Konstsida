import Link from "next/link";

// Visas inne i butikens skal när en produkt saknas (t.ex. /butik/finns-inte).
export default function ShopNotFound() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-28 text-center">
      <p className="shop-eyebrow">Hittades inte</p>
      <h1 className="shop-title mt-4 text-4xl sm:text-5xl">
        Den här varan finns inte längre
      </h1>
      <p className="mt-5 leading-relaxed text-muted">
        Partierna är begränsade och ibland tar en vara slut för gott. Titta
        gärna in i resten av sortimentet.
      </p>
      <Link
        href="/butik"
        className="btn-shop isolate mt-8 inline-block px-6 py-3.5 text-xs uppercase tracking-[0.2em]"
      >
        Till sortimentet
      </Link>
    </section>
  );
}
