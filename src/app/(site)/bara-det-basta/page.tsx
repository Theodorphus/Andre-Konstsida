import type { Metadata } from "next";
import Link from "next/link";
import FlashReel from "@/components/FlashReel";
import VitrinCard from "@/components/VitrinCard";
import Reveal from "@/components/Reveal";
import { baraBasta, baraBastaIntro } from "@/lib/baraBasta";

export const metadata: Metadata = {
  title: "Bara det bästa",
  description:
    "André Roslund om det som får plats i ett liv: hantverk, guld, eld och stilla morgnar vid Medelhavet.",
};

/**
 * Vitrinens layout. Ordningen och kolumnbredderna är satta för hand istället för
 * härledda ur `tier` – det är sex motiv, och ett rutnät som går jämnt ihop
 * (4+2 | 3+3 | 2+2+text) är lättare att läsa än en regel som råkar ge samma sak.
 */
const layout = [
  {
    // Makrobeskärning som inte går att frilägga (se scripts/prep-bara-basta.mjs).
    // Inramad, med `tone` som drar den ljusgrå studiobakgrunden mot benvitt.
    slug: "armbandsur",
    span: "sm:col-span-4",
    aspect: "16 / 10",
    sizes: "(max-width: 640px) 100vw, 640px",
    tone: true,
  },
  {
    // Stående beskärning så att kortet blir lika högt som uret intill och raden
    // får bildtexter på samma baslinje. Myntklustret ligger centrerat i
    // originalet och tål att kantas av i sidorna.
    slug: "krugerrand",
    span: "sm:col-span-2",
    aspect: "3 / 4",
    sizes: "(max-width: 640px) 100vw, 320px",
  },
  {
    slug: "flambering",
    span: "sm:col-span-3",
    aspect: "16 / 9",
    sizes: "(max-width: 640px) 100vw, 480px",
  },
  {
    // Frilägningen av samekniven blev inte bra nog att använda – den nästan vita
    // benslidan gick ihop med bakgrunden. Den visas därför inramad, med en tät
    // 16/9-beskärning som skalar bort större delen av det tomma vita fältet, och
    // med `tone` som drar ner den kvarvarande vitheten till sidans benvita ton.
    // Samma proportioner som flamberingen så att raden får jämn höjd.
    slug: "samekniv",
    span: "sm:col-span-3",
    aspect: "16 / 9",
    sizes: "(max-width: 640px) 100vw, 480px",
    tone: true,
  },
  // De två små motiven delar bredd och proportion så att raden får jämn höjd.
  // 360 px är villans originalbredd och alltså det gemensamma taket – guldtackan
  // (447 px) snävas in till samma mått, aldrig uppskalad.
  {
    slug: "guldtacka",
    span: "sm:col-span-2",
    aspect: "4 / 3",
    sizes: "360px",
    maxWidth: 360,
  },
  {
    slug: "villa",
    span: "sm:col-span-2",
    aspect: "4 / 3",
    sizes: "360px",
    maxWidth: 360,
  },
] as const;

export default function BaraDetBastaPage() {
  const bySlug = new Map(baraBasta.map((i) => [i.slug, i]));

  return (
    <>
      <FlashReel items={baraBasta} />

      <section className="mx-auto max-w-6xl px-6 py-24">
        <Reveal as="header" className="mb-16 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.32em] text-accent/70">
            Vitrinen
          </p>
          <div className="mt-5 h-px w-24 bg-[linear-gradient(90deg,var(--accent),transparent)]" />
          <p className="mt-6 text-lg leading-relaxed text-muted">
            {baraBastaIntro}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-6">
          {layout.map((cell, i) => {
            const item = bySlug.get(cell.slug);
            if (!item) return null;
            return (
              <Reveal key={cell.slug} className={cell.span} delay={(i % 2) * 120}>
                <VitrinCard
                  item={item}
                  aspect={cell.aspect}
                  sizes={cell.sizes}
                  tone={"tone" in cell ? cell.tone : undefined}
                  maxWidth={"maxWidth" in cell ? cell.maxWidth : undefined}
                />
              </Reveal>
            );
          })}

          {/* Fyller de sista två kolumnerna så raden går jämnt ihop. */}
          <Reveal
            className="sm:col-span-2 sm:self-center"
            delay={240}
          >
            <div className="border-l border-line pl-6">
              <p className="font-display text-xl leading-snug text-foreground/85">
                Kvalitet är inte mängd. Det är att någon brydde sig om
                detaljen ingen skulle se.
              </p>
              <Link
                href="/galleri"
                className="btn-gold mt-7 inline-block px-6 py-3 text-xs uppercase tracking-[0.2em]"
              >
                Se galleriet
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
