// Converts every full-page PNG in public/projects to a much smaller JPG.
// Usage:  node shrink-screenshots.mjs
import sharp from "sharp";
import { readdir, stat } from "node:fs/promises";
import path from "node:path";

const DIR = "public/projects";
const WIDTH = 1440; // the preview modal is never wider than this
const QUALITY = 75; // 70–80 looks the same as the PNG on screen

sharp.cache(false);
const files = (await readdir(DIR)).filter((f) => f.toLowerCase().endsWith(".png"));
if (!files.length) console.log(`No .png files found in ${DIR}`);

for (const file of files) {
  const src = path.join(DIR, file);
  const out = src.replace(/\.png$/i, ".jpg");
  const before = (await stat(src)).size;
  await sharp(src, { limitInputPixels: false })
    .resize({ width: WIDTH, withoutEnlargement: true })
    .flatten({ background: "#ffffff" }) // JPG has no transparency
    .jpeg({ quality: QUALITY, mozjpeg: true, progressive: true })
    .toFile(out);
  const after = (await stat(out)).size;
  const mb = (b) => (b / 1024 / 1024).toFixed(2) + " MB";
  console.log(`${file}  ${mb(before)}  →  ${path.basename(out)}  ${mb(after)}`);
}