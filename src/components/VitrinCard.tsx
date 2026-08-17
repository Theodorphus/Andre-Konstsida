"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { BaraBastaItem } from "@/lib/baraBasta";

interface Props {
  item: BaraBastaItem;
  /** Cellens proportioner. Styr både inramade och frilagda motiv. */
  aspect?: string;
  sizes?: string;
  /**
   * Dämpar en vit studiobakgrund till sidans benvita ton istället för ren vit.
   * Används för motiv som inte gick att frilägga – ett bländande vitt fält mot
   * det marinblå drar annars all uppmärksamhet till sig.
   */
  tone?: boolean;
  /**
   * Snävar in kortet ytterligare, utöver taket från originalbredden. Används för
   * att två celler på samma rad ska få samma höjd och därmed bildtexter på samma
   * baslinje.
   */
  maxWidth?: number;
}

/** Hur många grader kortet får lutas mot pekaren. */
const MAX_TILT = 5;

/**
 * Ett motiv i vitrinen. Två utseenden beroende på bilden:
 *
 * - Har den en frilagd version (`cutoutSrc`) svävar motivet fritt mot det
 *   marinblå med en guldglöd under sig – inget ram, ingen beskärning.
 * - Annars visas den som ett inramat kort med samma `.tile`-behandling som
 *   galleriet och samlingen använder.
 *
 * Motiv med `tier: "small"` får aldrig bli bredare än sitt original. Villan är
 * bara 360 px bred, och taket är det enda som håller den presentabel.
 */
export default function VitrinCard({
  item,
  aspect = "4 / 3",
  sizes,
  tone,
  maxWidth,
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState<{ x: number; y: number } | null>(null);

  const floating = !!item.cutoutSrc;
  // Aldrig bredare än originalet – det är taket som håller de små bilderna
  // presentabla. `maxWidth` kan snäva in ytterligare, men aldrig vidga.
  const cap = Math.min(item.width, maxWidth ?? Number.POSITIVE_INFINITY);
  const capped = item.tier === "small" || maxWidth !== undefined;

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: -py * MAX_TILT * 2, y: px * MAX_TILT * 2 });
  };

  return (
    <figure
      className="group"
      style={capped ? { maxWidth: cap, marginInline: "auto" } : undefined}
    >
      <div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={() => setTilt(null)}
        className="[perspective:1000px]"
      >
        <div
          className="transition-transform duration-500 ease-out"
          style={{
            transform: tilt
              ? `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
              : "rotateX(0deg) rotateY(0deg)",
            transformStyle: "preserve-3d",
          }}
        >
          {floating ? (
            // Samma cellproportioner som de inramade korten, men motivet
            // "containas" så att inget beskärs. Utan taket växer ett kvadratiskt
            // motiv till cellens fulla bredd och spräcker rutnätets rytm.
            <div
              className="vitrin-float relative flex items-center justify-center"
              style={{ aspectRatio: aspect }}
            >
              <Image
                src={item.cutoutSrc!}
                alt={item.title}
                width={item.width}
                height={item.height}
                sizes={sizes}
                className="max-h-full w-auto max-w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>
          ) : (
            <div className="tile" style={{ aspectRatio: aspect }}>
              <Image
                src={item.src}
                alt={item.title}
                width={item.width}
                height={item.height}
                sizes={sizes}
                placeholder="blur"
                blurDataURL={item.blurDataURL}
                className="h-full w-full object-cover"
              />
              {tone && (
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-[var(--foreground)] mix-blend-multiply"
                />
              )}
            </div>
          )}
        </div>
      </div>

      <figcaption className="mt-4">
        <h2 className="tile-label font-display text-xl leading-tight text-accent">
          {item.title}
        </h2>
        <p className="mt-1 text-sm text-muted">{item.caption}</p>
      </figcaption>
    </figure>
  );
}
