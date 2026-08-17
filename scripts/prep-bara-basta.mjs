import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = path.join(projectRoot, "public", "images", "Bara_basta");
const originalDir = path.join(sourceDir, "_original");
const outputDir = path.join(projectRoot, "public", "images", "bara-basta");
const manifestPath = path.join(projectRoot, "src", "lib", "baraBasta.ts");

const items = [
  {
    file: "longines-master-collection-l2-843-4-63-2-detailed-view-2000x2000-1-3aba2f.jpg",
    slug: "armbandsur",
    title: "Longines Master Collection",
    caption: "Schweiziskt urverk, automatiskt",
    // Medvetet INGEN frilägging. Bilden är en tät makrobeskärning: uret fyller
    // nästan hela ramen och läderremmen löper ut över bildkanten. Det finns
    // ingen sluten silhuett att lyfta ut, så en frilagd version blir ett motiv
    // som är avskuret av ingenting – det läser som ett fel. Den visas inramad.
  },
  {
    file: "2da794bc2cad937c5c26dbc858083b3f51b61550_original.jpeg",
    slug: "krugerrand",
    title: "Krügerrand",
    caption: "Sydafrikanskt guld, 1 oz",
  },
  {
    file: "images (1).jpg",
    slug: "guldtacka",
    title: "Johnson Matthey",
    caption: "Finguld 999,9 – 1 troy ounce",
    cutout: true,
  },
  {
    file: "IMG_3932.jpg",
    slug: "flambering",
    title: "Flambering",
    caption: "Egen hand, egen eld",
  },
  {
    file: "SH-spanish-lifestyle-properties-04.webp",
    slug: "villa",
    title: "Vid Medelhavet",
    caption: "Stilla morgnar, salt i luften",
  },
  {
    file: "large_item_898220_4ca9343ce5.jpg",
    slug: "samekniv",
    title: "Samekniv",
    caption: "Slöjd i ben och läder",
  },
];

await fs.mkdir(originalDir, { recursive: true });
await fs.mkdir(outputDir, { recursive: true });

async function exists(file) {
  try {
    await fs.access(file);
    return true;
  } catch {
    return false;
  }
}

async function secureOriginal(item) {
  const source = path.join(sourceDir, item.file);
  const original = path.join(originalDir, item.file);
  if (!(await exists(original))) {
    if (!(await exists(source))) {
      throw new Error(`Originalet saknas: ${item.file}`);
    }
    await fs.rename(source, original);
  }
  return original;
}

function variantWidths(nativeWidth) {
  const half = Math.round(nativeWidth / 2);
  return half >= 200 ? [nativeWidth, half] : [nativeWidth];
}

function tierFor(width) {
  if (width >= 1200) return "hero";
  if (width >= 800) return "large";
  if (width >= 600) return "medium";
  return "small";
}

async function writeOriginalVariants(input, slug, width) {
  for (const variantWidth of variantWidths(width)) {
    const image = sharp(input).resize({ width: variantWidth, withoutEnlargement: true });
    await Promise.all([
      image.clone().avif({ quality: 55 }).toFile(path.join(outputDir, `${slug}-${variantWidth}w.avif`)),
      image.clone().webp({ quality: 78 }).toFile(path.join(outputDir, `${slug}-${variantWidth}w.webp`)),
    ]);
  }
}

async function removeStaleCutout(slug) {
  const files = await fs.readdir(outputDir);
  await Promise.all(
    files
      .filter((file) => file === `${slug}-cutout.png` || file.startsWith(`${slug}-cutout-`))
      .map((file) => fs.rm(path.join(outputDir, file), { force: true })),
  );
}

async function removeInterimCopy(slug) {
  await Promise.all(
    ["jpg", "jpeg", "webp", "png"].map((extension) =>
      fs.rm(path.join(outputDir, `${slug}.${extension}`), { force: true }),
    ),
  );
}

/**
 * Markerar bara ljusa, nästan neutrala pixlar som har kontakt med bildkanten.
 * Därmed blir vita reflexer och ljust ben inne i motivet kvar.
 *
 * Begränsning att känna till om fler motiv ska friläggas: tröskeln
 * `luminance >= 218` är absolut, så en bakgrund som *tonar* från vitt ner till
 * mellangrått fylls bara där den är ljusast och resten blir kvar som en opak
 * ruta. För en sådan bild behövs i stället en lokal likhetsjämförelse mot den
 * pixel fyllningen spreds från, så att varje steg bara behöver likna sin granne.
 */
