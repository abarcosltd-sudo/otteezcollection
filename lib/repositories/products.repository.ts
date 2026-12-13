import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/types/database';
import type { CategorySummary, Product, Review } from '@/types/product';
import { koboToNaira } from '@/lib/money';

type Client = SupabaseClient<Database>;

/**
 * Columns needed to render a product card or grid. Reviews are deliberately
 * excluded — pulling them for every card is the N+1 this schema's denormalised
 * `rating` / `review_count` exist to avoid.
 */
const LIST_SELECT = `
  id, slug, name, description, price_kobo, compare_at_price_kobo,
  badge, tags, rating, review_count,
  category:categories!inner ( slug, name ),
  colors:product_colors ( id, name, hex, position ),
  sizes:product_sizes ( id, label, position ),
  variants:product_variants ( id, color_id, size_id, stock ),
  images:product_images ( storage_path, alt, position )
`;

/** Shape returned by the select above, before mapping to the domain type. */
interface ProductQueryRow {
  id: string;
  slug: string;
  name: string;
  description: string;
  price_kobo: number;
  compare_at_price_kobo: number | null;
  badge: 'New' | 'Featured' | null;
  tags: string[] | null;
  rating: number | string;
  review_count: number;
  category: { slug: string; name: string } | { slug: string; name: string }[] | null;
  colors: { id: string; name: string; hex: string; position: number }[] | null;
  sizes: { id: string; label: string; position: number }[] | null;
  variants: { id: string; color_id: string | null; size_id: string | null; stock: number }[] | null;
  images: { storage_path: string; alt: string; position: number }[] | null;
}

const byPosition = <T extends { position: number }>(a: T, b: T) => a.position - b.position;

/** PostgREST returns an embedded to-one relation as an object or a 1-array. */
function one<T>(value: T | T[] | null): T | null {
  if (Array.isArray(value)) return value[0] ?? null;
  return value;
}

export function mapProduct(row: ProductQueryRow, reviews: Review[] = []): Product {
  const colors = (row.colors ?? []).slice().sort(byPosition);
  const sizes = (row.sizes ?? []).slice().sort(byPosition);
  const images = (row.images ?? []).slice().sort(byPosition);
  const variantRows = row.variants ?? [];
  const category = one(row.category);

  const colorName = (id: string | null) => colors.find((c) => c.id === id)?.name ?? null;
  const sizeLabel = (id: string | null) => sizes.find((s) => s.id === id)?.label ?? null;

  const variants = variantRows.map((v) => ({
    id: v.id,
    colorId: v.color_id,
    sizeId: v.size_id,
    colorName: colorName(v.color_id),
    sizeLabel: sizeLabel(v.size_id),
    stock: v.stock,
  }));

  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description,
    priceKobo: row.price_kobo,
    price: koboToNaira(row.price_kobo),
    compareAtPriceKobo: row.compare_at_price_kobo ?? undefined,
    compareAtPrice: row.compare_at_price_kobo
      ? koboToNaira(row.compare_at_price_kobo)
      : undefined,
    category: category?.name ?? 'Uncategorised',
    categorySlug: category?.slug ?? '',
    tags: row.tags ?? [],
    colors: colors.map((c) => ({ id: c.id, name: c.name, hex: c.hex })),
    sizes: sizes.map((s) => s.label),
    variants,
    images: images.map((i) => ({ path: i.storage_path, alt: i.alt })),
    badge: row.badge,
    // Postgres numeric arrives as a string over the wire.
    rating: Number(row.rating),
    reviewCount: row.review_count,
    reviews,
    inStock: variants.some((v) => v.stock > 0),
  };
}

function mapReview(row: {
  id: string;
  author_name: string;
  rating: number;
  body: string;
  verified_purchase: boolean;
}): Review {
  return {
    id: row.id,
    who: row.author_name,
    rating: row.rating,
    text: row.body,
    verifiedPurchase: row.verified_purchase,
  };
}

/** Throws on error so a broken query surfaces instead of silently rendering empty. */
function unwrap<T>(result: { data: T | null; error: { message: string } | null }, context: string): T {
  if (result.error) throw new Error(`${context}: ${result.error.message}`);
  if (result.data === null) throw new Error(`${context}: no data returned`);
  return result.data;
}

// ---------------------------------------------------------------------------
// Categories
// ---------------------------------------------------------------------------

export async function getCategories(db: Client): Promise<CategorySummary[]> {
  const data = unwrap(
    await db
      .from('categories')
      .select('id, slug, name, blurb, position, products(count)')
      .order('position'),
    'getCategories'
  );

  return (data as unknown as (CategorySummary & { blurb: string | null; products: { count: number }[] })[])
    .map((c) => ({
      id: c.id,
      slug: c.slug,
      name: c.name,
      blurb: c.blurb ?? '',
      productCount: c.products?.[0]?.count ?? 0,
    }));
}

// ---------------------------------------------------------------------------
// Product listings
// ---------------------------------------------------------------------------

export type SortMode = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export interface ProductFilters {
  categorySlug?: string;
  /** Inclusive lower / exclusive upper bounds, in kobo. */
  priceBands?: { min: number; max: number | null }[];
  collections?: ('new' | 'featured' | 'sale')[];
  sort?: SortMode;
  limit?: number;
}

