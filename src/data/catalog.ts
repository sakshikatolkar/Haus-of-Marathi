/**
 * Sections and pieces.
 *
 * Kept deliberately small. A piece can belong to SEVERAL sections — for
 * example a Nauvari saree can be in "Nauvari & Baravaari" and "Bridal".
 * Pages, menus, filters and the Google sitemap are all built from this data,
 * so adding or renaming a section needs no other changes.
 *
 * In Phase 4 this moves to the Supabase database and is managed from the
 * founders' dashboard. The shapes below match that database.
 */
import type { PhotoKey } from './photos';

export type Department = 'clothing' | 'jewellery';

export interface Section {
  slug: string;
  name: string;
  department: Department;
  /** One friendly line shown on the section page. */
  intro: string;
  /** Optional Marathi word shown as a small accent. */
  marathi?: string;
  /** Photo used for this section's tile until real collection photos arrive. */
  photo: PhotoKey;
  focus?: string;
}

export interface Piece {
  id: string;
  slug: string;
  /** Unique code shown to customers and used in WhatsApp messages. */
  sku: string;
  name: string;
  department: Department;
  /** Every section this piece appears in. The first is its main section. */
  sections: string[];
  colour: string;
  /** Rental price in rupees for the standard rental period. null = not added yet. */
  price: number | null;
  /** Refundable security deposit in rupees. null = not added yet / not applicable. */
  deposit: number | null;
  sizes: string[];
  description: string;
  fabric?: string;
  includes?: string[];
  stylingTip?: string;
  /** Pieces that go with this one (Complete the Look). */
  goesWith: string[];
  isNew?: boolean;
  featured?: boolean;
  /** true = invented demo listing, to be replaced by a real piece. */
  sample: boolean;
}

export const sections: Section[] = [
  // Clothing
  { slug: 'bridal', name: 'Bridal', department: 'clothing', marathi: 'वधू', photo: 'bridalLehenga', focus: '45% 50%', intro: 'Sarees and lehengas for the bride — for the wedding and every function around it.' },
  { slug: 'nauvari-baravaari', name: 'Nauvari & Baravaari', department: 'clothing', marathi: 'नऊवारी', photo: 'lotusMural', focus: '42% 40%', intro: 'Traditional Maharashtrian drapes, including Paithani, for weddings, festivals and photoshoots.' },
  { slug: 'designer-sarees', name: 'Designer sarees', department: 'clothing', marathi: 'साडी', photo: 'redSaree', focus: '50% 30%', intro: 'Statement sarees with beautiful embroidery and details.' },
  { slug: 'ready-to-wear', name: 'Ready to wear', department: 'clothing', photo: 'plumSaree', focus: '50% 30%', intro: 'Pre-draped sarees and outfits you can wear in minutes — no draping needed.' },
  { slug: 'lehengas', name: 'Lehengas', department: 'clothing', marathi: 'लेहेंगा', photo: 'stylingSession', focus: '55% 40%', intro: 'Lehengas for the bride, the sangeet, the reception and every celebration in between.' },

  // Jewellery
  { slug: 'bridal-jewellery', name: 'Bridal jewellery', department: 'jewellery', marathi: 'दागिने', photo: 'jewelleryShowing', focus: '50% 40%', intro: 'Complete sets and statement pieces for the bride.' },
  { slug: 'traditional', name: 'Traditional Maharashtrian', department: 'jewellery', marathi: 'नथ', photo: 'jewelleryWall', focus: '18% 50%', intro: 'Nath, thushi, Kolhapuri saaj, chinchpeti and more — to complete a Nauvari look.' },
  { slug: 'necklace-sets', name: 'Necklace sets', department: 'jewellery', photo: 'jewelleryWall', focus: '82% 45%', intro: 'Necklaces and chokers with matching earrings.' },
  { slug: 'earrings-bangles', name: 'Earrings, bangles & more', department: 'jewellery', photo: 'welcomeCounter', focus: '50% 30%', intro: 'Jhumkas, bangles, maang tikka and hair accessories to finish your look.' },
];

/** Shown in the request form only ("What's the occasion?"). */
export const requestOccasions = ['Wedding', 'Engagement', 'Haldi / Mehendi', 'Sangeet', 'Reception', 'Festival', 'Photoshoot', 'Other'];

