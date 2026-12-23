/**
 * Sections and pieces.
 *
 * Kept deliberately small. A piece can belong to SEVERAL sections, for
 * example a Nauvari saree can be in "Nauvari & Baravaari" and "Bridal".
 * Pages, menus, filters and the Google sitemap are all built from this data,
 * so adding or renaming a section needs no other changes.
 *
 * In Phase 4 this moves to the Supabase database and is managed from the
 * founders' dashboard. The shapes below match that database.
 */
import type { PhotoKey } from './photos';

export type Department = 'clothing' | 'accessories';

export interface Section {
  slug: string;
  name: string;
  department: Department;
  /** One friendly line shown on the section page. */
  intro: string;
  /** Marathi name, shown next to the English one everywhere. */
  marathi: string;
  /** Photo used for this section's tile until real collection photos arrive. */
  photo: PhotoKey;
  focus?: string;
  /** true = pieces here are sold, not rented. */
  forSale?: boolean;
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
  /** Main colour, used for the colour filter (one simple word). */
  colour: string;
  /** The colours in more detail, shown on the piece page. */
  colourNote?: string;
  /** Embroidery, weave or other work, shown on the piece page. */
  work?: string;
  /** Description of each photo for screen readers and Google Images (optional). */
  photoAlt?: string[];
  /** Rental price (or sale price for pieces for sale) in rupees. null = not added yet. */
  price: number | null;
  /** Security deposit (the advance) in rupees. null = not added yet / not applicable. */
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
  /** Position in "Most rented" (1 = most rented). Leave out if not in the list. */
  mostRented?: number;
  /** true = this piece is for sale, not for rent. */
  forSale?: boolean;
  /** true = invented demo listing, to be replaced by a real piece. */
  sample: boolean;
}

/** A product photo prepared for cards (see product-photos.ts). */
export interface CardPhoto { src: string; srcSet: string; width: number; height: number; alt: string }

export const sections: Section[] = [
  // Clothing
  { slug: 'bridal', name: 'Bridal', department: 'clothing', marathi: 'नववधू', photo: 'bridalLehenga', focus: '45% 50%', intro: 'Sarees and lehengas for the bride, for the wedding and every function around it.' },
  { slug: 'nauvari-baravaari', name: 'Nauvari & Baravaari', department: 'clothing', marathi: 'नऊवारी व बारावारी', photo: 'lotusMural', focus: '42% 40%', intro: 'Traditional Maharashtrian drapes, including Paithani, for weddings, festivals and photoshoots.' },
  { slug: 'designer-sarees', name: 'Designer sarees', department: 'clothing', marathi: 'डिझायनर साड्या', photo: 'redSaree', focus: '50% 30%', intro: 'Statement sarees with beautiful embroidery and details.' },
  { slug: 'ready-to-wear', name: 'Ready to wear', department: 'clothing', marathi: 'रेडीमेड साड्या', photo: 'plumSaree', focus: '50% 30%', intro: 'Pre-draped sarees and outfits you can wear in minutes. No draping needed.' },
  { slug: 'lehengas', name: 'Lehengas', department: 'clothing', marathi: 'लेहेंगा', photo: 'stylingSession', focus: '55% 40%', intro: 'Lehengas for the bride, the sangeet, the reception and every celebration in between.' },
  { slug: 'designer-blouses', name: 'Designer blouses', department: 'clothing', marathi: 'डिझायनर ब्लाउज', photo: 'clothingRacks', focus: '62% 45%', intro: 'Embroidered and designer blouses to pair with your own saree or one of ours.' },
  { slug: 'shela', name: 'Shela', department: 'clothing', marathi: 'शेला', photo: 'callBoutique', focus: '50% 35%', intro: 'A shela to wear with a Paithani or Nauvari, for the bride, the groom’s family and festive days.' },
  { slug: 'for-sale', name: 'Sarees for sale', department: 'clothing', marathi: 'विक्रीसाठी साड्या', photo: 'entrance', focus: '50% 55%', forSale: true, intro: 'We are mainly a rental boutique, but a few of our sarees are for sale too. Ask us on WhatsApp to buy one.' },

  // Accessories
  { slug: 'necklace-sets', name: 'Necklace sets', department: 'accessories', marathi: 'हार व नेकलेस', photo: 'jewelleryWall', focus: '82% 45%', intro: 'Bridal sets, chokers and traditional necklaces like thushi and Kolhapuri saaj.' },
  { slug: 'earrings-nath', name: 'Earrings & nath', department: 'accessories', marathi: 'कानातले व नथ', photo: 'jewelleryShowing', focus: '50% 40%', intro: 'Jhumkas, earrings, maang tikka and the classic Maharashtrian nath.' },
  { slug: 'bangles', name: 'Bangles', department: 'accessories', marathi: 'बांगड्या', photo: 'welcomeCounter', focus: '50% 30%', intro: 'Glass bangles, kadas and festive sets to match your outfit.' },
  { slug: 'rings', name: 'Rings', department: 'accessories', marathi: 'अंगठ्या', photo: 'jewelleryWall', focus: '20% 50%', intro: 'Statement rings to finish your look.' },
  { slug: 'hair-accessories', name: 'Hair accessories', department: 'accessories', marathi: 'केसांचे दागिने', photo: 'plumSaree', focus: '50% 15%', intro: 'Hair pins, ambada pins and bun decorations.' },
  { slug: 'kamarbandh', name: 'Waistbands (Kamarbandh)', department: 'accessories', marathi: 'कमरपट्टा', photo: 'redSaree', focus: '50% 60%', intro: 'Ethnic waistbands to wear with a Nauvari, saree or lehenga.' },
];

