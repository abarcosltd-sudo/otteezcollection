// This module stands in for the `repositories/*.repository.ts` layer from
// the architecture blueprint. Every function here is written as if it were
// already async and already paginated, so swapping the body for a real
// Firestore query later requires no change to any calling component.

import type { Category, Product } from '@/types/product';
import type { Order } from '@/types/order';

export const CATEGORIES: Category[] = ['Women', 'Men', 'Footwear', 'Bags', 'Watches'];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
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
    rating: 4.8,
    reviewCount: 2,
    reviews: [
      { id: 'r1', who: 'Amaka O.', rating: 5, text: 'Fit perfectly, the weave is even better in person.', photos: 2 },
      { id: 'r2', who: 'Funmi A.', rating: 4.5, text: 'Beautiful dress, runs slightly large — size down.' },
    ],
  },
  {
    id: 'p2',
    slug: 'woven-leather-belt',
    name: 'Woven Leather Belt',
    description: 'Hand-woven full-grain leather belt with a brushed brass buckle. Pairs with agbada or corporate wear alike.',
    price: 19500,
    category: 'Men',
    tags: ['belt', 'leather', 'accessory'],
    colors: [{ name: 'Cognac', hex: '#8a4a25' }, { name: 'Black', hex: '#201e1d' }],
    sizes: ['32', '34', '36', '38', '40'],
    badge: null,
    rating: 4.6,
    reviewCount: 1,
    reviews: [{ id: 'r3', who: 'Chidi N.', rating: 4.5, text: 'Solid buckle, ages nicely.' }],
  },
  {
    id: 'p3',
    slug: 'linen-kaftan',
    name: 'Linen Kaftan',
    description: 'Breathable linen kaftan cut for Lagos heat, with hand-embroidered neckline detail.',
    price: 36000,
    category: 'Men',
    tags: ['kaftan', 'linen', 'new-season'],
    colors: [{ name: 'Sand', hex: '#e8cda6' }, { name: 'Ink', hex: '#201e1d' }],
    sizes: ['M', 'L', 'XL', 'XXL'],
    badge: 'New',
    rating: 4.9,
    reviewCount: 3,
    reviews: [
      { id: 'r4', who: 'Tunde B.', rating: 5, text: 'Lightest kaftan I own, wear it every Friday.' },
    ],
  },
  {
    id: 'p4',
    slug: 'gold-trim-sandals',
    name: 'Gold-Trim Sandals',
    description: 'Flat leather sandals finished with a slim gold trim. Comfortable enough for an all-day owambe.',
    price: 27000,
    category: 'Footwear',
    tags: ['sandals', 'gold', 'new-season'],
    colors: [{ name: 'Natural', hex: '#e8cda6' }],
    sizes: ['36', '37', '38', '39', '40', '41'],
    badge: 'New',
    rating: 4.4,
    reviewCount: 1,
    reviews: [{ id: 'r5', who: 'Bola S.', rating: 4, text: 'True to size, great for guests standing all day.' }],
  },
  {
    id: 'p5',
    slug: 'ankara-two-piece-set',
    name: 'Ankara Two-Piece Set',
    description: 'A structured Ankara top and wide-leg trouser set, cut from double-sided print.',
    price: 42000,
    category: 'Women',
    tags: ['ankara', 'set', 'corporate'],
    colors: [{ name: 'Indigo Print', hex: '#3f5972' }, { name: 'Terracotta Print', hex: '#c67139' }],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Featured',
    rating: 4.7,
    reviewCount: 2,
    reviews: [{ id: 'r6', who: 'Ifeoma K.', rating: 4.5, text: 'Great for the office, pockets are deep enough for a phone.' }],
  },
  {
    id: 'p6',
    slug: 'agbada-grand-boubou',
    name: 'Agbada Grand Boubou',
    description: 'Three-piece agbada set — flowing outer robe, inner tunic, and matching trouser — hand-embroidered at the collar.',
    price: 89000,
    category: 'Men',
    tags: ['agbada', 'occasion'],
    colors: [{ name: 'Ivory', hex: '#fff8ec' }, { name: 'Ink', hex: '#201e1d' }],
    sizes: ['M', 'L', 'XL', 'XXL'],
    badge: 'Featured',
    rating: 5,
    reviewCount: 1,
    reviews: [{ id: 'r7', who: 'Emeka U.', rating: 5, text: 'Wore this for my traditional wedding, tailoring was immaculate.' }],
  },
  {
    id: 'p7',
    slug: 'leather-tote-bag',
    name: 'Leather Tote Bag',
    description: 'Structured tote in vegetable-tanned leather with an interior zip pocket. Fits a 14" laptop.',
    price: 54000,
    category: 'Bags',
    tags: ['tote', 'leather', 'work'],
    colors: [{ name: 'Cognac', hex: '#8a4a25' }, { name: 'Black', hex: '#201e1d' }],
    sizes: ['One Size'],
    badge: null,
    rating: 4.6,
    reviewCount: 2,
    reviews: [{ id: 'r8', who: 'Zainab M.', rating: 4.5, text: 'Holds its shape well, great everyday bag.' }],
  },
  {
    id: 'p8',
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
    rating: 4.8,
    reviewCount: 1,
    reviews: [{ id: 'r9', who: 'Debo A.', rating: 5, text: 'Understated, gets compliments every week.' }],
  },
  {
    id: 'p9',
    slug: 'corporate-blazer',
    name: 'Corporate Blazer',
    description: 'Single-breasted blazer with a soft shoulder, tailored for a slim, modern fit.',
    price: 46000,
    category: 'Women',
    tags: ['blazer', 'corporate'],
    colors: [{ name: 'Charcoal', hex: '#201e1d' }, { name: 'Camel', hex: '#8a4a25' }],
    sizes: ['XS', 'S', 'M', 'L'],
    badge: null,
    rating: 4.5,
    reviewCount: 1,
    reviews: [{ id: 'r10', who: 'Ngozi P.', rating: 4.5, text: 'Structured without being stiff.' }],
  },
  {
    id: 'p10',
    slug: 'unisex-slides',
    name: 'Unisex Slides',
    description: 'Molded footbed slides with a woven leather upper — the throw-on shoe for hot afternoons.',
    price: 21000,
    category: 'Footwear',
    tags: ['slides', 'unisex'],
    colors: [{ name: 'Sand', hex: '#e8cda6' }, { name: 'Black', hex: '#201e1d' }],
    sizes: ['38-39', '40-41', '42-43', '44-45'],
    badge: 'New',
    rating: 4.3,
    reviewCount: 1,
    reviews: [{ id: 'r11', who: 'Kelechi I.', rating: 4, text: 'Comfortable out of the box, no break-in needed.' }],
  },
];

