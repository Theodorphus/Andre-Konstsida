/**
 * Lokalt innehåll för "Bara det bästa". Bildfiler, mått och platshållare
 * genereras av `npm run prep:bara` från de orörda originalbilderna.
 */

export type BaraBastaTier = "hero" | "large" | "medium" | "small";

export type BaraBastaItem = {
  slug: string;
  title: string;
  caption: string;
  /** Bästa bredaste WebP-varianten. */
  src: string;
  /** Frilagd PNG/WebP med alfa, om frilägging lyckades. */
  cutoutSrc?: string;
  /** Native-mått på originalet. */
  width: number;
  height: number;
  blurDataURL: string;
  /** Största rimliga visningsstorlek, härledd ur native-bredden. */
  tier: BaraBastaTier;
};

export const baraBastaIntro =
  "Det behöver inte vara mycket. Men det som får plats i mitt liv ska vara " +
  "gjort med omsorg – av en urmakare, en slöjdare eller av mig själv vid spisen.";

export const baraBasta: BaraBastaItem[] = [
  {
    slug: "armbandsur",
    title: "Longines Master Collection",
    caption: "Schweiziskt urverk, automatiskt",
    src: "/images/bara-basta/armbandsur-1920w.webp",
    width: 1920,
    height: 1920,
    blurDataURL: "data:image/webp;base64,UklGRoQAAABXRUJQVlA4IHgAAABQAgCdASoQABAAAsBIJaQAD4zQd2+9VjLRPgAA/vKR5iQ2penfc6WP8vJGmtfHos7Xz9wv15M4LNW80h7V3JJIxILpxGajT1sycDso6DsBazfmequ1+lgUtLMkC0Gi6/BHOakVJHFAPYGaF+6Ahiltek750aCe1AA=",
    tier: "hero",
  },
  {
    slug: "krugerrand",
    title: "Krügerrand",
    caption: "Sydafrikanskt guld, 1 oz",
    src: "/images/bara-basta/krugerrand-800w.webp",
    width: 800,
    height: 800,
    blurDataURL: "data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAACQAgCdASoQABAAAsBIJYwCdH8AgozEP+RlbaThwAD+9flwiBeKZvPal7sJwXyupDfzxkX9wlasaM4IouJhP7Ovhf1CRHnGKuQSDCCdeQbwOw3Yb03O6jFA/hrLAC/3WS4gneY86AAAAA==",
    tier: "large",
  },
  {
    slug: "guldtacka",
    title: "Johnson Matthey",
    caption: "Finguld 999,9 – 1 troy ounce",
    src: "/images/bara-basta/guldtacka-447w.webp",
    cutoutSrc: "/images/bara-basta/guldtacka-cutout-447w.webp",
    width: 447,
    height: 447,
    blurDataURL: "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAAAQAgCdASoQABAAAsBIJaACdEf/gbhxQDJ6AP77Rvin/i7TrEaohsmjPhYOz8mclvwWDh84GaoZFiHR7gwPmDw5sxDQAQWMaPgU6XURnjG80AAA",
    tier: "small",
  },
  {
    slug: "flambering",
    title: "Flambering",
    caption: "Egen hand, egen eld",
    src: "/images/bara-basta/flambering-719w.webp",
    width: 719,
    height: 376,
    blurDataURL: "data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAAAwAgCdASoQAAgAAsBIJbACdAEXa3tcunCJgAD+zucngtOXCntG5Tvi2Hgr5mgJ7+vKx4lbbFBXe7BKxBoC9e5fAiC47m9rGvpJAPbEN57qVwVil9rE8HVL1YKpbX56CIKAAA==",
    tier: "medium",
  },
  {
    slug: "villa",
    title: "Vid Medelhavet",
    caption: "Stilla morgnar, salt i luften",
    src: "/images/bara-basta/villa-360w.webp",
    width: 360,
    height: 280,
    blurDataURL: "data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAAAQAgCdASoQAAwAAsBIJbACdADcRTaDnJVAAP5bgH03EukQlHb+kgLQg5HNfr5KtM1XExzX1cxwyoidOSB2qMjm793/u1+11DnaozRVtu1AZk91JJC10dzhyccW8IQq1bAAAA==",
    tier: "small",
  },
  {
    slug: "samekniv",
    title: "Samekniv",
    caption: "Slöjd i ben och läder",
    src: "/images/bara-basta/samekniv-1290w.webp",
    width: 1290,
    height: 1290,
    blurDataURL: "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAACQAgCdASoQABAAAsBIJZwCdH8Agny/z88+50YIAAD++6SIQBGR5iNGkkDiRMNWsCDIgs1fiTI8cx3xAoGdvvyr+OLn8OmAVAiL/isAAAA=",
    tier: "hero",
  },
];