/** Shown in the request form only ("What's the occasion?"). */
export const requestOccasions = ['Wedding', 'Engagement', 'Haldi / Mehendi', 'Sangeet', 'Reception', 'Festival', 'Photoshoot', 'Other'];

/**
 * SAMPLE PIECES, invented placeholders that show how listings will look.
 * They have no prices or photos on purpose. Replace with real pieces.
 * "mostRented" order is also a placeholder until real rental counts exist.
 */
const sample = 'Sample listing. A real piece from the boutique will appear here with its own photographs and details.';
export const pieces: Piece[] = [
  // ---------- REAL PIECES (photos in src/assets/images/products/<slug>/) ----------
  // Descriptions only say what the photos show. Price, deposit, fabric and
  // what's included are left empty until the founders confirm them.
  {
    id: 'r1', slug: 'red-embroidered-designer-saree', sku: 'HOM-C-101', name: 'Red Embroidered Designer Saree', department: 'clothing',
    sections: ['designer-sarees', 'bridal'], colour: 'Red', colourNote: 'Rani red, with pink, orange, green and sky blue work',
    work: 'Thread embroidery with mirror, stone and bead details',
    price: null, deposit: null, sizes: ['Free size'],
    description: 'A rani red designer saree with small floral motifs across the body. The wide border and pallu are filled with colourful thread embroidery, finished with mirror, stone and bead details. Shown with a matching full-sleeve embroidered blouse.',
    photoAlt: [
      'Full-length view of a woman wearing the red embroidered designer saree with a matching full-sleeve blouse',
      'Close view of the embroidered pallu and blouse of the red designer saree, with mirror and stone work',
      'Side view of the red designer saree blouse with floral embroidery',
      'Full-length front view of the red embroidered designer saree',
      'A smiling woman in the red designer saree, showing the embroidered sleeves and pallu',
    ],
    goesWith: ['r5'], isNew: true, featured: true, sample: false,
  },
  {
    id: 'r2', slug: 'cream-pink-designer-saree', sku: 'HOM-C-102', name: 'Cream & Pink Designer Saree', department: 'clothing',
    sections: ['designer-sarees'], colour: 'Cream', colourNote: 'Cream, with rose pink, ink blue and soft brown embroidery',
    work: 'Embroidered birds and flowers, with a mirror-work blouse',
    price: null, deposit: null, sizes: ['Free size'],
    description: 'A soft cream designer saree embroidered with birds and flowering branches in rose pink, ink blue and soft brown, with an embroidered border. Shown with a mirror-work blouse with a sweetheart neckline and tassels.',
    photoAlt: ['A woman wearing the cream designer saree with ink blue bird embroidery and a mirror-work blouse'],
    goesWith: [], isNew: true, featured: true, sample: false,
  },
  {
    id: 'r3', slug: 'maroon-silk-nauvari', sku: 'HOM-C-103', name: 'Maroon Silk Nauvari', department: 'clothing',
    sections: ['nauvari-baravaari'], colour: 'Maroon', colourNote: 'Deep maroon, with light gold zari',
    work: 'Zari motifs across the body, with a wide zari border and pallu',
    price: null, deposit: null, sizes: ['Free size'],
    description: 'A rich maroon silk Nauvari with small zari motifs across the body and a wide, detailed zari border and pallu. Shown with a matching puff-sleeve blouse, green bangles and a gajra.',
    photoAlt: [
      'A woman wearing the maroon silk Nauvari at sunset, with green bangles and a gajra',
      'Close view of the maroon Nauvari with its zari pallu and puff-sleeve blouse',
    ],
    goesWith: [], isNew: true, featured: true, sample: false,
  },

  {
    id: 'r4', slug: 'black-sequin-net-saree', sku: 'HOM-C-104', name: 'Black Sequin Net Saree', department: 'clothing',
    sections: ['designer-sarees'], colour: 'Black', colourNote: 'Black, with black sequins and beads',
    work: 'Sequin and bead work in floral swirls, with a beaded tassel edge on the pallu',
    price: null, deposit: null, sizes: ['Free size'],
    description: 'A sheer black net saree covered in sequins and beads in a flowing floral pattern. The pallu is finished with a beaded tassel edge. Shown with a sleeveless sequinned blouse with a V neckline.',
    photoAlt: [
      'Full-length view of a woman in the black sequin net saree, holding out the tasselled pallu',
      'A woman in the black sequin net saree, showing the sheer pallu with beaded tassels',
      'Close view of the black sequin net saree and its sequinned blouse',
    ],
    goesWith: [], isNew: true, featured: true, sample: false,
  },
  {
    id: 'r5', slug: 'jewelled-hair-brooch', sku: 'HOM-A-101', name: 'Jewelled Hair Brooch with Pearl Strings', department: 'accessories',
    sections: ['hair-accessories'], colour: 'Gold', colourNote: 'Gold-tone, with a green centre stone, pink stones and pearls',
    work: 'Round jewelled brooch with pearl and green bead strings on both sides and pearl tassels',
    price: null, deposit: null, sizes: ['One size'],
    description: 'A round gold-tone hair brooch with a green centre stone, small pink stones and white stones around the edge. Strings of pearls and green beads drape to both sides, and pearl tassels hang below. Lovely on open curls or a low bun.',
    photoAlt: [
      'Back view of open curls with the jewelled hair brooch and its pearl strings',
      'Side view of the jewelled hair brooch with pearl and green bead strings',
    ],
    goesWith: ['r1'], isNew: true, featured: true, sample: false,
  },
  {
    id: 'r6', slug: 'antique-floral-necklace-set', sku: 'HOM-A-102', name: 'Antique Gold Floral Necklace Set', department: 'accessories',
    sections: ['necklace-sets'], colour: 'Gold', colourNote: 'Antique gold-tone, with pink and mint green stones',
    work: 'Three rows of flowers and stone squares, with a large round pendant',
    price: null, deposit: null, sizes: ['One size'],
    description: 'An antique gold-tone necklace with three rows of little flowers and square pink stones, joined to a large round pendant with a mint green centre. Shown with matching earrings.',
    photoAlt: ['The antique gold floral necklace set with matching earrings, displayed on a black stand'],
    goesWith: [], isNew: true, featured: true, sample: false,
  },
  {
    id: 'r7', slug: 'lakshmi-temple-jewellery-set', sku: 'HOM-A-103', name: 'Lakshmi Temple Jewellery Set', department: 'accessories',
    sections: ['necklace-sets'], colour: 'Gold', colourNote: 'Antique gold-tone, with red and green stones and pearls',
    work: 'Goddess Lakshmi pendants, gold beads and pearls',
    price: null, deposit: null, sizes: ['One size'],
    description: 'Temple-style jewellery in antique gold-tone with Goddess Lakshmi designs. Shown layered: a choker with red beads, a necklace with a Lakshmi pendant, and a long two-row haar of gold beads and pearls with a large Lakshmi pendant, with matching jhumkas.',
    photoAlt: ['The Lakshmi temple jewellery displayed in layers on a black stand, with matching jhumkas'],
    goesWith: [], isNew: true, featured: true, sample: false,
  },

  // ---------- SAMPLE PIECES ----------
  { id: 'c1', slug: 'sample-pink-paithani-nauvari', sku: 'HOM-C-001', name: 'Pink Paithani Nauvari', department: 'clothing', sections: ['nauvari-baravaari', 'bridal'], colour: 'Pink', price: null, deposit: null, sizes: ['Free size'], description: sample, includes: ['Saree', 'Blouse (sizes to be confirmed)'], stylingTip: 'Pair with a pearl nath, a thushi and a kamarbandh for a classic Maharashtrian look.', goesWith: ['j1', 'j2', 'a2', 'c8'], isNew: true, featured: true, mostRented: 1, sample: true },
  { id: 'c2', slug: 'sample-peacock-green-baravaari', sku: 'HOM-C-002', name: 'Peacock Green Baravaari', department: 'clothing', sections: ['nauvari-baravaari'], colour: 'Green', price: null, deposit: null, sizes: ['Free size'], description: sample, goesWith: ['j4', 'j5'], featured: true, mostRented: 4, sample: true },
  { id: 'c3', slug: 'sample-red-bridal-lehenga', sku: 'HOM-C-003', name: 'Red Bridal Lehenga', department: 'clothing', sections: ['lehengas', 'bridal'], colour: 'Red', price: null, deposit: null, sizes: ['S', 'M', 'L'], description: sample, includes: ['Lehenga', 'Blouse', 'Dupatta'], goesWith: ['j6', 'j7', 'j5'], isNew: true, featured: true, mostRented: 2, sample: true },
  { id: 'c4', slug: 'sample-plum-ready-to-wear-saree', sku: 'HOM-C-004', name: 'Plum Sequin Saree', department: 'clothing', sections: ['ready-to-wear', 'designer-sarees'], colour: 'Purple', price: null, deposit: null, sizes: ['S', 'M', 'L', 'XL'], description: sample, goesWith: ['j8', 'j4'], isNew: true, featured: true, mostRented: 3, sample: true },
  { id: 'c5', slug: 'sample-blush-lehenga', sku: 'HOM-C-005', name: 'Blush Pink Lehenga', department: 'clothing', sections: ['lehengas'], colour: 'Pink', price: null, deposit: null, sizes: ['S', 'M', 'L'], description: sample, goesWith: ['j8', 'j9'], mostRented: 7, sample: true },
  { id: 'c6', slug: 'sample-red-embroidered-saree', sku: 'HOM-C-006', name: 'Red Embroidered Saree', department: 'clothing', sections: ['designer-sarees', 'bridal'], colour: 'Red', price: null, deposit: null, sizes: ['Free size'], description: sample, goesWith: ['j6', 'j4', 'c7'], featured: true, mostRented: 5, sample: true },
  { id: 'c7', slug: 'sample-gold-embroidered-blouse', sku: 'HOM-C-007', name: 'Gold Embroidered Blouse', department: 'clothing', sections: ['designer-blouses', 'bridal'], colour: 'Gold', price: null, deposit: null, sizes: ['S', 'M', 'L'], description: sample, goesWith: ['c6', 'j6'], isNew: true, sample: true },
  { id: 'c8', slug: 'sample-paithani-shela', sku: 'HOM-C-008', name: 'Paithani Shela', department: 'clothing', sections: ['shela', 'nauvari-baravaari'], colour: 'Pink', price: null, deposit: null, sizes: ['One size'], description: sample, goesWith: ['c1'], mostRented: 6, sample: true },
  { id: 'c9', slug: 'sample-yellow-silk-saree', sku: 'HOM-S-001', name: 'Yellow Silk Saree', department: 'clothing', sections: ['for-sale'], colour: 'Yellow', price: null, deposit: null, sizes: ['Free size'], description: sample, goesWith: [], forSale: true, sample: true },
  { id: 'c10', slug: 'sample-green-paithani-saree', sku: 'HOM-S-002', name: 'Green Paithani Saree', department: 'clothing', sections: ['for-sale'], colour: 'Green', price: null, deposit: null, sizes: ['Free size'], description: sample, goesWith: [], forSale: true, sample: true },

  { id: 'j1', slug: 'sample-pearl-nath', sku: 'HOM-A-001', name: 'Pearl Nath', department: 'accessories', sections: ['earrings-nath'], colour: 'Pearl', price: null, deposit: null, sizes: ['Clip-on'], description: sample, goesWith: ['c1', 'j2'], featured: true, mostRented: 8, sample: true },
  { id: 'j2', slug: 'sample-gold-thushi', sku: 'HOM-A-002', name: 'Gold Thushi', department: 'accessories', sections: ['necklace-sets'], colour: 'Gold', price: null, deposit: null, sizes: ['Adjustable'], description: sample, goesWith: ['c1', 'j1'], sample: true },
  { id: 'j3', slug: 'sample-green-bangles', sku: 'HOM-A-003', name: 'Green Glass Bangles', department: 'accessories', sections: ['bangles'], colour: 'Green', price: null, deposit: null, sizes: ['2.4', '2.6', '2.8'], description: sample, goesWith: ['c1', 'c2'], sample: true },
  { id: 'j4', slug: 'sample-temple-jhumkas', sku: 'HOM-A-004', name: 'Temple Jhumkas', department: 'accessories', sections: ['earrings-nath'], colour: 'Gold', price: null, deposit: null, sizes: ['One size'], description: sample, goesWith: ['c2', 'c4'], featured: true, sample: true },
  { id: 'j5', slug: 'sample-kolhapuri-saaj', sku: 'HOM-A-005', name: 'Kolhapuri Saaj', department: 'accessories', sections: ['necklace-sets'], colour: 'Gold', price: null, deposit: null, sizes: ['One size'], description: sample, goesWith: ['c1', 'c3'], sample: true },
  { id: 'j6', slug: 'sample-bridal-kundan-set', sku: 'HOM-A-006', name: 'Bridal Kundan Set', department: 'accessories', sections: ['necklace-sets'], colour: 'Gold', price: null, deposit: null, sizes: ['One size'], description: sample, includes: ['Necklace', 'Earrings', 'Maang tikka'], goesWith: ['c3'], isNew: true, featured: true, sample: true },
  { id: 'j7', slug: 'sample-maang-tikka', sku: 'HOM-A-007', name: 'Pearl Maang Tikka', department: 'accessories', sections: ['earrings-nath', 'hair-accessories'], colour: 'Pearl', price: null, deposit: null, sizes: ['One size'], description: sample, goesWith: ['c3', 'c5'], sample: true },
  { id: 'j8', slug: 'sample-statement-necklace', sku: 'HOM-A-008', name: 'Silver-tone Necklace Set', department: 'accessories', sections: ['necklace-sets'], colour: 'Silver', price: null, deposit: null, sizes: ['One size'], description: sample, goesWith: ['c4', 'c5'], isNew: true, sample: true },
  { id: 'j9', slug: 'sample-floral-hair-pins', sku: 'HOM-A-009', name: 'Floral Hair Pins', department: 'accessories', sections: ['hair-accessories'], colour: 'Pink', price: null, deposit: null, sizes: ['One size'], description: sample, goesWith: ['c5'], sample: true },
  { id: 'a1', slug: 'sample-kundan-ring', sku: 'HOM-A-010', name: 'Kundan Cocktail Ring', department: 'accessories', sections: ['rings'], colour: 'Gold', price: null, deposit: null, sizes: ['Adjustable'], description: sample, goesWith: ['c3'], sample: true },
  { id: 'a2', slug: 'sample-gold-kamarbandh', sku: 'HOM-A-011', name: 'Gold Kamarbandh', department: 'accessories', sections: ['kamarbandh'], colour: 'Gold', price: null, deposit: null, sizes: ['Adjustable'], description: sample, goesWith: ['c1', 'c2'], isNew: true, sample: true },
];

