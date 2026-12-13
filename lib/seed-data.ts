/**
 * Seed material for the database.
 *
 * This is the original hand-written catalogue, kept as the source for
 * `npm run db:seed`. Prices here are in NAIRA for readability; the seeder
 * converts them to kobo on the way in, which is the only representation the
 * database stores.
 *
 * It is not the live data layer — that is lib/repositories/. Once the
 * database is seeded and every page reads from it, the only consumer of this
 * file is the seed script.
 */

export interface SeedProduct {
  slug: string;
  name: string;
  description: string;
  /** Naira. Converted to kobo by the seeder. */
  price: number;
  compareAtPrice?: number;
  category: string;
  tags: string[];
  colors: { name: string; hex: string }[];
  sizes: string[];
  badge?: 'New' | 'Featured' | null;
  /** Starting stock applied to every colour/size variant. */
  stock?: number;
  reviews?: { who: string; rating: number; text: string; photos?: number }[];
}

export const SEED_CATEGORIES = [
  { slug: 'women', name: 'Women', blurb: 'Occasion wear, sets & tailoring' },
  { slug: 'men', name: 'Men', blurb: 'Kaftans, agbada & corporate' },
  { slug: 'footwear', name: 'Footwear', blurb: 'Sandals, slides & everyday flats' },
  { slug: 'bags', name: 'Bags', blurb: 'Totes, leather & carry' },
  { slug: 'watches', name: 'Watches', blurb: 'Minimal dials & leather straps' },
];

export const SEED_COUPON = {
  code: 'OTTEEZ15',
  percent_off: 15,
  note: 'on all bags this week',
};