export const HERO = {
  eyebrow: 'New season — Harmattan Edit',
  title: 'Dressed for the\noccasion, built\nfor everyday',
  subtitle:
    'Occasion wear, corporate tailoring, and accessories made in Nigeria — cut for real life, priced to actually wear.',
  cta: 'Shop the collection',
  secondaryCta: 'Read our story',
};

export const HERO_STATS = [
  { value: '10k+', label: 'Orders delivered' },
  { value: '4.8', label: 'Average rating' },
  { value: '36', label: 'States covered' },
];

export const VALUE_PROPS = [
  {
    title: 'Nationwide delivery',
    body: '1–2 days in Lagos and Abuja, 3–5 days everywhere else in Nigeria.',
    icon: 'truck',
  },
  {
    title: '7-day returns',
    body: 'Unworn with tags? Send it back within a week, no questions asked.',
    icon: 'rotate',
  },
  {
    title: 'Pay your way',
    body: 'Card, bank transfer, USSD, or pay on delivery within Lagos.',
    icon: 'wallet',
  },
  {
    title: 'Made to last',
    body: 'Natural fabrics and real leather, checked piece by piece before shipping.',
    icon: 'sparkles',
  },
] as const;

export const CATEGORY_BLURBS: Record<Category, string> = {
  Women: 'Occasion wear, sets & tailoring',
  Men: 'Kaftans, agbada & corporate',
  Footwear: 'Sandals, slides & everyday flats',
  Bags: 'Totes, leather & carry',
  Watches: 'Minimal dials & leather straps',
};

export const COUPON = { code: 'OTTEEZ15', percent: 15, note: 'on all bags this week' };

export const ORDERS: Order[] = [
  {
    id: 'OC-10432',
    status: 'delivered',
    date: 'Jul 10',
    total: 48000,
    lines: [{ productId: 'p1', name: 'Aso-Oke Wrap Dress', variantLabel: 'M · Terracotta', qty: 1, priceAtPurchase: 48000 }],
  },
  {
    id: 'OC-10467',
    status: 'shipped',
    date: 'Jul 20',
    total: 79000,
    lines: [
      { productId: 'p7', name: 'Leather Tote Bag', variantLabel: 'One Size · Cognac', qty: 1, priceAtPurchase: 54000 },
      { productId: 'p2', name: 'Woven Leather Belt', variantLabel: '34 · Cognac', qty: 1, priceAtPurchase: 19500 },
    ],
  },
];

export const BLOG_POSTS = [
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

export const ABOUT = {
  story:
    "A modern Nigerian fashion and lifestyle brand, built around style, comfort, affordability and elegance for everyday life and special occasions.",
  mission: 'Stylish, high-quality, affordable fashion delivered through an exceptional shopping experience.',
  vision:
    "One of Africa's leading online fashion brands — a seamless shopping experience and a community built on confidence and quality.",
  values: ['Quality without compromise', 'Customer-first', 'Integrity', 'Innovation', 'Affordable luxury', 'Reliability'],
};

export const FAQS = [
  {
    q: 'How long does delivery take?',
    a: 'Lagos deliveries typically arrive within 1–2 business days; nationwide orders within 3–5.',
  },
  {
    q: 'What is your return policy?',
    a: 'Unworn items with tags attached can be returned within 7 days of delivery.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'Card and bank transfer, pay on delivery within Lagos, and wallet/USSD payments.',
  },
  {
    q: 'How do I find my size?',
    a: 'Each product page has a size guide with measurements in centimetres — tap "Size guide" next to the size selector.',
  },
];

export const POLICIES = {
  privacy:
    'We collect only the information needed to process orders and improve your shopping experience, and never sell customer data to third parties.',
  terms:
    'By using this site you agree to our terms of sale, pricing accuracy, and acceptable use of the Otteez Collections platform.',
  returns:
    'Items may be returned within 7 days in original condition. Refunds are issued to the original payment method within 5–10 business days.',
};

// --- Query-shaped helpers (mirrors the future repository/query signatures) ---

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.badge === 'Featured').slice(0, 4);
}

export function getNewArrivals(): Product[] {
  return PRODUCTS.filter((p) => p.badge === 'New').slice(0, 4);
}

export function getBestSellers(): Product[] {
  return [...PRODUCTS].sort((a, b) => b.rating - a.rating).slice(0, 4);
}

export function getProductsByCategory(category?: Category | 'All'): Product[] {
  if (!category || category === 'All') return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === category);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product): Product[] {
  return PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 2);
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return PRODUCTS.filter(
    (p) => p.name.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q))
  );
}

export const RECENT_SEARCHES = ['agbada', 'gold watch', 'totes'];
export const TRENDING_SEARCHES = ['Ankara sets', 'Unisex slides', 'Corporate wear'];
