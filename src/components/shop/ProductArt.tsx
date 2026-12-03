import type { ProductArtConfig } from "@/lib/shop";

interface Props {
  /** Unikt prefix för SVG-id:n – samma produkt kan synas flera gånger per sida. */
  uid: string;
  art: ProductArtConfig;
  label: string;
  className?: string;
}

type IdFn = (name: string) => string;

/**
 * Akvarell-illustration som platshållare för produktfoton. Ritas helt i SVG
 * (papper, laveringar, block/färgask/tuber) så att butiken ser färdig ut innan
 * riktiga bilder finns.
 */
export default function ProductArt({ uid, art, label, className }: Props) {
  const id: IdFn = (name) => `${uid}-${name}`;
  const url: IdFn = (name) => `url(#${id(name)})`;
  const accents =
    art.kind === "block"
      ? art.wash
      : art.kind === "tubes"
        ? [art.tubes[4], art.tubes[3], art.tubes[0]]
        : [art.pans[8], art.pans[5], art.pans[1]];

  return (
    <svg
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={label}
      className={className}
    >
      <defs>
        <radialGradient id={id("paper")} cx="50%" cy="38%" r="80%">
          <stop offset="0" stopColor="#f8f3e8" />
          <stop offset="1" stopColor="#e3d8c2" />
        </radialGradient>
        {/* Oregelbundna, mjuka kanter som på en akvarellavering */}
        <filter id={id("wash")} x="-40%" y="-40%" width="180%" height="180%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.015"
            numOctaves="3"
            seed={art.kind === "block" ? 3 : 7}
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="55"
            xChannelSelector="R"
            yChannelSelector="G"
            result="warped"
          />
          <feGaussianBlur in="warped" stdDeviation="4" />
        </filter>
        {/* Papperskorn */}
        <filter id={id("grain")} x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="2"
            stitchTiles="stitch"
          />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.25  0 0 0 0 0.2  0 0 0 0 0.12  0 0 0 0.12 0"
          />
        </filter>
        <filter id={id("shadow")} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow
            dx="0"
            dy="16"
            stdDeviation="16"
            floodColor="#2a2114"
            floodOpacity="0.3"
          />
        </filter>
      </defs>

      <rect width="400" height="500" fill={url("paper")} />

      <g
        filter={url("wash")}
        opacity="0.32"
        style={{ mixBlendMode: "multiply" }}
      >
        <circle cx="70" cy="70" r="95" fill={accents[0]} />
        <circle cx="345" cy="455" r="110" fill={accents[1]} />
        <circle cx="360" cy="120" r="55" fill={accents[2]} />
      </g>

      {art.kind === "block" ? (
        <PaperBlock id={id} url={url} wash={art.wash} />
      ) : art.kind === "tubes" ? (
        <Tubes id={id} url={url} colors={art.tubes} />
      ) : (
        <PaintSet id={id} url={url} tin={art.tin} pans={art.pans} />
      )}

      <rect width="400" height="500" filter={url("grain")} />
    </svg>
  );
}

/** Akvarellblock (23 × 31 cm) med en abstrakt landskapslavering på översta arket. */
function PaperBlock({ id, url, wash }: { id: IdFn; url: IdFn; wash: string[] }) {
  const x = 75;
  const y = 70;
  const w = 250;
  const h = 337;
  const edges = ["#d6cbb6", "#e2d8c5", "#ebe3d3", "#f1ebdf", "#f6f1e7"];
  // Målad yta med "maskeringstejp"-marginal
  const m = 16;

  return (
    <g transform="rotate(-4 200 250)">
      <g filter={url("shadow")}>
        <rect x={x + 12} y={y + 12} width={w} height={h} rx="3" fill="#2f2a25" />
      </g>
      {[10, 8, 6, 4, 2].map((o, i) => (
        <rect
          key={o}
          x={x + o}
          y={y + o}
          width={w}
          height={h}
          rx="2"
          fill={edges[i]}
        />
      ))}
      <rect x={x} y={y} width={w} height={h} rx="2" fill="#fbf8f1" />

      <clipPath id={id("sheet")}>
        <rect x={x + m} y={y + m} width={w - 2 * m} height={h - 2 * m} />
      </clipPath>
      <g clipPath={url("sheet")}>
        <g filter={url("wash")} style={{ mixBlendMode: "multiply" }}>
          <ellipse cx={x + w * 0.45} cy={y + 50} rx={w * 0.8} ry="105" fill={wash[0]} opacity="0.5" />
          <ellipse cx={x + w * 0.78} cy={y + 130} rx="70" ry="55" fill={wash[1]} opacity="0.45" />
          <ellipse cx={x + w * 0.3} cy={y + 222} rx={w * 0.75} ry="40" fill={wash[3]} opacity="0.5" />
          <ellipse cx={x + w * 0.6} cy={y + h - 30} rx={w * 0.85} ry="75" fill={wash[2]} opacity="0.5" />
        </g>
      </g>

      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="2"
        fill="none"
        stroke="#3a332c"
        strokeOpacity="0.3"
        strokeWidth="1.2"
      />
    </g>
  );
}

