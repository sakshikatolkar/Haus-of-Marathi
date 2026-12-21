/**
 * Makes the website logo as a sharp vector (SVG), so it stays crisp at any
 * size, on any screen (including 4K).
 *
 *   npm run logo
 *
 * - The lettering (हौस of Marathi) is traced from pictures/Logo.png into
 *   smooth outlines and filled with a glossy maroon: each line is deep maroon
 *   at its top and bottom with a lighter, shiny band through the middle.
 *   हौस and Marathi get exactly the same colouring.
 * - The pearl-and-stone nath keeps its natural colours as a small picture
 *   inside the SVG.
 *
 * potrace is only used here, on this computer, to draw the outlines. It is
 * not part of the website.
 */
import sharp from 'sharp';
import potrace from 'potrace';
import { writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const from = path.join(root, 'pictures/Logo.png');
if (!existsSync(from)) { console.warn('skip: pictures/Logo.png not found'); process.exit(0); }

const UP = 4; // trace at 4x for smooth curves

// 1. Read the artwork, skipping the decorative arch at the top (same as before)
const meta = await sharp(from).metadata();
const top = Math.round(meta.height * 0.3);
const { data, info } = await sharp(from)
  .extract({ left: 0, top, width: meta.width, height: meta.height - top })
  .ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height;

// 2. Find the lettering against the deep red background by how far each
// pixel is from that red. This keeps the thin, darker gold "of" too.
const BG = [60, 5, 4];
const dist = new Float32Array(W * H);
for (let i = 0, j = 0; j < W * H; i += 4, j++) {
  dist[j] = Math.hypot(data[i] - BG[0], data[i + 1] - BG[1], data[i + 2] - BG[2]);
}
const ink = (j) => Math.min(1, Math.max(0, (dist[j] - 55) / 60));

// Rows: the two headline bars (हौस and Marathi) are the widest rows
const rows = new Array(H).fill(0);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (dist[y * W + x] > 90) rows[y]++;
const wide = rows.map((n, y) => [n, y]).filter(([n]) => n > W * 0.3).map(([, y]) => y);
const bar1 = wide[0];
const bar2 = wide.find((y) => y > bar1 + H * 0.2);
const yTop = rows.findIndex((n) => n > 0);
const yBot = H - 1 - [...rows].reverse().findIndex((n) => n > 0);

// The nath hangs from the right end of the हौस headline bar
let barEnd = Math.round(W * 0.5);
const by = bar1 + 3;
while (barEnd < W - 1 && dist[by * W + barEnd + 1] > 90) barEnd++;
const isNath = (x, y) => x > barEnd + 1 && y < bar1 + (bar2 - bar1) * 0.6;

// 3. Split: lettering (to trace) and nath (kept in its real colours)
const letter = new Uint8Array(W * H);
const nath = Buffer.alloc(W * H * 4);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const j = y * W + x, a = ink(j);
  if (!isNath(x, y)) { letter[j] = Math.round(a * 255); continue; }
  if (a <= 0) continue;
  // take the red background back out of soft edge pixels
  const i = j * 4;
  for (let k = 0; k < 3; k++) nath[i + k] = Math.max(0, Math.min(255, Math.round((data[i + k] - (1 - a) * BG[k]) / a)));
  nath[i + 3] = Math.round(a * 255);
}

// 4. Trace the lettering: enlarge, smooth, then cut to a clean shape
const maskBig = await sharp(Buffer.from(letter), { raw: { width: W, height: H, channels: 1 } })
  .resize({ width: W * UP, height: H * UP, kernel: 'lanczos3' })
  .blur(UP * 0.45)
  .threshold(110)
  .negate() // potrace traces dark shapes
  .png()
  .toBuffer();
const pathTag = await new Promise((res, rej) => {
  const p = new potrace.Potrace();
  p.setParameters({ turdSize: 12 * UP * UP, optCurve: true, optTolerance: 0.4, alphaMax: 1, threshold: 128, blackOnWhite: true });
  p.loadImage(maskBig, (err) => (err ? rej(err) : res(p.getPathTag())));
});
// one decimal is plenty at 4x detail, and keeps the file small
const d = pathTag.match(/ d="([^"]+)"/)[1].replace(/\d+\.\d+/g, (n) => String(Math.round(+n * 10) / 10));

// 5. Bounds of the lettering and of the nath
let x0 = W, y0 = H, x1 = 0, y1 = 0;
let nx0 = W, ny0 = H, nx1 = 0, ny1 = 0;
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const j = y * W + x;
  if (letter[j] > 120) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  if (nath[j * 4 + 3] > 60) { nx0 = Math.min(nx0, x); nx1 = Math.max(nx1, x); ny0 = Math.min(ny0, y); ny1 = Math.max(ny1, y); }
}
const pad = 2;
nx0 = Math.max(0, nx0 - pad); ny0 = Math.max(0, ny0 - pad); nx1 = Math.min(W - 1, nx1 + pad); ny1 = Math.min(H - 1, ny1 + pad);
const nw = nx1 - nx0 + 1, nh = ny1 - ny0 + 1;
const nathPng = await sharp(nath, { raw: { width: W, height: H, channels: 4 } })
  .extract({ left: nx0, top: ny0, width: nw, height: nh })
  .resize({ width: nw * 2, kernel: 'lanczos3' })
  .sharpen({ sigma: 1 })
  .webp({ quality: 92, alphaQuality: 100, smartSubsample: true })
  .toBuffer();

const bx0 = Math.min(x0, nx0), by0 = Math.min(y0, ny0), bx1 = Math.max(x1, nx1), by1 = Math.max(y1, ny1);
const bw = bx1 - bx0 + 1, bh = by1 - by0 + 1;

// The two lines: हौस (with its tall marks) and Marathi
const line2Top = Math.round(bar2 - (yBot - bar2) * 0.45);
const lines = [[Math.round(yTop + (bar1 - yTop) * 0.5), line2Top - 8], [line2Top, yBot]];

// Glossy maroon for one line: deep at the edges, lighter and shiny in the middle
const deep = '#4d1029', mid = '#6f1c3f', light = '#97405f', shine = '#c88aa1';
const lineStops = [[0, deep], [0.3, mid], [0.46, light], [0.52, shine], [0.58, light], [0.76, mid], [1, deep]];
const stops = [];
for (const [a, b] of lines) for (const [t, c] of lineStops) stops.push([(a + (b - a) * t) * UP, c]);
const grad = stops.map(([y, c]) => `<stop offset="${(y / (H * UP)).toFixed(4)}" stop-color="${c}"/>`).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${bw} ${bh}" width="${bw}" height="${bh}" role="img" aria-label="Haus of Marathi">
<defs><linearGradient id="hom-gloss" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${H * UP}">${grad}</linearGradient></defs>
<g transform="translate(${-bx0} ${-by0})">
<path transform="scale(${1 / UP})" fill="url(#hom-gloss)" fill-rule="evenodd" d="${d}"/>
<image href="data:image/webp;base64,${nathPng.toString('base64')}" x="${nx0}" y="${ny0}" width="${nw}" height="${nh}"/>
</g>
</svg>
`;

for (const dir of ['public/images/branding']) {
  await mkdir(path.join(root, dir), { recursive: true });
  await writeFile(path.join(root, dir, 'logo-maroon.svg'), svg);
}
console.log(`logo: vector logo-maroon.svg (${bw}x${bh}, ${(svg.length / 1024).toFixed(0)} KB)`);
