// Crops clean single frames out of the Restaurant Guru collages (which carry a
// mascot watermark) into public/photos/*.webp. Demo placeholders only, see ASSETS.md.
// Usage: node scripts/crop-photos.mjs <dir-with-downloaded-jpgs>
import sharp from "sharp";
import path from "node:path";
import fs from "node:fs";

const src = process.argv[2];
if (!src) throw new Error("pass the source directory");
const out = path.resolve("public/photos");
fs.mkdirSync(out, { recursive: true });

// [sourceFilePrefix, outName, left, top, width, height]
const crops = [
  ["c12e", "bar", 0, 60, 430, 390],
  ["cf90", "storefront", 0, 0, 430, 440],
  ["cf90", "caramel-cap", 436, 0, 358, 645],
  ["c157", "terrace", 205, 0, 285, 325],
  ["c157", "interior-wide", 182, 330, 470, 315],
  ["cd4b", "doors", 0, 0, 430, 445],
  ["cd4b", "espresso", 436, 0, 357, 645],
  ["ccf8", "bc-cup-table", 246, 322, 180, 323],
  ["c94a", "doodle-logo", 0, 0, 405, 285],
  ["ca6b", "frappe", 0, 0, 241, 318],
  ["ca6b", "heart-latte", 246, 0, 237, 318],
  ["ca6b", "bc-embossed", 0, 323, 241, 322],
  ["c6fe", "latte-dark", 368, 0, 360, 645],
  ["c6fe", "sunburst-mug", 734, 0, 356, 645],
  ["c39f", "frappes", 210, 40, 275, 600],
  ["c39f", "barista", 490, 0, 424, 645],
  ["cbb2", "takeaway-sunburst", 185, 0, 330, 645],
  ["cbb2", "caramel-flower", 521, 0, 309, 645],
  ["c028", "machine", 0, 0, 435, 445],
  ["ca4b", "terrace-street", 491, 0, 326, 645],
];

const files = fs.readdirSync(src);
for (const [prefix, name, left, top, width, height] of crops) {
  const file = files.find((f) => f.startsWith(prefix));
  if (!file) throw new Error(`missing ${prefix}`);
  await sharp(path.join(src, file))
    .extract({ left, top, width, height })
    .webp({ quality: 82 })
    .toFile(path.join(out, `${name}.webp`));
  console.log(name, `${width}x${height}`);
}