/** Uppfälld färgask med 12 helkoppar, blandningslock och en pensel. */
function PaintSet({
  id,
  url,
  tin,
  pans,
}: {
  id: IdFn;
  url: IdFn;
  tin: "silver" | "black";
  pans: string[];
}) {
  const metal =
    tin === "silver"
      ? ["#eceef1", "#b0b6be", "#7d838c"]
      : ["#4a4e57", "#24272c", "#111316"];

  // 4 × 3 koppar i facket
  const cols = 4;
  const pw = 52;
  const ph = 56;
  const trayX = 70;
  const trayY = 176;
  const trayW = 260;
  const trayH = 212;
  const pad = 12;
  const gapX = (trayW - 2 * pad - cols * pw) / (cols - 1);
  const gapY = (trayH - 2 * pad - 3 * ph) / 2;

  return (
    <g>
      <defs>
        <linearGradient id={id("metal")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={metal[0]} />
          <stop offset="0.55" stopColor={metal[1]} />
          <stop offset="1" stopColor={metal[2]} />
        </linearGradient>
      </defs>

      <g filter={url("shadow")}>
        <rect x="58" y="56" width="284" height="104" rx="14" fill={url("metal")} />
        <rect x="58" y="164" width="284" height="236" rx="14" fill={url("metal")} />
      </g>

      {/* Lockets blandningsytor */}
      <rect x="70" y="68" width="260" height="80" rx="8" fill="#f5f2eb" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect
            x={82 + i * 84}
            y="80"
            width="68"
            height="56"
            rx="6"
            fill="#ece7dd"
            stroke="#d8d1c3"
          />
          {i !== 1 && (
            <ellipse
              cx={82 + i * 84 + 34}
              cy="110"
              rx="22"
              ry="13"
              fill={pans[i === 0 ? 7 : 3]}
              opacity="0.28"
            />
          )}
        </g>
      ))}

      {/* Gångjärn */}
      <rect x="64" y="158" width="272" height="8" rx="4" fill={metal[2]} opacity="0.7" />

      {/* Facket med koppar */}
      <rect x={trayX} y={trayY} width={trayW} height={trayH} rx="8" fill="#f5f2eb" />
      {pans.slice(0, 12).map((color, i) => {
        const px = trayX + pad + (i % cols) * (pw + gapX);
        const py = trayY + pad + Math.floor(i / cols) * (ph + gapY);
        return (
          <g key={i}>
            <rect x={px} y={py} width={pw} height={ph} rx="5" fill="#fdfcf9" stroke="#d6cfc1" />
            <rect x={px + 5} y={py + 5} width={pw - 10} height={ph - 10} rx="3" fill={color} />
            <ellipse cx={px + 18} cy={py + 16} rx="11" ry="6" fill="#fff" opacity="0.28" />
          </g>
        );
      })}

      {/* Pensel */}
      <g transform="translate(112 466) rotate(-21)" filter={url("shadow")}>
        <rect x="0" y="-4.5" width="176" height="9" rx="4.5" fill="#7b2e22" />
        <rect x="170" y="-6" width="38" height="12" rx="2" fill="#c9ccd2" stroke="#8d929a" strokeWidth="0.8" />
        <path d="M206 -6 C228 -7 244 -3 256 0 C244 3 228 7 206 6 Z" fill="#3a2a1d" />
        <path d="M236 -3 C246 -2 252 -1 256 0 C252 1 246 2 236 3 Z" fill={pans[7]} />
      </g>
    </g>
  );
}

/** Akvarelltuber som ligger snett bredvid varandra, med färgad etikett och svart kork. */
function Tubes({ id, url, colors }: { id: IdFn; url: IdFn; colors: string[] }) {
  const gap = 52;
  const firstY = 250 - ((colors.length - 1) * gap) / 2;

  return (
    <g transform="rotate(-18 200 250)">
      <defs>
        <linearGradient id={id("tube")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fdfcfa" />
          <stop offset="0.55" stopColor="#e7e4de" />
          <stop offset="1" stopColor="#b9b4ab" />
        </linearGradient>
        <linearGradient id={id("shine")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="0.4" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      <g filter={url("shadow")}>
        {colors.map((color, i) => {
          const y = firstY + i * gap;
          // Varannan tub förskjuten, så att raden inte ser uppställd ut
          const x = 62 + (i % 2) * 16;
          return (
            <g key={i}>
              {/* Krympt ände */}
              <rect x={x} y={y - 17} width="20" height="34" rx="2" fill="#dcd8d0" />
              {[5, 10, 15].map((dx) => (
                <line
                  key={dx}
                  x1={x + dx}
                  y1={y - 16}
                  x2={x + dx}
                  y2={y + 16}
                  stroke="#b3ada3"
                  strokeWidth="1"
                />
              ))}
              {/* Tubkropp som smalnar av mot halsen */}
              <path
                d={`M${x + 18} ${y - 16} H${x + 196} Q${x + 214} ${y - 15} ${x + 222} ${y - 7} V${y + 7} Q${x + 214} ${y + 15} ${x + 196} ${y + 16} H${x + 18} Z`}
                fill={url("tube")}
              />
              {/* Etikett i tubens kulör */}
              <rect x={x + 64} y={y - 16} width="112" height="32" fill={color} />
              <rect x={x + 72} y={y - 6} width="54" height="3" rx="1.5" fill="#fff" opacity="0.75" />
              <rect x={x + 72} y={y + 2} width="32" height="2.5" rx="1.25" fill="#fff" opacity="0.5" />
              <path
                d={`M${x + 18} ${y - 16} H${x + 196} Q${x + 214} ${y - 15} ${x + 222} ${y - 7} V${y + 7} Q${x + 214} ${y + 15} ${x + 196} ${y + 16} H${x + 18} Z`}
                fill={url("shine")}
              />
              {/* Hals och kork */}
              <rect x={x + 221} y={y - 7} width="8" height="14" fill="#c9c5bd" />
              <rect x={x + 227} y={y - 13} width="34" height="26" rx="4" fill="#26221d" />
              {[7, 14, 21, 28].map((dx) => (
                <line
                  key={dx}
                  x1={x + 227 + dx}
                  y1={y - 12}
                  x2={x + 227 + dx}
                  y2={y + 12}
                  stroke="#4a443c"
                  strokeWidth="1.2"
                />
              ))}
            </g>
          );
        })}
      </g>
    </g>
  );
}
