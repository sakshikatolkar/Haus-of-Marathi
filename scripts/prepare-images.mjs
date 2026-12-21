// Prepares the original photographs in /pictures for the website.
//
// - Straightens photos using their camera orientation data
// - Resizes them to a sensible master size (Astro then makes WebP/AVIF
//   versions at several widths automatically when the site is built)
// - Creates a transparent version of the logo so it sits cleanly on the
//   light pink design
//
// Usage: npm run images
// Colours are never altered: only size, orientation and compression change.

import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const src = path.join(root, 'pictures');
const out = path.join(root, 'src/assets/images');

/** Original file -> where it is used on the site. Add new photos here. */
const photos = [
  ['PAR_4817.JPG', 'boutique/jewellery-wall.jpg'],
  ['PAR_4830.JPG', 'boutique/clothing-racks.jpg'],
  ['PAR_4833.JPG', 'boutique/entrance.jpg'],
  ['PAR_4839.JPG', 'boutique/logo-sign.jpg'],
  ['PAR_4957.JPG', 'boutique/plum-saree-pink-wall.jpg'],
  ['PAR_5046.JPG', 'boutique/lotus-mural.jpg'],
  ['PAR_5055.JPG', 'boutique/red-saree-lotus-mural.jpg'],
  ['PAR_5112.JPG', 'boutique/call-the-boutique.jpg'],
  ['PAR_5166.JPG', 'boutique/welcome-counter.jpg'],
  ['PAR_5172.JPG', 'boutique/styling-session.jpg'],
  ['PAR_5182.JPG', 'boutique/bridal-lehenga.jpg'],
  ['PAR_5188.JPG', 'boutique/jewellery-showing.jpg'],
];

const MASTER_EDGE = 2400;

async function preparePhotos() {
  for (const [file, dest] of photos) {
    const from = path.join(src, file);
    if (!existsSync(from)) {
      console.warn(`skip: ${file} not found`);
      continue;
    }
    const to = path.join(out, dest);
    await mkdir(path.dirname(to), { recursive: true });
    await sharp(from)
      .rotate()
      .resize({ width: MASTER_EDGE, height: MASTER_EDGE, fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 84, mozjpeg: true })
      .toFile(to);
    console.log(`photo: ${file} -> ${dest}`);
  }
}

/**
 * The supplied logo is gold lettering on a deep red textured background.
 * We lift the gold lettering (and the pearl nath) off the background by
 * brightness, keeping the original pixel colours, then trim to the artwork.
 */
async function prepareLogo() {
  const from = path.join(src, 'Logo.png');
  if (!existsSync(from)) return console.warn('skip: Logo.png not found');
  const { data, info } = await sharp(from).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const px = Buffer.from(data);
  const lo = 92; // background (incl. embossed arch) sits below this brightness
  const hi = 150; // lettering sits above this
  for (let i = 0; i < px.length; i += 4) {
    const [r, g, b] = [px[i], px[i + 1], px[i + 2]];
    const lum = 0.3 * r + 0.59 * g + 0.11 * b;
    // Bright, saturated reds/greens (the nath's stones) are kept as well.
    const stone = (r > 150 && g < 90) || (g > 90 && r < 90);
    let a = stone ? 1 : Math.min(1, Math.max(0, (lum - lo) / (hi - lo)));
    px[i + 3] = Math.round(a * 255);
  }
  // Ignore the decorative arch at the top of the artwork: only the lettering
  // area (lower ~70%) becomes the logo.
  const top = Math.round(height * 0.3);
  const cut = await sharp(px, { raw: { width, height, channels: 4 } })
    .extract({ left: 0, top, width, height: height - top })
    .png()
    .toBuffer();
  const trimmed = await sharp(cut).trim({ threshold: 10 }).png().toBuffer();

  await mkdir(path.join(out, 'branding'), { recursive: true });
  await sharp(trimmed).toFile(path.join(out, 'branding/logo-gold.png'));

  // Maroon version for the light pink website: only the gold lettering is
  // recoloured (keeping its light-and-shade); pearls and stones stay natural.
  {
    const { data: d, info: inf } = await sharp(trimmed).raw().toBuffer({ resolveWithObject: true });
    // Dark, glossy maroon: deep at the top and bottom, a lighter satin band
    // through the middle, with a thin bright line like light on silk.
    const dark = [40, 5, 18], light = [138, 44, 78], shine = [196, 112, 142];
    const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
    const H = inf.height, W = inf.width;
    for (let i = 0, j = 0; i < d.length; i += 4, j++) {
      if (!d[i + 3]) continue;
      const [r, g, b] = [d[i], d[i + 1], d[i + 2]];
      const isGold = r > g && g > b && r - b > 55 && !(r > 150 && g < 90);
      if (!isGold) continue;
      const v = Math.floor(j / W) / H; // 0 = top, 1 = bottom
      const t = Math.min(1, Math.max(0, (0.3 * r + 0.59 * g + 0.11 * b - 70) / 170)); // original light and shade
      const band = Math.exp(-(((v - 0.5) / 0.17) ** 2));
      const line = Math.exp(-(((v - 0.47) / 0.035) ** 2));
      let c = mix(dark, light, Math.min(1, Math.max(0, band * 0.9 + (t - 0.5) * 0.25)));
      c = mix(c, shine, line * 0.45);
      d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2];
      d[i + 3] = Math.min(255, Math.round(d[i + 3] * 1.7));
    }
    const maroon = await sharp(d, { raw: { width: inf.width, height: inf.height, channels: 4 } }).png().toBuffer();
    await sharp(maroon).toFile(path.join(out, 'branding/logo-maroon.png'));
    await sharp(maroon).resize({ width: 600 }).png({ compressionLevel: 9 }).toFile(path.join(root, 'public/images/branding/logo-maroon.png'));
  }
  await mkdir(path.join(root, 'public/images/branding'), { recursive: true });
  await sharp(trimmed).resize({ width: 600 }).png({ compressionLevel: 9 }).toFile(path.join(root, 'public/images/branding/logo-gold.png'));
  // Original artwork, used for social sharing previews.
  await sharp(from).resize({ width: 1200 }).jpeg({ quality: 88 }).toFile(path.join(root, 'public/images/branding/logo-original.jpg'));
  console.log('logo: Logo.png -> branding/logo-gold.png');
}

await preparePhotos();
await prepareLogo();
