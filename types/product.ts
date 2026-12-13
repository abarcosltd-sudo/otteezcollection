/**
 * Domain types used by the UI. These are what repositories return — the raw
 * `*Row` shapes in types/database.ts stay behind that boundary.
 */

/**
 * Categories now live in the database, so this is a plain string rather than
 * a closed union. `KNOWN_CATEGORIES` is kept for copy keyed by category name.
 */
export type Category = string;

export const KNOWN_CATEGORIES = ['Women', 'Men', 'Footwear', 'Bags', 'Watches'] as const;

export interface CategorySummary {
  id: string;
  slug: string;
  name: string;
  blurb: string;
  productCount: number;
}

export interface ColorOption {
  id?: string;
  name: string;
  hex: string;
}

export interface SizeOption {
  id?: string;
  label: string;
}

/**
 * The unit actually bought and stocked. The cart holds variant ids, not
 * product ids — a Medium Terracotta is a different line from a Large Ink.
 */
export interface ProductVariant {
  id: string;
  colorId: string | null;
  sizeId: string | null;
  colorName: string | null;
  sizeLabel: string | null;
  stock: number;
}

export interface Review {
  id: string;
  who: string;
  rating: number;
  text: string;
  verifiedPurchase?: boolean;
  photos?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  /** Naira, for display. Authoritative value is `priceKobo`. */
  price: number;
  /** Integer kobo — the figure all arithmetic and payment use. */
  priceKobo: number;
  compareAtPrice?: number;
  compareAtPriceKobo?: number;
  category: Category;
  categorySlug: string;
  tags: string[];
  colors: ColorOption[];
  sizes: string[];
  variants: ProductVariant[];
  /** Storage paths for real photography; empty until images are uploaded. */
  images: { path: string; alt: string }[];
  badge?: 'New' | 'Featured' | null;
  rating: number;
  reviewCount: number;
  reviews: Review[];
  /** False when every variant is out of stock. */
  inStock: boolean;
}
