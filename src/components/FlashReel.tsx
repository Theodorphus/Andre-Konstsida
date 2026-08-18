"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type { BaraBastaItem } from "@/lib/baraBasta";

/** Millisekunder per bild i montaget. */
const CUT_MS = 380;
/** Övertoningen mellan två bilder. Kortare än CUT_MS, så att varje motiv hinner
 *  stå still en stund innan nästa tar över. */
const CROSSFADE_MS = 180;
/** Nödutgång om någon bild aldrig rapporterar att den laddat. */
const LOAD_TIMEOUT_MS = 2200;

type Phase = "idle" | "burst" | "settled";

const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReduce(onChange: () => void) {
  const mq = window.matchMedia(REDUCE_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * Läser prefers-reduced-motion som en extern källa istället för via en effekt,
 * så att värdet finns redan vid första renderingen.
 */
function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReduce,
    () => window.matchMedia(REDUCE_QUERY).matches,
    () => false,
  );
}

/**
 * Hero för "Bara det bästa": ett montage där alla bilder tonar förbi och sedan
 * landar på det första motivet i långsam ken-burns.
 *
 * Två saker är medvetna och bör inte "förenklas" bort:
 *
 * 1. Alla bildrutor mörkas ner under montaget (brightness ~0.6). Motiven växlar
 *    mellan nästan vitt och nästan svart över hela skärmen, och nedtoningen
 *    plattar ut skillnaden mellan rutorna — samma sorts luminansblink som WCAG
 *    2.3.1 varnar för, här i lugnare takt (drygt två bilder per sekund, med
 *    övertoning emellan). Ljuset kommer tillbaka först när bilden landat.
 * 2. Montaget startar först när alla bilder är dekodade, annars hackar det.
 *    Lågupplösta motiv får extra blur under klippen, vilket döljer att de är
 *    små.
 */
