/**
 * Real product photographs, found automatically.
 * They are prepared by `npm run products` into
 * src/assets/images/products/<piece slug>/1.jpg, 2.jpg, ... (1 is the main photo).
 * A piece with no folder there shows its drawing instead.
 */
import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import type { Piece, CardData, CardPhoto } from './catalog';
import { cardData } from './catalog';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/images/products/*/*.jpg', { eager: true });

const bySlug = new Map<string, { n: number; img: ImageMetadata }[]>();
for (const [file, mod] of Object.entries(files)) {
  const m = file.match(/products\/([^/]+)\/(\d+)\.jpg$/);
  if (!m) continue;
  const list = bySlug.get(m[1]) ?? [];
  list.push({ n: Number(m[2]), img: mod.default });
  bySlug.set(m[1], list);
}

/** All photos of a piece, main photo first. */
export const photosOf = (p: Pick<Piece, 'slug'>): ImageMetadata[] =>
  (bySlug.get(p.slug) ?? []).sort((a, b) => a.n - b.n).map((x) => x.img);

/** Alt text for photo number i of a piece. */
export const altOf = (p: Pick<Piece, 'name' | 'photoAlt'>, i: number) =>
  p.photoAlt?.[i] ?? (i === 0 ? p.name : `${p.name}, photo ${i + 1}`);

/** A sharp, light photo for product cards and small previews. */
export async function cardPhoto(p: Piece): Promise<CardPhoto | undefined> {
  const img = photosOf(p)[0];
  if (!img) return undefined;
  const widths = [320, 480, 640, 800, 1080, 1440].filter((w) => w <= img.width);
  const r = await getImage({ src: img, widths, format: 'webp', quality: 86 });
  return { src: r.src, srcSet: r.srcSet.attribute, width: img.width, height: img.height, alt: altOf(p, 0) };
}

/** Card data with the main photo, for interactive lists. */
export const cardsWithPhotos = (list: Piece[]): Promise<CardData[]> =>
  Promise.all(list.map(async (p) => ({ ...cardData(p), photo: await cardPhoto(p) })));
