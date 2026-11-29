/**
 * Varukorgen sparas i localStorage och läses via useSyncExternalStore,
 * så att servern alltid renderar en tom korg och klienten tar över efter
 * hydrering utan mismatch.
 */

export interface CartLine {
  slug: string;
  qty: number;
}

const KEY = "andre-art-cart-v1";
const EMPTY: CartLine[] = [];
const listeners = new Set<() => void>();

let cachedRaw: string | null = null;
let cached: CartLine[] = EMPTY;

function parse(raw: string | null): CartLine[] {
  if (!raw) return EMPTY;
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return EMPTY;
    return data.filter(
      (l): l is CartLine =>
        typeof l === "object" &&
        l !== null &&
        typeof l.slug === "string" &&
        Number.isInteger(l.qty) &&
        l.qty > 0,
    );
  } catch {
    return EMPTY;
  }
}

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function getCartSnapshot(): CartLine[] {
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cached = parse(raw);
  }
  return cached;
}

export function getServerCartSnapshot(): CartLine[] {
  return EMPTY;
}

export function subscribeCart(listener: () => void): () => void {
  listeners.add(listener);
  // Håll flera flikar i synk
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function writeCart(lines: CartLine[]): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(lines));
  } catch {
    // Lagring avstängd – korgen fungerar då inte mellan sidladdningar
  }
  listeners.forEach((l) => l());
}
