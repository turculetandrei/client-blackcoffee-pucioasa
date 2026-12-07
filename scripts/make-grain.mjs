// Generates public/grain.png: a 160px tileable grey noise with alpha, used for film grain,
// paper and chalk textures (cheaper to composite than SVG feTurbulence + blend modes).
import sharp from "sharp";

const S = 160;
const buf = Buffer.alloc(S * S * 4);
for (let i = 0; i < S * S; i++) {
  const v = Math.random() < 0.5 ? 0 : 255;
  buf[i * 4] = buf[i * 4 + 1] = buf[i * 4 + 2] = v;
  buf[i * 4 + 3] = Math.floor(Math.random() * 70);
}
await sharp(buf, { raw: { width: S, height: S, channels: 4 } }).png({ compressionLevel: 9 }).toFile("public/grain.png");
console.log("public/grain.png");
