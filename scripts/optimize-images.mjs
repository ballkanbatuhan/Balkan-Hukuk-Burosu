// public/images altındaki PNG/JPG dosyalarından public/images/opt içine AVIF boyutları üretir.
// Görsel ekledikten veya değiştirdikten sonra `npm run images` çalıştırın ve çıktıyı commit edin.
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import widths from "../src/lib/image-widths.json" with { type: "json" };

const sourceDir = "public/images";
const outputDir = path.join(sourceDir, "opt");
const allWidths = [...widths.imageSizes, ...widths.deviceSizes];

// Karartma katmanı altındaki arka planlar daha çok sıkıştırılabilir; portre ve kapak net kalmalı.
const backgrounds = new Set(["adalet-heykeli", "calisma-ortami", "tas-sutunlar"]);

await rm(outputDir, { recursive: true, force: true });
await mkdir(outputDir, { recursive: true });

const manifest = {};

for (const file of await readdir(sourceDir)) {
  if (!/\.(png|jpe?g)$/i.test(file)) continue;

  const name = path.parse(file).name;
  const input = await readFile(path.join(sourceDir, file));
  const quality = backgrounds.has(name) ? 45 : 65;
  // İçerik özeti dosya adında olduğu için çıktılar tarayıcıda süresiz önbelleklenebilir.
  const id = `${name}.${createHash("sha256").update(input).update(String(quality)).digest("hex").slice(0, 8)}`;
  manifest[name] = id;

  for (const width of allWidths) {
    // Kaynaktan geniş istekler büyütülmez; dosya yine üretilir ki hiçbir srcset adresi boşa düşmesin.
    await sharp(input)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .avif({ quality, effort: 6 })
      .toFile(path.join(outputDir, `${id}-${width}.avif`));
  }

  console.log(`${file} → ${allWidths.length} boyut`);
}

await writeFile("src/lib/image-manifest.json", `${JSON.stringify(manifest, null, 2)}
`);