export async function listProducts(db: Client, filters: ProductFilters = {}): Promise<Product[]> {
  let query = db.from('products').select(LIST_SELECT).eq('is_active', true);

  if (filters.categorySlug) {
    query = query.eq('categories.slug', filters.categorySlug);
  }

  // `new` and `featured` map to the badge column; `sale` means a struck-out
  // compare-at price exists. Multiple collections are OR-ed.
  if (filters.collections?.length) {
    const clauses: string[] = [];
    if (filters.collections.includes('new')) clauses.push('badge.eq.New');
    if (filters.collections.includes('featured')) clauses.push('badge.eq.Featured');
    if (filters.collections.includes('sale')) clauses.push('compare_at_price_kobo.not.is.null');
    if (clauses.length) query = query.or(clauses.join(','));
  }

  switch (filters.sort) {
    case 'price-asc':
      query = query.order('price_kobo', { ascending: true });
      break;
    case 'price-desc':
      query = query.order('price_kobo', { ascending: false });
      break;
    case 'rating':
      query = query.order('rating', { ascending: false });
      break;
    default:
      // "Featured" puts badged items first, then newest.
      query = query.order('badge', { ascending: true, nullsFirst: false })
                   .order('created_at', { ascending: false });
  }

  if (filters.limit) query = query.limit(filters.limit);

  const rows = unwrap(await query, 'listProducts') as unknown as ProductQueryRow[];
  let products = rows.map((r) => mapProduct(r));

  // Price bands are applied in memory: expressing overlapping OR-ed ranges in
  // PostgREST is unreadable, and the result set is already category-scoped.
  if (filters.priceBands?.length) {
    products = products.filter((p) =>
      filters.priceBands!.some(
        (b) => p.priceKobo >= b.min && (b.max === null || p.priceKobo < b.max)
      )
    );
  }

  return products;
}

export async function getFeaturedProducts(db: Client, limit = 4): Promise<Product[]> {
  const rows = unwrap(
    await db
      .from('products')
      .select(LIST_SELECT)
      .eq('is_active', true)
      .eq('badge', 'Featured')
      .limit(limit),
    'getFeaturedProducts'
  ) as unknown as ProductQueryRow[];
  return rows.map((r) => mapProduct(r));
}

export async function getNewArrivals(db: Client, limit = 4): Promise<Product[]> {
  const rows = unwrap(
    await db
      .from('products')
      .select(LIST_SELECT)
      .eq('is_active', true)
      .eq('badge', 'New')
      .order('created_at', { ascending: false })
      .limit(limit),
    'getNewArrivals'
  ) as unknown as ProductQueryRow[];
  return rows.map((r) => mapProduct(r));
}

export async function getBestSellers(db: Client, limit = 4): Promise<Product[]> {
  const rows = unwrap(
    await db
      .from('products')
      .select(LIST_SELECT)
      .eq('is_active', true)
      .order('rating', { ascending: false })
      .limit(limit),
    'getBestSellers'
  ) as unknown as ProductQueryRow[];
  return rows.map((r) => mapProduct(r));
}

export async function getProductBySlug(db: Client, slug: string): Promise<Product | null> {
  const { data, error } = await db
    .from('products')
    .select(LIST_SELECT)
    .eq('slug', slug)
    .maybeSingle();

  if (error) throw new Error(`getProductBySlug: ${error.message}`);
  if (!data) return null;

  const row = data as unknown as ProductQueryRow;

  const reviews = unwrap(
    await db
      .from('reviews')
      .select('id, author_name, rating, body, verified_purchase')
      .eq('product_id', row.id)
      .eq('is_published', true)
      .order('created_at', { ascending: false }),
    'getProductBySlug.reviews'
  );

  return mapProduct(row, reviews.map(mapReview));
}

export async function getRelatedProducts(
  db: Client,
  product: Product,
  limit = 4
): Promise<Product[]> {
  const rows = unwrap(
    await db
      .from('products')
      .select(LIST_SELECT)
      .eq('is_active', true)
      .eq('categories.slug', product.categorySlug)
      .neq('id', product.id)
      .limit(limit),
    'getRelatedProducts'
  ) as unknown as ProductQueryRow[];
  return rows.map((r) => mapProduct(r));
}

export async function searchProducts(db: Client, term: string): Promise<Product[]> {
  const q = term.trim();
  if (!q) return [];

  // Matches name or any tag. `%` and `,` would otherwise break PostgREST's
  // filter grammar, so they're stripped rather than escaped.
  const safe = q.replace(/[%,()]/g, ' ').trim();
  if (!safe) return [];

  const rows = unwrap(
    await db
      .from('products')
      .select(LIST_SELECT)
      .eq('is_active', true)
      .or(`name.ilike.%${safe}%,description.ilike.%${safe}%`)
      .limit(40),
    'searchProducts'
  ) as unknown as ProductQueryRow[];

  const byTag = unwrap(
    await db
      .from('products')
      .select(LIST_SELECT)
      .eq('is_active', true)
      .contains('tags', [safe.toLowerCase()])
      .limit(40),
    'searchProducts.tags'
  ) as unknown as ProductQueryRow[];

  const merged = new Map<string, ProductQueryRow>();
  for (const r of [...rows, ...byTag]) merged.set(r.id, r);

  return [...merged.values()].map((r) => mapProduct(r));
}

/** Resolves variant ids to products — used to render the cart and wishlist. */
export async function getProductsByIds(db: Client, ids: string[]): Promise<Product[]> {
  if (ids.length === 0) return [];
  const rows = unwrap(
    await db.from('products').select(LIST_SELECT).in('id', ids),
    'getProductsByIds'
  ) as unknown as ProductQueryRow[];
  return rows.map((r) => mapProduct(r));
}
