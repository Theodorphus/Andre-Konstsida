/**
 * Bearbetar butikens produktbilder och kopplar dem till produkterna.
 *
 *   1. Lägg originalbilder i public/images/butik/_original/
 *      (filnamnet ska innehålla produktens nyckelord, se listan nedan –
 *      t.ex. "sennelier-foto.jpg". Finns flera nyckelord i ett filnamn
 *      vinner det längsta, så "arches-grov.jpg" går till grovt Arches.)
 *   2. Kör: npm run prep:butik
 *
 * Varje bild beskärs till 4:5, skalas ner till max 1600×2000 och sparas som
 * WebP med innehållshash i filnamnet (så att CDN-cachen aldrig visar en gammal
 * bild). Sedan skrivs src/lib/shopImages.ts om, och då visar sajten bilden
 * i stället för SVG-illustrationen. Originalen är gitignorerade; saknas ett
 * original behålls den senast bearbetade bilden.
 */
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const originalDir = path.join(projectRoot, "public", "images", "butik", "_original");
const outputDir = path.join(projectRoot, "public", "images", "butik");
const manifestPath = path.join(projectRoot, "src", "lib", "shopImages.ts");

const MAX_WIDTH = 1600;
const MIN_WIDTH_WARNING = 1000;

const products = [
  { keyword: "arches", slug: "arches-akvarellblock-300g" },
  { keyword: "arches-grov", slug: "arches-akvarellblock-300g-grov" },
  { keyword: "saunders", slug: "saunders-waterford-akvarellblock-300g" },
  { keyword: "fabriano", slug: "fabriano-artistico-akvarellblock-300g" },
  { keyword: "winsor", slug: "winsor-newton-professional-akvarellset-12" },
  { keyword: "schmincke", slug: "schmincke-horadam-akvarellset-12" },
  { keyword: "daniel-smith", slug: "daniel-smith-extra-fine-essentials-6" },
  { keyword: "sennelier", slug: "sennelier-laquarelle-12-halvkoppar" },
  { keyword: "rembrandt", slug: "rembrandt-akvarellset-12-halvkoppar" },
];

/** Produkten vars längsta nyckelord finns i filnamnet. */
function ownerOf(fileName) {
  const name = fileName.toLowerCase();
  return products
    .filter((p) => name.includes(p.keyword))
    .sort((a, b) => b.keyword.length - a.keyword.length)[0];
}

const IMAGE_EXT = /\.(jpe?g|png|webp|avif|tiff?|heic)$/i;

async function listFiles(dir) {
  try {
    return (await fs.readdir(dir, { withFileTypes: true }))
      .filter((entry) => entry.isFile())
      .map((entry) => entry.name);
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

/** Tidigare bearbetade filer för en produkt: <slug>.webp eller <slug>-<hash>.webp */
function outputsFor(files, slug) {
  return files.filter((f) => f === `${slug}.webp` || new RegExp(`^${slug}-[0-9a-f]{8}\\.webp$`).test(f));
}

const originals = (await listFiles(originalDir)).filter((f) => IMAGE_EXT.test(f));
if (originals.length === 0) {
  console.warn(`Inga originalbilder i ${path.relative(projectRoot, originalDir)}/`);
}
await fs.mkdir(outputDir, { recursive: true });

const manifest = {};

for (const product of products) {
  const existing = outputsFor(await listFiles(outputDir), product.slug);
  const matches = originals.filter((f) => ownerOf(f) === product);

  if (matches.length > 1) {
    throw new Error(`Flera originalbilder matchar "${product.keyword}": ${matches.join(", ")}`);
  }

  if (matches.length === 0) {
    const keep = existing.sort().at(-1);
    if (keep) {
      manifest[product.slug] = `/images/butik/${keep}`;
      console.log(`${product.slug}: inget nytt original – behåller ${keep}`);
    } else {
      console.warn(`${product.slug}: ingen bild (filnamnet ska innehålla "${product.keyword}") – visar illustrationen.`);
    }
    continue;
  }

  const input = path.join(originalDir, matches[0]);
  const meta = await sharp(input).metadata();
  if (!meta.width || !meta.height) throw new Error(`Kunde inte läsa bildmåtten för ${matches[0]}`);
  const swaps = [5, 6, 7, 8].includes(meta.orientation ?? 1);
  const w = swaps ? meta.height : meta.width;
  const h = swaps ? meta.width : meta.height;

  // Största 4:5-utsnitt som ryms i originalet, sedan ner till max 1600 px bred
  const cropWidth = Math.min(w, Math.floor((h * 4) / 5));
  const targetWidth = Math.min(MAX_WIDTH, cropWidth);
  const targetHeight = Math.round((targetWidth * 5) / 4);
  if (targetWidth < MIN_WIDTH_WARNING) {
    console.warn(`Varning: ${matches[0]} blir bara ${targetWidth}×${targetHeight} px – använd gärna en större bild.`);
  }

  const buffer = await sharp(input)
    .rotate()
    .resize({ width: targetWidth, height: targetHeight, fit: "cover", position: "attention" })
    .webp({ quality: 82 })
    .toBuffer();

  const hash = crypto.createHash("sha256").update(buffer).digest("hex").slice(0, 8);
  const fileName = `${product.slug}-${hash}.webp`;

  for (const old of existing.filter((f) => f !== fileName)) {
    await fs.rm(path.join(outputDir, old));
  }
  await fs.writeFile(path.join(outputDir, fileName), buffer);
  manifest[product.slug] = `/images/butik/${fileName}`;

  console.log(`${matches[0]} → ${fileName} (${targetWidth}×${targetHeight} px, ${(buffer.length / 1024).toFixed(1)} kB)`);
}

const entries = Object.entries(manifest)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([slug, src]) => `  "${slug}": "${src}",`);

await fs.writeFile(
  manifestPath,
  [
    "// GENERERAD AV scripts/prep-butik.mjs – ändra inte för hand.",
    "// Lägg bilder i public/images/butik/_original/ och kör `npm run prep:butik`.",
    "",
    entries.length
      ? `export const productImages: Record<string, string> = {\n${entries.join("\n")}\n};`
      : "export const productImages: Record<string, string> = {};",
    "",
  ].join("\n"),
);
console.log(`Skrev ${path.relative(projectRoot, manifestPath)} (${entries.length} av ${products.length} produkter har bild).`);