/**
 * SAMPLE PIECES — invented placeholders that show how listings will look.
 * They have no prices or photos on purpose. Replace with real pieces.
 */
const sample = 'Sample listing. A real piece from the boutique will appear here with its own photographs and details.';
export const pieces: Piece[] = [
  { id: 'c1', slug: 'sample-pink-paithani-nauvari', sku: 'HOM-C-001', name: 'Pink Paithani Nauvari', department: 'clothing', sections: ['nauvari-baravaari', 'bridal'], colour: 'Pink', price: null, deposit: null, sizes: ['Free size'], description: sample, includes: ['Saree', 'Blouse (sizes to be confirmed)'], stylingTip: 'Pair with a pearl nath and a thushi for a classic Maharashtrian look.', goesWith: ['j1', 'j2', 'j3'], isNew: true, featured: true, sample: true },
  { id: 'c2', slug: 'sample-peacock-green-baravaari', sku: 'HOM-C-002', name: 'Peacock Green Baravaari', department: 'clothing', sections: ['nauvari-baravaari'], colour: 'Green', price: null, deposit: null, sizes: ['Free size'], description: sample, goesWith: ['j4', 'j5'], featured: true, sample: true },
  { id: 'c3', slug: 'sample-red-bridal-lehenga', sku: 'HOM-C-003', name: 'Red Bridal Lehenga', department: 'clothing', sections: ['lehengas', 'bridal'], colour: 'Red', price: null, deposit: null, sizes: ['S', 'M', 'L'], description: sample, includes: ['Lehenga', 'Blouse', 'Dupatta'], goesWith: ['j6', 'j7', 'j5'], isNew: true, featured: true, sample: true },
  { id: 'c4', slug: 'sample-plum-ready-to-wear-saree', sku: 'HOM-C-004', name: 'Plum Sequin Saree', department: 'clothing', sections: ['ready-to-wear', 'designer-sarees'], colour: 'Purple', price: null, deposit: null, sizes: ['S', 'M', 'L', 'XL'], description: sample, goesWith: ['j8', 'j4'], isNew: true, featured: true, sample: true },
  { id: 'c5', slug: 'sample-blush-lehenga', sku: 'HOM-C-005', name: 'Blush Pink Lehenga', department: 'clothing', sections: ['lehengas'], colour: 'Pink', price: null, deposit: null, sizes: ['S', 'M', 'L'], description: sample, goesWith: ['j8', 'j9'], sample: true },
  { id: 'c6', slug: 'sample-red-embroidered-saree', sku: 'HOM-C-006', name: 'Red Embroidered Saree', department: 'clothing', sections: ['designer-sarees', 'bridal'], colour: 'Red', price: null, deposit: null, sizes: ['Free size'], description: sample, goesWith: ['j6', 'j4'], featured: true, sample: true },
  { id: 'j1', slug: 'sample-pearl-nath', sku: 'HOM-J-001', name: 'Pearl Nath', department: 'jewellery', sections: ['traditional', 'bridal-jewellery'], colour: 'Pearl', price: null, deposit: null, sizes: ['Clip-on'], description: sample, goesWith: ['c1', 'j2'], featured: true, sample: true },
  { id: 'j2', slug: 'sample-gold-thushi', sku: 'HOM-J-002', name: 'Gold Thushi', department: 'jewellery', sections: ['traditional'], colour: 'Gold', price: null, deposit: null, sizes: ['Adjustable'], description: sample, goesWith: ['c1', 'j1'], sample: true },
  { id: 'j3', slug: 'sample-green-bangles', sku: 'HOM-J-003', name: 'Green Glass Bangles', department: 'jewellery', sections: ['earrings-bangles', 'traditional'], colour: 'Green', price: null, deposit: null, sizes: ['2.4', '2.6', '2.8'], description: sample, goesWith: ['c1', 'c2'], sample: true },
  { id: 'j4', slug: 'sample-temple-jhumkas', sku: 'HOM-J-004', name: 'Temple Jhumkas', department: 'jewellery', sections: ['earrings-bangles'], colour: 'Gold', price: null, deposit: null, sizes: ['One size'], description: sample, goesWith: ['c2', 'c4'], featured: true, sample: true },
  { id: 'j5', slug: 'sample-kolhapuri-saaj', sku: 'HOM-J-005', name: 'Kolhapuri Saaj', department: 'jewellery', sections: ['traditional', 'bridal-jewellery'], colour: 'Gold', price: null, deposit: null, sizes: ['One size'], description: sample, goesWith: ['c1', 'c3'], sample: true },
  { id: 'j6', slug: 'sample-bridal-kundan-set', sku: 'HOM-J-006', name: 'Bridal Kundan Set', department: 'jewellery', sections: ['bridal-jewellery', 'necklace-sets'], colour: 'Gold', price: null, deposit: null, sizes: ['One size'], description: sample, includes: ['Necklace', 'Earrings', 'Maang tikka'], goesWith: ['c3'], isNew: true, featured: true, sample: true },
  { id: 'j7', slug: 'sample-maang-tikka', sku: 'HOM-J-007', name: 'Pearl Maang Tikka', department: 'jewellery', sections: ['earrings-bangles', 'bridal-jewellery'], colour: 'Pearl', price: null, deposit: null, sizes: ['One size'], description: sample, goesWith: ['c3', 'c5'], sample: true },
  { id: 'j8', slug: 'sample-statement-necklace', sku: 'HOM-J-008', name: 'Silver-tone Necklace Set', department: 'jewellery', sections: ['necklace-sets'], colour: 'Silver', price: null, deposit: null, sizes: ['One size'], description: sample, goesWith: ['c4', 'c5'], isNew: true, sample: true },
  { id: 'j9', slug: 'sample-floral-hair-pins', sku: 'HOM-J-009', name: 'Floral Hair Pins', department: 'jewellery', sections: ['earrings-bangles'], colour: 'Pink', price: null, deposit: null, sizes: ['One size'], description: sample, goesWith: ['c5'], sample: true },
];