// ---------- helpers (the only place pages read data from) ----------

export const departments: Record<Department, { name: string; path: string; intro: string; marathi: string }> = {
  clothing: { name: 'Clothing', path: '/clothing', marathi: 'कपडे', intro: 'Nauvari, designer and ready-to-wear sarees, lehengas, blouses and shela, chosen with love, ready for your day.' },
  accessories: { name: 'Accessories', path: '/accessories', marathi: 'दागिने व ॲक्सेसरीज', intro: 'Necklace sets, nath, bangles, rings, hair accessories and kamarbandh to finish every look.' },
};

export const piecePath = (p: Pick<Piece, 'slug' | 'forSale'>) => `/${p.forSale ? 'buy' : 'rent'}/${p.slug}`;
export const sectionPath = (s: Pick<Section, 'slug' | 'department'>) => `/${s.department}/${s.slug}`;

export const getSection = (slug: string) => sections.find((s) => s.slug === slug);
export const getPiece = (id: string) => pieces.find((p) => p.id === id);
export const sectionsOf = (d: Department) => sections.filter((s) => s.department === d);

export function piecesIn(filter: { department?: Department; section?: string }) {
  return pieces.filter((p) => (!filter.department || p.department === filter.department) && (!filter.section || p.sections.includes(filter.section)));
}