export const SEED_PRODUCTS: SeedProduct[] = [
  {
    slug: 'aso-oke-wrap-dress',
    name: 'Aso-Oke Wrap Dress',
    description:
      'A tailored wrap dress woven from handmade Aso-Oke cloth, finished with a self-tie sash. Built for weddings, owambe, and anywhere you want the room to notice.',
    price: 48000,
    compareAtPrice: 56000,
    category: 'Women',
    tags: ['dress', 'occasion', 'aso-oke'],
    colors: [
      { name: 'Terracotta', hex: '#c67139' },
      { name: 'Ink', hex: '#201e1d' },
      { name: 'Sage', hex: '#7a8a5e' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    badge: 'Featured',
    reviews: [
      { who: 'Amaka O.', rating: 5, text: 'Fit perfectly, the weave is even better in person.', photos: 2 },
      { who: 'Funmi A.', rating: 4, text: 'Beautiful dress, runs slightly large — size down.' },
    ],
  },
  {
    slug: 'woven-leather-belt',
    name: 'Woven Leather Belt',
    description: 'Hand-woven full-grain leather belt with a brushed brass buckle. Pairs with agbada or corporate wear alike.',
    price: 19500,
    category: 'Men',
    tags: ['belt', 'leather', 'accessory'],
    colors: [{ name: 'Cognac', hex: '#8a4a25' }, { name: 'Black', hex: '#201e1d' }],
    sizes: ['32', '34', '36', '38', '40'],
    badge: null,
    reviews: [{ who: 'Chidi N.', rating: 4, text: 'Solid buckle, ages nicely.' }],
  },
  {
    slug: 'linen-kaftan',
    name: 'Linen Kaftan',
    description: 'Breathable linen kaftan cut for Lagos heat, with hand-embroidered neckline detail.',
    price: 36000,
    category: 'Men',
    tags: ['kaftan', 'linen', 'new-season'],
    colors: [{ name: 'Sand', hex: '#e8cda6' }, { name: 'Ink', hex: '#201e1d' }],
    sizes: ['M', 'L', 'XL', 'XXL'],
    badge: 'New',
    reviews: [
      { who: 'Tunde B.', rating: 5, text: 'Lightest kaftan I own, wear it every Friday.' },
    ],
  },
  {
    slug: 'gold-trim-sandals',
    name: 'Gold-Trim Sandals',
    description: 'Flat leather sandals finished with a slim gold trim. Comfortable enough for an all-day owambe.',
    price: 27000,
    category: 'Footwear',
    tags: ['sandals', 'gold', 'new-season'],
    colors: [{ name: 'Natural', hex: '#e8cda6' }],
    sizes: ['36', '37', '38', '39', '40', '41'],
    badge: 'New',
    reviews: [{ who: 'Bola S.', rating: 4, text: 'True to size, great for guests standing all day.' }],
  },
  {
    slug: 'ankara-two-piece-set',
    name: 'Ankara Two-Piece Set',
    description: 'A structured Ankara top and wide-leg trouser set, cut from double-sided print.',
    price: 42000,
    category: 'Women',
    tags: ['ankara', 'set', 'corporate'],
    colors: [{ name: 'Indigo Print', hex: '#3f5972' }, { name: 'Terracotta Print', hex: '#c67139' }],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Featured',
    reviews: [{ who: 'Ifeoma K.', rating: 4, text: 'Great for the office, pockets are deep enough for a phone.' }],
  },
  {
    slug: 'agbada-grand-boubou',
    name: 'Agbada Grand Boubou',
    description: 'Three-piece agbada set — flowing outer robe, inner tunic, and matching trouser — hand-embroidered at the collar.',
    price: 89000,
    category: 'Men',
    tags: ['agbada', 'occasion'],
    colors: [{ name: 'Ivory', hex: '#fff8ec' }, { name: 'Ink', hex: '#201e1d' }],
    sizes: ['M', 'L', 'XL', 'XXL'],
    badge: 'Featured',
    reviews: [{ who: 'Emeka U.', rating: 5, text: 'Wore this for my traditional wedding, tailoring was immaculate.' }],
  },
  {
    slug: 'leather-tote-bag',
    name: 'Leather Tote Bag',
    description: 'Structured tote in vegetable-tanned leather with an interior zip pocket. Fits a 14" laptop.',
    price: 54000,
    category: 'Bags',
    tags: ['tote', 'leather', 'work'],
    colors: [{ name: 'Cognac', hex: '#8a4a25' }, { name: 'Black', hex: '#201e1d' }],
    sizes: ['One Size'],
    badge: null,
    reviews: [{ who: 'Zainab M.', rating: 4, text: 'Holds its shape well, great everyday bag.' }],
  },
  {
    slug: 'classic-gold-watch',
    name: 'Classic Gold Watch',
    description: 'Minimal gold-tone watch with a sunburst dial and genuine leather strap.',
    price: 65000,
    compareAtPrice: 72000,
    category: 'Watches',
    tags: ['watch', 'gold', 'accessory'],
    colors: [{ name: 'Gold', hex: '#c67139' }],
    sizes: ['One Size'],
    badge: null,
    reviews: [{ who: 'Debo A.', rating: 5, text: 'Understated, gets compliments every week.' }],
  },
  {
    slug: 'corporate-blazer',
    name: 'Corporate Blazer',
    description: 'Single-breasted blazer with a soft shoulder, tailored for a slim, modern fit.',
    price: 46000,
    category: 'Women',
    tags: ['blazer', 'corporate'],
    colors: [{ name: 'Charcoal', hex: '#201e1d' }, { name: 'Camel', hex: '#8a4a25' }],
    sizes: ['XS', 'S', 'M', 'L'],
    badge: null,
    reviews: [{ who: 'Ngozi P.', rating: 4, text: 'Structured without being stiff.' }],
  },
  {
    slug: 'unisex-slides',
    name: 'Unisex Slides',
    description: 'Molded footbed slides with a woven leather upper — the throw-on shoe for hot afternoons.',
    price: 21000,
    category: 'Footwear',
    tags: ['slides', 'unisex'],
    colors: [{ name: 'Sand', hex: '#e8cda6' }, { name: 'Black', hex: '#201e1d' }],
    sizes: ['38-39', '40-41', '42-43', '44-45'],
    badge: 'New',
    reviews: [{ who: 'Kelechi I.', rating: 4, text: 'Comfortable out of the box, no break-in needed.' }],
  },
];


export const SEED_BLOG_POSTS = [
  {
    slug: 'capsule-corporate-wardrobe',
    tag: 'Styling',
    title: 'Building a Capsule Corporate Wardrobe',
    meta: '6 min read · Jul 12',
    excerpt:
      'Ten pieces that combine into two weeks of outfits — built around the Corporate Blazer and Ankara Two-Piece Set.',
    body: `Start with three neutrals — charcoal, camel, and ivory — and let one accent print carry the rest of the week. A tailored blazer works over an Ankara set for Monday client meetings, then on its own with denim by Friday. Buy one bag that survives every combination before adding a second.`,
  },
  {
    slug: 'otteez-ships-nationwide',
    tag: 'Announcement',
    title: 'Otteez Now Ships Nationwide',
    meta: '3 min read · Jul 04',
    excerpt: 'Lagos orders now arrive in 1–2 days; every other state in 3–5.',
    body: `We've partnered with a nationwide logistics network so orders placed anywhere in Nigeria arrive within 3–5 business days, with Lagos and Abuja seeing next-day delivery on most items. Tracking is available from the moment your order ships.`,
  },
  {
    slug: 'caring-for-leather-in-harmattan',
    tag: 'Guide',
    title: 'Caring for Leather Bags in Harmattan',
    meta: '4 min read · Jun 28',
    excerpt: 'Dry, dusty air is hard on untreated leather — here is the five-minute fix.',
    body: `Harmattan dust settles into leather grain and pulls moisture out of the hide. Wipe bags down weekly with a barely damp cloth, then condition monthly with a leather balm worked in with a soft brush. Store away from direct sun and vents.`,
  },
];
