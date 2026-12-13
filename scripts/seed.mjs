/**
 * Seeds a Supabase project from lib/seed-data.ts.
 *
 *   npm run db:seed
 *
 * Requires NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in
 * .env.local. Uses the service-role key, so it bypasses row-level security —
 * run it against your own project only.
 *
 * Idempotent: every write is an upsert keyed on a natural key (slug / code),
 * so running it twice does not duplicate the catalogue. It does NOT delete
 * rows you have added by hand.
 *
 * Prices in the seed file are naira; they are converted to kobo here, which
 * is the only unit the database stores.
 */
import { createClient } from '@supabase/supabase-js';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

// --- env --------------------------------------------------------------------

async function loadEnvLocal() {
  try {
    const raw = await readFile(path.join(process.cwd(), '.env.local'), 'utf8');
    for (const line of raw.split('\n')) {
      const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (!match) continue;
      const [, key, value] = match;
      if (!process.env[key]) process.env[key] = value.replace(/^["']|["']$/g, '');
    }
  } catch {
    // No .env.local — fall back to the ambient environment.
  }
}

await loadEnvLocal();

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error(
    '\nMissing credentials.\n\n' +
      'Create .env.local from .env.example and set:\n' +
      '  NEXT_PUBLIC_SUPABASE_URL\n' +
      '  SUPABASE_SERVICE_ROLE_KEY\n'
  );
  process.exit(1);
}

const db = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

// --- seed data (read from the TS source via a tiny transform) ---------------

// The seed file is TypeScript; rather than add a build step, strip the type
// annotations we control and evaluate the object literals.
async function loadSeedData() {
  const source = await readFile(path.join(process.cwd(), 'lib', 'seed-data.ts'), 'utf8');

  const grab = (name) => {
    const start = source.indexOf(`export const ${name}`);
    if (start === -1) throw new Error(`${name} not found in lib/seed-data.ts`);
    // Seek past the `=` first: a type annotation like `SeedProduct[] =` has
    // its own brackets, and anchoring on the first `[` would capture those
    // and silently yield an empty array.
    const eq = source.indexOf('=', start);
    if (eq === -1) throw new Error(`${name} has no initialiser`);
    const open = source.indexOf('[', eq);
    let depth = 0;
    for (let i = open; i < source.length; i += 1) {
      if (source[i] === '[') depth += 1;
      else if (source[i] === ']') {
        depth -= 1;
        if (depth === 0) return source.slice(open, i + 1);
      }
    }
    throw new Error(`Could not parse ${name}`);
  };

  const evaluate = (literal) => Function(`"use strict"; return (${literal});`)();

  return {
    categories: evaluate(grab('SEED_CATEGORIES')),
    products: evaluate(grab('SEED_PRODUCTS')),
    posts: evaluate(grab('SEED_BLOG_POSTS')),
  };
}

const { categories, products, posts } = await loadSeedData();

const naira = (n) => Math.round(n * 100);
const DEFAULT_STOCK = 12;

function fail(step, error) {
  console.error(`\n  ${step} failed: ${error.message}\n`);
  process.exit(1);
}

// --- categories -------------------------------------------------------------

console.log('\nSeeding categories…');
const { data: catRows, error: catErr } = await db
  .from('categories')
  .upsert(
    categories.map((c, i) => ({ slug: c.slug, name: c.name, blurb: c.blurb, position: i })),
    { onConflict: 'slug' }
  )
  .select('id, slug, name');

if (catErr) fail('categories', catErr);
const categoryBySlug = new Map(catRows.map((c) => [c.slug, c.id]));
console.log(`  ${catRows.length} categories`);

// --- products ---------------------------------------------------------------

console.log('\nSeeding products…');
let variantTotal = 0;
let reviewTotal = 0;

for (const seed of products) {
  const categoryId = categoryBySlug.get(seed.category.toLowerCase());
  if (!categoryId) fail('products', new Error(`Unknown category "${seed.category}"`));

  const { data: product, error: prodErr } = await db
    .from('products')
    .upsert(
      {
        slug: seed.slug,
        name: seed.name,
        description: seed.description,
        price_kobo: naira(seed.price),
        compare_at_price_kobo: seed.compareAtPrice ? naira(seed.compareAtPrice) : null,
        category_id: categoryId,
        badge: seed.badge ?? null,
        tags: seed.tags ?? [],
        is_active: true,
      },
      { onConflict: 'slug' }
    )
    .select('id')
    .single();

  if (prodErr) fail(`product ${seed.slug}`, prodErr);

  const { data: colors, error: colErr } = await db
    .from('product_colors')
    .upsert(
      seed.colors.map((c, i) => ({
        product_id: product.id,
        name: c.name,
        hex: c.hex,
        position: i,
      })),
      { onConflict: 'product_id,name' }
    )
    .select('id, name');
  if (colErr) fail(`colors ${seed.slug}`, colErr);

  const { data: sizes, error: sizeErr } = await db
    .from('product_sizes')
    .upsert(
      seed.sizes.map((label, i) => ({ product_id: product.id, label, position: i })),
      { onConflict: 'product_id,label' }
    )
    .select('id, label');
  if (sizeErr) fail(`sizes ${seed.slug}`, sizeErr);

  // Full colour x size matrix. Stock is only set on insert, so re-seeding
  // never resets stock levels you have since adjusted.
  const variants = colors.flatMap((c) =>
    sizes.map((s) => ({
      product_id: product.id,
      color_id: c.id,
      size_id: s.id,
      sku: `${seed.slug}-${c.name}-${s.label}`.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      stock: seed.stock ?? DEFAULT_STOCK,
    }))
  );

  const { error: varErr } = await db
    .from('product_variants')
    .upsert(variants, { onConflict: 'product_id,color_id,size_id', ignoreDuplicates: true });
  if (varErr) fail(`variants ${seed.slug}`, varErr);
  variantTotal += variants.length;

  // Reviews have no natural key, so only insert when the product has none.
  const { count } = await db
    .from('reviews')
    .select('id', { count: 'exact', head: true })
    .eq('product_id', product.id);

  if (!count && seed.reviews?.length) {
    const { error: revErr } = await db.from('reviews').insert(
      seed.reviews.map((r) => ({
        product_id: product.id,
        author_name: r.who,
        rating: Math.round(r.rating),
        body: r.text,
        is_published: true,
        verified_purchase: true,
      }))
    );
    if (revErr) fail(`reviews ${seed.slug}`, revErr);
    reviewTotal += seed.reviews.length;
  }

  console.log(`  ${seed.name} — ${variants.length} variants`);
}

console.log(`  ${products.length} products, ${variantTotal} variants, ${reviewTotal} reviews`);

// --- blog -------------------------------------------------------------------

console.log('\nSeeding journal…');
const { error: postErr } = await db.from('blog_posts').upsert(
  posts.map((p) => ({
    slug: p.slug,
    title: p.title,
    tag: p.tag,
    excerpt: p.excerpt,
    body: p.body,
    read_minutes: Number(String(p.meta ?? '').match(/(\d+)\s*min/)?.[1] ?? 3),
    published_at: new Date().toISOString(),
  })),
  { onConflict: 'slug' }
);
if (postErr) fail('blog posts', postErr);
console.log(`  ${posts.length} posts`);

// --- coupon -----------------------------------------------------------------

console.log('\nSeeding coupon…');
const { error: couponErr } = await db
  .from('coupons')
  .upsert({ code: 'OTTEEZ15', percent_off: 15, is_active: true }, { onConflict: 'code' });
if (couponErr) fail('coupon', couponErr);
console.log('  OTTEEZ15 (15% off)');

console.log('\nSeed complete.\n');
console.log('Next: promote yourself to admin after signing up —');
console.log("  update profiles set role = 'admin' where id = '<your-user-id>';\n");