/** Most rented pieces, in order. */
export const mostRented = () => pieces.filter((p) => p.mostRented).sort((a, b) => a.mostRented! - b.mostRented!);

export const priceLabel = (price: number | null) => (price == null ? 'Price on request' : `₹${price.toLocaleString('en-IN')}`);

/** Small, serialisable version of a piece for interactive components. */
export function cardData(p: Piece) {
  return {
    id: p.id, slug: p.slug, sku: p.sku, name: p.name, department: p.department,
    sections: p.sections, sectionName: getSection(p.sections[0])?.name ?? '',
    colour: p.colour, price: p.price, isNew: !!p.isNew, forSale: !!p.forSale, sample: p.sample, sizes: p.sizes, kind: kindOf(p),
    photo: undefined as CardPhoto | undefined,
  };
}
export type CardData = ReturnType<typeof cardData>;

/** What kind of drawing a placeholder should show. */
export function kindOf(p: Pick<Piece, 'sections' | 'name'>): string {
  const n = p.name.toLowerCase();
  if (/nath/.test(n)) return 'nath';
  if (/\bring\b/.test(n)) return 'ring';
  if (/hair/.test(n)) return 'hair';
  if (/kamarbandh|kamarpatta|waist/.test(n)) return 'waistband';
  if (/blouse/.test(n)) return 'blouse';
  if (/shela/.test(n)) return 'shela';
  if (/bangle|kada/.test(n)) return 'bangle';
  if (/jhumka|earring|tikka|\bpins?\b/.test(n)) return 'earring';
  if (/necklace|thushi|saaj|set|mala|chinch/.test(n)) return 'necklace';
  if (/lehenga|outfit/.test(n)) return 'dress';
  return 'saree';
}