// ---------- helpers (the only place pages read data from) ----------

export const departments: Record<Department, { name: string; path: string; intro: string; marathi: string }> = {
  clothing: { name: 'Clothing', path: '/clothing', marathi: 'वस्त्र', intro: 'Nauvari, designer and ready-to-wear sarees and lehengas — chosen with love, ready for your day.' },
  jewellery: { name: 'Jewellery', path: '/jewellery', marathi: 'दागिने', intro: 'Traditional Maharashtrian pieces and bridal sets to finish every look.' },
};

export const piecePath = (p: Pick<Piece, 'slug'>) => `/rent/${p.slug}`;
export const sectionPath = (s: Pick<Section, 'slug' | 'department'>) => `/${s.department}/${s.slug}`;

export const getSection = (slug: string) => sections.find((s) => s.slug === slug);
export const getPiece = (id: string) => pieces.find((p) => p.id === id);
export const sectionsOf = (d: Department) => sections.filter((s) => s.department === d);

export function piecesIn(filter: { department?: Department; section?: string }) {
  return pieces.filter((p) => (!filter.department || p.department === filter.department) && (!filter.section || p.sections.includes(filter.section)));
}

export const priceLabel = (price: number | null) => (price == null ? 'Price on request' : `₹${price.toLocaleString('en-IN')}`);

/** Small, serialisable version of a piece for interactive components. */
export function cardData(p: Piece) {
  return {
    id: p.id, slug: p.slug, sku: p.sku, name: p.name, department: p.department,
    sections: p.sections, sectionName: getSection(p.sections[0])?.name ?? '',
    colour: p.colour, price: p.price, isNew: !!p.isNew, sample: p.sample, sizes: p.sizes, kind: kindOf(p),
  };
}
export type CardData = ReturnType<typeof cardData>;

/** What kind of drawing a placeholder should show. */
export function kindOf(p: Pick<Piece, 'sections' | 'name'>): string {
  const n = p.name.toLowerCase();
  if (/nath/.test(n)) return 'nath';
  if (/bangle|kada/.test(n)) return 'bangle';
  if (/jhumka|earring|tikka|pin/.test(n)) return 'earring';
  if (/necklace|thushi|saaj|set|mala|chinch/.test(n)) return 'necklace';
  if (/lehenga|outfit/.test(n)) return 'dress';
  return 'saree';
}
