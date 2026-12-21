/**
 * Categories, occasions and pieces.
 *
 * This is the PROPOSED starting structure — not a confirmation of what the
 * boutique currently stocks. Add, rename, reorder or remove entries freely:
 * pages, menus, filters and the Google sitemap are all built from this data.
 *
 * In Phase 4 this file is replaced by the Supabase database, and the founders
 * manage it from the admin dashboard. The shapes below match that database.
 */

export type Department = 'clothing' | 'jewellery';

export interface Category {
  slug: string;
  name: string;
  department: Department;
  /** Groups categories in menus and filters. */
  group: string;
  /** One friendly line shown on the category page. */
  intro: string;
  /** Optional Marathi word shown as a decorative accent. */
  marathi?: string;
}

export interface Occasion {
  slug: string;
  name: string;
  marathi?: string;
  intro: string;
  /** Soft background tint for this occasion's tile. */
  tint: string;
}

export interface Piece {
  id: string;
  slug: string;
  /** Unique code shown to customers and used in WhatsApp messages. */
  sku: string;
  name: string;
  department: Department;
  category: string;
  occasions: string[];
  colour: string;
  style: 'traditional' | 'contemporary';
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

export const categories: Category[] = [
  // Clothing — Traditional wear
  { slug: 'nauvari-sarees', name: 'Nauvari sarees', department: 'clothing', group: 'Traditional wear', marathi: 'नऊवारी', intro: 'The proud nine-yard drape of Maharashtra, for weddings, festivals and photoshoots.' },
  { slug: 'paithani-sarees', name: 'Paithani sarees', department: 'clothing', group: 'Traditional wear', marathi: 'पैठणी', intro: 'Rich silk with woven gold borders and peacock pallus — a Maharashtrian treasure.' },
  { slug: 'baravaari-sarees', name: 'Baravaari sarees', department: 'clothing', group: 'Traditional wear', intro: 'Graceful twelve-yard sarees for traditional celebrations.' },
  { slug: 'designer-sarees', name: 'Designer sarees', department: 'clothing', group: 'Traditional wear', intro: 'Statement sarees with fine embroidery and modern details.' },
  { slug: 'lehengas', name: 'Lehengas', department: 'clothing', group: 'Traditional wear', intro: 'Flowing lehengas for sangeet, reception and every celebration in between.' },
  { slug: 'bridal-lehengas', name: 'Bridal lehengas', department: 'clothing', group: 'Traditional wear', marathi: 'वधू', intro: 'Heavy, hand-finished lehengas for the most important day.' },
  // Clothing — Ready-to-wear & contemporary
  { slug: 'ready-to-wear-sarees', name: 'Ready-to-wear sarees', department: 'clothing', group: 'Ready-to-wear & modern', intro: 'Pre-draped sarees you can wear in minutes — no draping skills needed.' },
  { slug: 'indo-western', name: 'Indo-western outfits', department: 'clothing', group: 'Ready-to-wear & modern', intro: 'Traditional craft, modern shapes.' },
  { slug: 'festive-wear', name: 'Festive wear', department: 'clothing', group: 'Ready-to-wear & modern', intro: 'Easy, beautiful outfits for festivals and family functions.' },

  // Jewellery — Traditional Maharashtrian
  { slug: 'nath', name: 'Nath', department: 'jewellery', group: 'Traditional Maharashtrian', marathi: 'नथ', intro: 'The classic pearl nose ring that completes a Nauvari look.' },
  { slug: 'thushi', name: 'Thushi', department: 'jewellery', group: 'Traditional Maharashtrian', marathi: 'ठुशी', intro: 'A close-fitting necklace of tiny gold beads.' },
  { slug: 'chinchpeti', name: 'Chinchpeti', department: 'jewellery', group: 'Traditional Maharashtrian', marathi: 'चिंचपेटी', intro: 'A pearl choker with a timeless Maharashtrian pattern.' },
  { slug: 'kolhapuri-saaj', name: 'Kolhapuri saaj', department: 'jewellery', group: 'Traditional Maharashtrian', marathi: 'कोल्हापुरी साज', intro: 'The traditional bridal necklace with its row of charms.' },
  { slug: 'mohan-mala', name: 'Mohan mala', department: 'jewellery', group: 'Traditional Maharashtrian', marathi: 'मोहन माळ', intro: 'Long strands of gold beads with an elegant fall.' },
  { slug: 'tanmani', name: 'Tanmani', department: 'jewellery', group: 'Traditional Maharashtrian', marathi: 'तनमणी', intro: 'Pearl strands with a beautiful pendant.' },
  // Jewellery — Everything else
  { slug: 'bridal-sets', name: 'Bridal jewellery sets', department: 'jewellery', group: 'Sets & statement pieces', intro: 'Complete matching sets for the bride.' },
  { slug: 'necklaces-chokers', name: 'Necklaces & chokers', department: 'jewellery', group: 'Sets & statement pieces', intro: 'From delicate to dramatic.' },
  { slug: 'earrings-jhumkas', name: 'Earrings & jhumkas', department: 'jewellery', group: 'Sets & statement pieces', intro: 'Studs, drops and swinging jhumkas.' },
  { slug: 'bangles-kada', name: 'Bangles & kada', department: 'jewellery', group: 'Sets & statement pieces', intro: 'Stacks of colour and gold for your wrists.' },
  { slug: 'maang-tikka', name: 'Maang tikka', department: 'jewellery', group: 'Sets & statement pieces', intro: 'A finishing touch for the hairline.' },
  { slug: 'hair-accessories', name: 'Hair accessories', department: 'jewellery', group: 'Sets & statement pieces', intro: 'Ambada pins, venis and more.' },
  { slug: 'kamarbandh', name: 'Kamarbandh', department: 'jewellery', group: 'Sets & statement pieces', intro: 'A waist belt that holds the look together.' },
  { slug: 'contemporary-jewellery', name: 'Modern jewellery', department: 'jewellery', group: 'Sets & statement pieces', intro: 'Lighter, modern pieces for parties and receptions.' },
];

export const occasions: Occasion[] = [
  { slug: 'bridal', name: 'Bridal', marathi: 'लग्न', intro: 'Everything for the bride, from the wedding saree to the last bangle.', tint: '#f9e1e7' },
  { slug: 'engagement', name: 'Engagement', marathi: 'साखरपुडा', intro: 'Looks for the day the families come together.', tint: '#fbeae3' },
  { slug: 'haldi', name: 'Haldi', marathi: 'हळद', intro: 'Bright, happy outfits for the haldi ceremony.', tint: '#fbf1dc' },
  { slug: 'mehendi', name: 'Mehendi', marathi: 'मेहंदी', intro: 'Light, pretty pieces for the mehendi afternoon.', tint: '#eef2e1' },
  { slug: 'sangeet', name: 'Sangeet', marathi: 'संगीत', intro: 'Outfits that look beautiful on the dance floor.', tint: '#efe6f4' },
  { slug: 'wedding-guest', name: 'Wedding guest', intro: 'Look your best without outshining the bride.', tint: '#f6e6ee' },
  { slug: 'reception', name: 'Reception', intro: 'Evening glamour for the reception.', tint: '#ece7f3' },
  { slug: 'festivals', name: 'Festivals', marathi: 'सण', intro: 'Gudi Padwa, Ganpati, Diwali and every celebration through the year.', tint: '#fbeedd' },
  { slug: 'photoshoots', name: 'Photoshoots', intro: 'Pre-wedding, maternity and traditional shoots.', tint: '#e9f0ef' },
  { slug: 'special-occasions', name: 'Special occasions', intro: 'Baby showers, anniversaries, college events and more.', tint: '#f7e9ea' },
];

/**
 * SAMPLE PIECES — invented placeholders that show how listings will look.
 * They have no prices or photos on purpose. Replace with real pieces.
 */
export const pieces: Piece[] = [
  {
    id: 'c1', slug: 'sample-pink-paithani-nauvari', sku: 'HOM-C-001', name: 'Pink Paithani Nauvari',
    department: 'clothing', category: 'nauvari-sarees', occasions: ['bridal', 'festivals', 'photoshoots'],
    colour: 'Pink', style: 'traditional', price: null, deposit: null, sizes: ['Free size'],
    description: 'Sample listing. A real Nauvari saree from the boutique will appear here with its own photographs and details.',
    fabric: 'To be added', includes: ['Saree', 'Blouse (sizes to be confirmed)'], stylingTip: 'Pair with a pearl nath and a thushi for a classic Maharashtrian look.',
    goesWith: ['j1', 'j2', 'j3'], isNew: true, featured: true, sample: true,
  },
  {
    id: 'c2', slug: 'sample-peacock-green-paithani', sku: 'HOM-C-002', name: 'Peacock Green Paithani Saree',
    department: 'clothing', category: 'paithani-sarees', occasions: ['festivals', 'engagement', 'wedding-guest'],
    colour: 'Green', style: 'traditional', price: null, deposit: null, sizes: ['Free size'],
    description: 'Sample listing. Real details, photographs and rental price coming soon.',
    goesWith: ['j4', 'j5'], featured: true, sample: true,
  },
  {
    id: 'c3', slug: 'sample-red-bridal-lehenga', sku: 'HOM-C-003', name: 'Red Bridal Lehenga',
    department: 'clothing', category: 'bridal-lehengas', occasions: ['bridal', 'reception'],
    colour: 'Red', style: 'traditional', price: null, deposit: null, sizes: ['S', 'M', 'L'],
    description: 'Sample listing. Real details, photographs and rental price coming soon.',
    includes: ['Lehenga', 'Blouse', 'Dupatta'], goesWith: ['j6', 'j7', 'j5'], isNew: true, featured: true, sample: true,
  },
  {
    id: 'c4', slug: 'sample-plum-ready-to-wear-saree', sku: 'HOM-C-004', name: 'Plum Ready-to-wear Saree',
    department: 'clothing', category: 'ready-to-wear-sarees', occasions: ['sangeet', 'reception', 'wedding-guest'],
    colour: 'Purple', style: 'contemporary', price: null, deposit: null, sizes: ['S', 'M', 'L', 'XL'],
    description: 'Sample listing. Real details, photographs and rental price coming soon.',
    goesWith: ['j8', 'j5'], isNew: true, featured: true, sample: true,
  },
  {
    id: 'c5', slug: 'sample-blush-sangeet-lehenga', sku: 'HOM-C-005', name: 'Blush Pink Lehenga',
    department: 'clothing', category: 'lehengas', occasions: ['sangeet', 'mehendi', 'engagement'],
    colour: 'Pink', style: 'contemporary', price: null, deposit: null, sizes: ['S', 'M', 'L'],
    description: 'Sample listing. Real details, photographs and rental price coming soon.',
    goesWith: ['j8', 'j9'], sample: true,
  },
  {
    id: 'c6', slug: 'sample-yellow-haldi-outfit', sku: 'HOM-C-006', name: 'Yellow Haldi Outfit',
    department: 'clothing', category: 'festive-wear', occasions: ['haldi', 'festivals'],
    colour: 'Yellow', style: 'contemporary', price: null, deposit: null, sizes: ['S', 'M', 'L'],
    description: 'Sample listing. Real details, photographs and rental price coming soon.',
    goesWith: ['j9', 'j4'], sample: true,
  },
  {
    id: 'j1', slug: 'sample-pearl-nath', sku: 'HOM-J-001', name: 'Pearl Nath',
    department: 'jewellery', category: 'nath', occasions: ['bridal', 'festivals', 'photoshoots'],
    colour: 'Pearl', style: 'traditional', price: null, deposit: null, sizes: ['Clip-on'],
    description: 'Sample listing. Real details, photographs and rental price coming soon.',
    goesWith: ['c1', 'j2'], featured: true, sample: true,
  },
  {
    id: 'j2', slug: 'sample-gold-thushi', sku: 'HOM-J-002', name: 'Gold Thushi',
    department: 'jewellery', category: 'thushi', occasions: ['bridal', 'festivals'],
    colour: 'Gold', style: 'traditional', price: null, deposit: null, sizes: ['Adjustable'],
    description: 'Sample listing. Real details, photographs and rental price coming soon.',
    goesWith: ['c1', 'j1'], sample: true,
  },
  {
    id: 'j3', slug: 'sample-green-bangles', sku: 'HOM-J-003', name: 'Green Glass Bangles Set',
    department: 'jewellery', category: 'bangles-kada', occasions: ['bridal', 'festivals', 'haldi'],
    colour: 'Green', style: 'traditional', price: null, deposit: null, sizes: ['2.4', '2.6', '2.8'],
    description: 'Sample listing. Real details, photographs and rental price coming soon.',
    goesWith: ['c1', 'c2'], sample: true,
  },
  {
    id: 'j4', slug: 'sample-temple-jhumkas', sku: 'HOM-J-004', name: 'Temple Jhumkas',
    department: 'jewellery', category: 'earrings-jhumkas', occasions: ['festivals', 'wedding-guest'],
    colour: 'Gold', style: 'traditional', price: null, deposit: null, sizes: ['One size'],
    description: 'Sample listing. Real details, photographs and rental price coming soon.',
    goesWith: ['c2', 'c6'], featured: true, sample: true,
  },
  {
    id: 'j5', slug: 'sample-kolhapuri-saaj', sku: 'HOM-J-005', name: 'Kolhapuri Saaj',
    department: 'jewellery', category: 'kolhapuri-saaj', occasions: ['bridal', 'engagement'],
    colour: 'Gold', style: 'traditional', price: null, deposit: null, sizes: ['One size'],
    description: 'Sample listing. Real details, photographs and rental price coming soon.',
    goesWith: ['c1', 'c3'], sample: true,
  },
  {
    id: 'j6', slug: 'sample-bridal-kundan-set', sku: 'HOM-J-006', name: 'Bridal Kundan Set',
    department: 'jewellery', category: 'bridal-sets', occasions: ['bridal', 'reception'],
    colour: 'Gold', style: 'traditional', price: null, deposit: null, sizes: ['One size'],
    description: 'Sample listing. Real details, photographs and rental price coming soon.',
    includes: ['Necklace', 'Earrings', 'Maang tikka'], goesWith: ['c3'], isNew: true, featured: true, sample: true,
  },
  {
    id: 'j7', slug: 'sample-maang-tikka', sku: 'HOM-J-007', name: 'Pearl Maang Tikka',
    department: 'jewellery', category: 'maang-tikka', occasions: ['bridal', 'sangeet'],
    colour: 'Pearl', style: 'traditional', price: null, deposit: null, sizes: ['One size'],
    description: 'Sample listing. Real details, photographs and rental price coming soon.',
    goesWith: ['c3', 'c5'], sample: true,
  },
  {
    id: 'j8', slug: 'sample-diamond-look-necklace', sku: 'HOM-J-008', name: 'Silver-tone Statement Necklace',
    department: 'jewellery', category: 'contemporary-jewellery', occasions: ['reception', 'sangeet'],
    colour: 'Silver', style: 'contemporary', price: null, deposit: null, sizes: ['One size'],
    description: 'Sample listing. Real details, photographs and rental price coming soon.',
    goesWith: ['c4', 'c5'], isNew: true, sample: true,
  },
  {
    id: 'j9', slug: 'sample-floral-hair-pins', sku: 'HOM-J-009', name: 'Floral Hair Pins',
    department: 'jewellery', category: 'hair-accessories', occasions: ['haldi', 'mehendi'],
    colour: 'Pink', style: 'contemporary', price: null, deposit: null, sizes: ['One size'],
    description: 'Sample listing. Real details, photographs and rental price coming soon.',
    goesWith: ['c5', 'c6'], sample: true,
  },
];

// ---------- helpers (the only place pages read data from) ----------

export const departments: Record<Department, { name: string; path: string; intro: string; marathi: string }> = {
  clothing: { name: 'Clothing', path: '/clothing', marathi: 'वस्त्र', intro: 'Nauvari, Paithani, lehengas and ready-to-wear sarees — chosen with love, ready for your day.' },
  jewellery: { name: 'Jewellery', path: '/jewellery', marathi: 'दागिने', intro: 'Traditional Maharashtrian pieces and statement sets to finish every look.' },
};

export const piecePath = (p: Pick<Piece, 'slug'>) => `/rent/${p.slug}`;
export const categoryPath = (c: Pick<Category, 'slug' | 'department'>) => `/${c.department}/${c.slug}`;
export const occasionPath = (o: Pick<Occasion, 'slug'>) => `/occasions/${o.slug}`;

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getOccasion = (slug: string) => occasions.find((o) => o.slug === slug);
export const getPiece = (id: string) => pieces.find((p) => p.id === id);

export function groupsFor(department: Department) {
  const groups = new Map<string, Category[]>();
  for (const c of categories.filter((c) => c.department === department)) {
    groups.set(c.group, [...(groups.get(c.group) ?? []), c]);
  }
  return [...groups.entries()].map(([name, items]) => ({ name, items }));
}

export function piecesIn(filter: { department?: Department; category?: string; occasion?: string }) {
  return pieces.filter(
    (p) =>
      (!filter.department || p.department === filter.department) &&
      (!filter.category || p.category === filter.category) &&
      (!filter.occasion || p.occasions.includes(filter.occasion)),
  );
}

export const priceLabel = (price: number | null) =>
  price == null ? 'Price on request' : `₹${price.toLocaleString('en-IN')}`;

/** Small, serialisable version of a piece for interactive components. */
export function cardData(p: Piece) {
  const cat = getCategory(p.category);
  return {
    id: p.id, slug: p.slug, sku: p.sku, name: p.name, department: p.department,
    category: p.category, categoryName: cat?.name ?? '', occasions: p.occasions,
    colour: p.colour, style: p.style, price: p.price, isNew: !!p.isNew, sample: p.sample,
    sizes: p.sizes,
  };
}
export type CardData = ReturnType<typeof cardData>;
