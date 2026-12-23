/**
 * Prepares product photographs for the website.
 *
 *   npm run products
 *
 * Reads   pictures/products/<clothing|accessories>/<section>/<product>/
 * Writes  src/assets/images/products/<product>/1.jpg, 2.jpg, ...
 *
 * - Photos are used in file-name order, so name them 1, 2, 3 ... (1 is the
 *   main photo). Folders starting with "_" are ignored.
 * - Photos are kept at up to 4K (3840 px on the long side) and never enlarged.
 *   The website then makes smaller copies for phones automatically.
 * - Colours are never changed. Each photo's colour profile is used to convert
 *   it accurately to standard web colour (sRGB).
 * - JPEG, PNG, WebP, TIFF and iPhone HEIC files are accepted.
 */
import sharp from 'sharp';
import { readdir, mkdir, rm, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'pictures/products');
const out = path.join(root, 'src/assets/images/products');
const MAX_EDGE = 3840;
const PHOTO = /\.(jpe?g|png|webp|tiff?|heic|heif)$/i;

/**
 * Small crops for photos that need them, by "<product>/<file name>".
 * Only ever cuts away edges (for example the dots of an Instagram
 * screenshot). Nothing inside the photo is changed.
 */
const trims = {
  'cream-pink-designer-saree/1-cream and pink designer.png': { bottom: 58 },
  'antique-floral-necklace-set/1-PAR_4821.JPG': { left: 1463, right: 1340 },
  'maroon-silk-nauvari/1-Nauvari maroon.png': { bottom: 74 },
  'maroon-silk-nauvari/2-nauvari maroon zoom.png': { bottom: 72 },
};

const dirs = async (p) => (existsSync(p) ? (await readdir(p, { withFileTypes: true })).filter((d) => d.isDirectory() && !d.name.startsWith('_')).map((d) => d.name) : []);
const byName = (a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });

/** iPhone HEIC photos: macOS converts them losslessly to 16-bit PNG first. */
function readable(file) {
  if (!/\.hei[cf]$/i.test(file)) return file;
  const tmp = path.join(tmpdir(), `hom-${path.basename(file)}.png`);
  execFileSync('sips', ['-s', 'format', 'png', file, '--out', tmp], { stdio: 'ignore' });
  return tmp;
}

let count = 0;
const seen = new Set();
for (const dept of ['clothing', 'accessories']) {
  for (const section of await dirs(path.join(src, dept))) {
    for (const product of await dirs(path.join(src, dept, section))) {
      if (seen.has(product)) { console.warn(`! "${product}" is in two section folders. Keep one and use "Also show in" instead.`); continue; }
      seen.add(product);
      const folder = path.join(src, dept, section, product);
      const files = (await readdir(folder)).filter((f) => PHOTO.test(f)).sort(byName);
      if (!files.length) continue;
      const to = path.join(out, product);
      await rm(to, { recursive: true, force: true });
      await mkdir(to, { recursive: true });
      for (const [i, f] of files.entries()) {
        let img = sharp(readable(path.join(folder, f))).rotate();
        const trim = trims[`${product}/${f}`];
        if (trim) {
          const m = await img.metadata();
          const [w, h] = (m.orientation ?? 1) >= 5 ? [m.height, m.width] : [m.width, m.height];
          img = sharp(await img.toBuffer()).extract({ left: trim.left ?? 0, top: trim.top ?? 0, width: w - (trim.left ?? 0) - (trim.right ?? 0), height: h - (trim.top ?? 0) - (trim.bottom ?? 0) });
        }
        const dest = path.join(to, `${i + 1}.jpg`);
        const info = await img
          .resize({ width: MAX_EDGE, height: MAX_EDGE, fit: 'inside', withoutEnlargement: true, kernel: 'lanczos3' })
          .toColourspace('srgb')
          .jpeg({ quality: 93, mozjpeg: true, chromaSubsampling: '4:4:4' })
          .toFile(dest);
        const kb = ((await stat(dest)).size / 1024).toFixed(0);
        const low = Math.max(info.width, info.height) < 2000 ? '  (low resolution: please send the original photo)' : '';
        console.log(`${dept}/${section}/${product}/${f} -> ${product}/${i + 1}.jpg ${info.width}x${info.height} ${kb} KB${low}`);
        count++;
      }
    }
  }
}
// Remove photos of products that are no longer in pictures/products (for example after a rename)
for (const old of await dirs(out)) {
  if (!seen.has(old)) { await rm(path.join(out, old), { recursive: true, force: true }); console.log(`removed old photos: ${old}`); }
}
console.log(`${count} product photos ready.`);