export default function FlashReel({ items }: { items: BaraBastaItem[] }) {
  const reduced = usePrefersReducedMotion();

  const [phase, setPhase] = useState<Phase>("idle");
  const [active, setActive] = useState(0);

  const timers = useRef<number[]>([]);
  const loadedCount = useRef(0);
  const started = useRef(false);

  const clearTimers = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  }, []);

  const settle = useCallback(() => {
    clearTimers();
    setActive(0);
    setPhase("settled");
  }, [clearTimers]);

  const runBurst = useCallback(() => {
    clearTimers();
    setActive(0);
    setPhase("burst");
    // Ett varv genom motiven, inte fler: i den här takten blir en andra runda
    // bara väntan innan rubriken får komma fram.
    const cuts = Math.max(items.length - 1, 1);
    for (let i = 1; i <= cuts; i++) {
      timers.current.push(
        window.setTimeout(() => setActive(i % items.length), i * CUT_MS),
      );
    }
    timers.current.push(window.setTimeout(settle, (cuts + 1) * CUT_MS));
  }, [clearTimers, items.length, settle]);

  /** Startar montaget en gång, när bilderna är på plats. */
  const startOnce = useCallback(() => {
    if (started.current || reduced) return;
    started.current = true;
    runBurst();
  }, [reduced, runBurst]);

  const onImageLoad = () => {
    loadedCount.current += 1;
    if (loadedCount.current >= items.length) startOnce();
  };

  /**
   * Säkerhetsnät. Hinner inte alla bilder fram i tid spelar vi INTE montaget –
   * ett montage av halvladdade bilder är bara grötigt. Då hoppar vi direkt till
   * den landade hero:n, som ändå är sidans viktigaste bild.
   */
  useEffect(() => {
    if (reduced) return;
    const t = window.setTimeout(() => {
      if (started.current) return;
      started.current = true;
      if (loadedCount.current >= items.length) runBurst();
      else settle();
    }, LOAD_TIMEOUT_MS);
    return () => window.clearTimeout(t);
  }, [reduced, items.length, runBurst, settle]);

  // Scrollar man under montaget vill man se sidan, inte effekten.
  useEffect(() => {
    if (phase !== "burst") return;
    const onScroll = () => {
      if (window.scrollY > 24) settle();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [phase, settle]);

  useEffect(() => clearTimers, [clearTimers]);

  // Reduced motion visar aldrig montaget – då är bilden landad från början.
  const effective: Phase = reduced ? "settled" : phase;
  const bursting = effective === "burst";
  const settled = effective === "settled";

  return (
    <section
      className="hero-paint relative h-[100svh] w-full overflow-hidden"
      aria-label="Bara det bästa"
    >
      {items.map((item, i) => {
        const isActive = i === active;
        // Små original tål inte fullskärm skarpt – de får bli ljusglimtar.
        const softenSmall = bursting && item.tier === "small";
        return (
          <div
            key={item.slug}
            aria-hidden={!isActive || bursting}
            className="absolute inset-0"
            style={{
              opacity: isActive ? 1 : 0,
              transition: bursting
                ? `opacity ${CROSSFADE_MS}ms ease-in-out`
                : "opacity 700ms cubic-bezier(0.22,1,0.36,1)",
            }}
          >
            <Image
              src={item.src}
              alt={settled && isActive ? item.title : ""}
              fill
              priority
              sizes="100vw"
              placeholder="blur"
              blurDataURL={item.blurDataURL}
              className={`object-cover ${
                settled && isActive && !reduced ? "ken-burns" : ""
              }`}
              style={{
                filter: bursting
                  ? `brightness(0.62) saturate(1.15) blur(${softenSmall ? 12 : 2}px)`
                  : "brightness(1) saturate(1)",
                transform: bursting ? "scale(1.1)" : undefined,
                transition:
                  "filter 700ms ease, transform 900ms cubic-bezier(0.22,1,0.36,1)",
              }}
              onLoad={onImageLoad}
            />
          </div>
        );
      })}

      {/* Läsbarhetsvinjett, samma trippel-scrim som startsidans hero använder.
          Motiven är produktbilder med både nästan vita och nästan svarta partier,
          så rubriken behöver en egen mörk ellips under sig för att hålla ihop –
          bara kantvinjettering räcker inte. */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* Kantmörkning. */}
        <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_35%,transparent_30%,rgba(8,10,18,0.85)_100%)]" />
        {/* Mörk ellips bakom rubriken. */}
        <div className="absolute inset-0 bg-[radial-gradient(62%_44%_at_50%_48%,rgba(6,7,9,0.78)_0%,rgba(6,7,9,0.38)_55%,transparent_78%)]" />
        {/* Band för header och scrollhint. */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,7,9,0.7)_0%,transparent_18%,transparent_78%,rgba(6,7,9,0.8)_100%)]" />
        {/* Platt scrim – släpps upp under montaget så klippen får behålla kraft. */}
        <div
          className="absolute inset-0 bg-[var(--background)]"
          style={{
            opacity: bursting ? 0.1 : 0.4,
            transition: "opacity 700ms ease",
          }}
        />
      </div>

      {/* Guldsvep som flickrar vid varje klipp – ett tunt ljusstråk, inte en
          helskärmsblink, så att luminansen håller sig i schack. Ligger ovanpå
          vinjetten, annars dämpas det bort. */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 ${
          bursting ? "flash-sweep" : ""
        }`}
        style={{ opacity: bursting ? 1 : 0, transition: "opacity 400ms ease" }}
      />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <div
          style={{
            opacity: settled ? 1 : 0,
            transform: settled ? "none" : "translateY(20px)",
            transition:
              "opacity 1.1s cubic-bezier(0.22,1,0.36,1) 0.15s, transform 1.1s cubic-bezier(0.22,1,0.36,1) 0.15s",
          }}
        >
          <p className="text-xs uppercase tracking-[0.42em] text-accent/70">
            André Roslund
          </p>
          <h1 className="hero-name font-display mt-5 text-5xl sm:text-6xl md:text-7xl">
            Bara det bästa
          </h1>
          <div className="gold-rule mt-6" />
        </div>
      </div>

      {settled && (
        <div className="absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-5">
          <span className="scroll-cue text-xs uppercase tracking-[0.3em] text-accent/60">
            Scrolla
          </span>
          {!reduced && (
            <button
              type="button"
              onClick={runBurst}
              className="link-underline text-[0.7rem] uppercase tracking-[0.25em] text-foreground/45 transition-colors hover:text-accent"
            >
              Spela igen
            </button>
          )}
        </div>
      )}
    </section>
  );
}
