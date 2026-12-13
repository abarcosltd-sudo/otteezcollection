/**
 * Static brand copy, plus a mock catalogue derived from lib/seed-data.ts.
 *
 * The copy here (hero, value props, about, FAQs, policies) is editorial
 * content, not data — it has no reason to live in a database.
 *
 * `PRODUCTS` / `ORDERS` / `BLOG_POSTS` are a temporary bridge: they let the
 * UI keep rendering while each page is migrated to lib/repositories/, which
 * reads the real database. They disappear once that migration is finished.
 */

import type { Category, Product } from '@/types/product';
import type { Order } from '@/types/order';
import { SEED_BLOG_POSTS, SEED_CATEGORIES, SEED_PRODUCTS } from '@/lib/seed-data';
import { nairaToKobo } from '@/lib/money';

export const CATEGORIES: Category[] = SEED_CATEGORIES.map((c) => c.name);

const DEFAULT_SEED_STOCK = 12;

/**
 * Builds a full domain Product from a seed record, deriving the fields the
 * database would otherwise compute: kobo prices, the colour x size variant
 * matrix, and the review aggregate.
 */
function toMockProduct(seed: (typeof SEED_PRODUCTS)[number], index: number): Product {
  const reviews = (seed.reviews ?? []).map((r, i) => ({
    id: `${seed.slug}-r${i}`,
    who: r.who,
    rating: r.rating,
    text: r.text,
    photos: r.photos,
    verifiedPurchase: true,
  }));

  const stock = seed.stock ?? DEFAULT_SEED_STOCK;
  const colors = seed.colors.map((c, i) => ({ id: `${seed.slug}-c${i}`, ...c }));
  const sizes = seed.sizes.map((label, i) => ({ id: `${seed.slug}-s${i}`, label }));

  const variants = colors.flatMap((c) =>
    sizes.map((s) => ({
      id: `${seed.slug}-${c.id}-${s.id}`,
      colorId: c.id,
      sizeId: s.id,
      colorName: c.name,
      sizeLabel: s.label,
      stock,
    }))
  );

  const rating = reviews.length
    ? Math.round((reviews.reduce((n, r) => n + r.rating, 0) / reviews.length) * 10) / 10
    : 0;

  return {
    id: `p${index + 1}`,
    slug: seed.slug,
    name: seed.name,
    description: seed.description,
    price: seed.price,
    priceKobo: nairaToKobo(seed.price),
    compareAtPrice: seed.compareAtPrice,
    compareAtPriceKobo: seed.compareAtPrice ? nairaToKobo(seed.compareAtPrice) : undefined,
    category: seed.category,
    categorySlug: seed.category.toLowerCase(),
    tags: seed.tags,
    colors,
    sizes: seed.sizes,
    variants,
    images: [],
    badge: seed.badge ?? null,
    rating,
    reviewCount: reviews.length,
    reviews,
    inStock: variants.some((v) => v.stock > 0),
  };
}

export const PRODUCTS: Product[] = SEED_PRODUCTS.map(toMockProduct);

export const BLOG_POSTS = SEED_BLOG_POSTS;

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

export const RECENT_SEARCHES = ['agbada', 'gold watch', 'totes'];
export const TRENDING_SEARCHES = ['Ankara sets', 'Unisex slides', 'Corporate wear'];

// --- Mock orders (bridge; replaced by the orders repository) ---------------

export const ORDERS: Order[] = [
  {
    id: 'OC-10432',
    status: 'delivered',
    date: 'Jul 10',
    total: 48000,
    lines: [
      { productId: 'p1', name: 'Aso-Oke Wrap Dress', variantLabel: 'M · Terracotta', qty: 1, priceAtPurchase: 48000 },
    ],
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

// --- Query helpers (bridge; replaced by lib/repositories/) -----------------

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
