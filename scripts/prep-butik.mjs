import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const originalDir = path.join(projectRoot, "public", "images", "butik", "_original");
const outputDir = path.join(projectRoot, "public", "images", "butik");

const products = [
  { keyword: "arches", slug: "arches-akvarellblock-300g" },
  { keyword: "winsor", slug: "winsor-newton-professional-akvarellset-12" },
  { keyword: "schmincke", slug: "schmincke-horadam-akvarellset-12" },
];

let files = [];
try {
  files = (await fs.readdir(originalDir, { withFileTypes: true }))
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name);
} catch (error) {
  if (error.code !== "ENOENT") throw error;
  console.warn(`Originalmappen saknas: ${path.relative(projectRoot, originalDir)}`);
}

await fs.mkdir(outputDir, { recursive: true });

for (const product of products) {
  const matches = files.filter((file) => file.toLowerCase().includes(product.keyword));
  if (matches.length === 0) {
    console.warn(`Saknar originalbild för ${product.slug} (filnamn ska innehålla "${product.keyword}").`);
    continue;
  }
  if (matches.length > 1) {
    throw new Error(`Flera originalbilder matchar "${product.keyword}": ${matches.join(", ")}`);
  }

  const input = path.join(originalDir, matches[0]);
  const output = path.join(outputDir, `${product.slug}.webp`);
  const metadata = await sharp(input).rotate().metadata();
  if (!metadata.width || !metadata.height) {
    throw new Error(`Kunde inte läsa bildmåtten för ${matches[0]}`);
  }
  const swapsDimensions = [5, 6, 7, 8].includes(metadata.orientation ?? 1);
  const orientedWidth = swapsDimensions ? metadata.height : metadata.width;
  const orientedHeight = swapsDimensions ? metadata.width : metadata.height;
  if (orientedWidth < 1600 || orientedHeight < 2000) {
    console.warn(
      `Originalet ${matches[0]} är ${orientedWidth}×${orientedHeight}px efter EXIF-rotation; ` +
        `resultatet förstoras inte till 1600×2000px.`,
    );
  }

  await sharp(input)
    .rotate()
    .resize({
      width: 1600,
      height: 2000,
      fit: "cover",
      position: "attention",
      withoutEnlargement: true,
    })
    .webp({ quality: 82 })
    .toFile(output);

  const result = await sharp(output).metadata();
  console.log(
    `${matches[0]} → ${product.slug}.webp (${result.width}×${result.height}px, ` +
      `${(result.size / 1024).toFixed(1)} kB)`,
  );
}
