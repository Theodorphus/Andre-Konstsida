import { SHOP_NAME } from "@/lib/shop";

/**
 * Butikens märke: tre överlappande laveringar (sienna, ockra, blått) som
 * blandas där de möts – som färg på papper.
 */
export function ShopMark({ className = "" }: { className?: string }) {
  const blend = { mixBlendMode: "multiply" as const };
  return (
    <svg viewBox="0 0 40 40" aria-hidden className={className}>
      <circle cx="15" cy="16" r="10" fill="var(--wash-sienna)" opacity="0.8" style={blend} />
      <circle cx="25" cy="16" r="10" fill="var(--wash-ochre)" opacity="0.8" style={blend} />
      <circle cx="20" cy="25" r="10" fill="var(--wash-blue)" opacity="0.7" style={blend} />
    </svg>
  );
}

/** Ordmärke: "Saras" i kursiv rubrikstil över "FÄRGER OCH PAPPER". */
export function ShopWordmark({ className = "" }: { className?: string }) {
  const [first, ...rest] = SHOP_NAME.split(" ");
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <ShopMark className="h-9 w-9 shrink-0" />
      <span className="flex flex-col">
        <span className="font-display text-2xl italic leading-none text-accent">
          {first}
        </span>
        <span className="mt-1 text-[10px] uppercase leading-none tracking-[0.24em] text-foreground">
          {rest.join(" ")}
        </span>
      </span>
    </span>
  );
}
