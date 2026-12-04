// One-time asset pipeline: node scripts/images.mjs <folder-with-original-images>
// Expects: <scene>.webp + <scene>_d.png (depth), fx/capim.png, fx/galho.png, fx/<sprite>.png, p/*.webp, diploma.webp
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const SRC = process.argv[2];
if (!SRC) { console.error('usage: node scripts/images.mjs <folder>'); process.exit(1); }
const OUT = 'public/img';
for (const d of ['scenes', 'fx', 'p']) fs.mkdirSync(path.join(OUT, d), { recursive: true });

for (const n of ['amanhecer', 'campo', 'atelie', 'entardecer', 'noite']) {
  const src = path.join(SRC, n + '.webp');
  await sharp(src).webp({ quality: 80, effort: 6 }).toFile(`${OUT}/scenes/${n}-1792.webp`);
  await sharp(src).resize(1152).webp({ quality: 78, effort: 6 }).toFile(`${OUT}/scenes/${n}-1152.webp`);
  await sharp(src).resize(768).webp({ quality: 72, effort: 6 }).toFile(`${OUT}/scenes/${n}-768.webp`);
  await sharp(path.join(SRC, n + '_d.png')).resize(640).webp({ quality: 85 }).toFile(`${OUT}/scenes/${n}-d.webp`);
}
const layer = { quality: 86, alphaQuality: 90, effort: 6 };
await sharp(path.join(SRC, 'fx/capim.png')).webp(layer).toFile(`${OUT}/fx/capim.webp`);
await sharp(path.join(SRC, 'fx/capim.png')).resize(1100).webp({ ...layer, quality: 82 }).toFile(`${OUT}/fx/capim-m.webp`);
await sharp(path.join(SRC, 'fx/galho.png')).webp({ ...layer, quality: 84 }).toFile(`${OUT}/fx/galho.webp`);
await sharp(path.join(SRC, 'fx/galho.png')).resize(760).webp({ ...layer, quality: 80 }).toFile(`${OUT}/fx/galho-m.webp`);
for (const f of fs.readdirSync(path.join(SRC, 'fx')).filter(f => /^[pwd]\db?\.png$/.test(f))) {
  await sharp(path.join(SRC, 'fx', f)).webp({ quality: 88, alphaQuality: 92 }).toFile(`${OUT}/fx/${f.replace('.png', '.webp')}`);
}
for (const f of fs.readdirSync(path.join(SRC, 'p'))) fs.copyFileSync(path.join(SRC, 'p', f), `${OUT}/p/${f}`);
await sharp(path.join(SRC, 'diploma.webp')).webp({ quality: 86 }).toFile(`${OUT}/diploma.webp`);
await sharp(path.join(SRC, 'diploma.webp')).resize(120).webp({ quality: 80 }).toFile(`${OUT}/diploma-thumb.webp`);
console.log('images ok');