async function makeCutout(input, slug) {
  const { data, info } = await sharp(input)
    .removeAlpha()
    .toColourspace("srgb")
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  const pixelCount = width * height;
  const background = new Uint8Array(pixelCount);
  const queued = new Uint8Array(pixelCount);
  const queue = new Int32Array(pixelCount);
  let head = 0;
  let tail = 0;

  const isBackgroundCandidate = (index) => {
    const offset = index * channels;
    const r = data[offset];
    const g = data[offset + 1];
    const b = data[offset + 2];
    const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    const chroma = Math.max(r, g, b) - Math.min(r, g, b);
    return luminance >= 218 && chroma <= 34;
  };
  const enqueue = (index) => {
    if (!queued[index] && isBackgroundCandidate(index)) {
      queued[index] = 1;
      queue[tail++] = index;
    }
  };

  for (let x = 0; x < width; x += 1) {
    enqueue(x);
    enqueue((height - 1) * width + x);
  }
  for (let y = 1; y < height - 1; y += 1) {
    enqueue(y * width);
    enqueue(y * width + width - 1);
  }

  while (head < tail) {
    const index = queue[head++];
    background[index] = 1;
    const x = index % width;
    const y = Math.floor(index / width);
    if (x > 0) enqueue(index - 1);
    if (x + 1 < width) enqueue(index + 1);
    if (y > 0) enqueue(index - width);
    if (y + 1 < height) enqueue(index + width);
  }

  const alpha = Buffer.alloc(pixelCount);
  for (let index = 0; index < pixelCount; index += 1) {
    alpha[index] = background[index] ? 0 : 255;
  }
  const softenedAlpha = await sharp(alpha, { raw: { width, height, channels: 1 } })
    .blur(1.2)
    .png()
    .toBuffer();
  const rgba = await sharp(data, { raw: { width, height, channels } })
    .joinChannel(softenedAlpha)
    .png()
    .trim({ background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .toBuffer();

  const pngPath = path.join(outputDir, `${slug}-cutout.png`);
  await sharp(rgba).png({ compressionLevel: 9 }).toFile(pngPath);
  const cutoutMeta = await sharp(rgba).metadata();
  for (const variantWidth of variantWidths(cutoutMeta.width)) {
    await sharp(rgba)
      .resize({ width: variantWidth, withoutEnlargement: true })
      .webp({ quality: 78, alphaQuality: 100 })
      .toFile(path.join(outputDir, `${slug}-cutout-${variantWidth}w.webp`));
  }
  return `/images/bara-basta/${slug}-cutout-${cutoutMeta.width}w.webp`;
}

async function readIntroExport() {
  const fallback =
    'export const baraBastaIntro =\n  "Det behöver inte vara mycket. Men det som får plats i mitt liv ska vara " +\n  "gjort med omsorg – av en urmakare, en slöjdare eller av mig själv vid spisen.";';
  if (!(await exists(manifestPath))) return fallback;
  const current = await fs.readFile(manifestPath, "utf8");
  return current.match(/export const baraBastaIntro\s*=[\s\S]*?;/)?.[0] ?? fallback;
}

function quote(value) {
  return JSON.stringify(value);
}

const introExport = await readIntroExport();
const manifestItems = [];

for (const item of items) {
  const original = await secureOriginal(item);
  await removeInterimCopy(item.slug);
  const metadata = await sharp(original).metadata();
  if (!metadata.width || !metadata.height) throw new Error(`Kunde inte läsa måtten för ${item.file}`);
  await writeOriginalVariants(original, item.slug, metadata.width);
  const blur = await sharp(original).resize({ width: 16 }).webp({ quality: 55 }).toBuffer();
  await removeStaleCutout(item.slug);
  const cutoutSrc = item.cutout ? await makeCutout(original, item.slug) : undefined;
  manifestItems.push({
    ...item,
    src: `/images/bara-basta/${item.slug}-${metadata.width}w.webp`,
    cutoutSrc,
    width: metadata.width,
    height: metadata.height,
    blurDataURL: `data:image/webp;base64,${blur.toString("base64")}`,
    tier: tierFor(metadata.width),
  });
}

const rows = manifestItems
  .map(
    (item) => `  {
    slug: ${quote(item.slug)},
    title: ${quote(item.title)},
    caption: ${quote(item.caption)},
    src: ${quote(item.src)},${item.cutoutSrc ? `\n    cutoutSrc: ${quote(item.cutoutSrc)},` : ""}
    width: ${item.width},
    height: ${item.height},
    blurDataURL: ${quote(item.blurDataURL)},
    tier: ${quote(item.tier)},
  }`,
  )
  .join(",\n");

const manifest = `/**
 * Lokalt innehåll för "Bara det bästa". Bildfiler, mått och platshållare
 * genereras av \`npm run prep:bara\` från de orörda originalbilderna.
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

${introExport}

export const baraBasta: BaraBastaItem[] = [
${rows},
];
`;

await fs.writeFile(manifestPath, manifest, "utf8");
console.log(`Skapade ${manifestItems.length} bildposter i ${path.relative(projectRoot, manifestPath)}.`);
