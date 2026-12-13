/**
 * Behavioural tests for the money-critical database functions, run against
 * an in-process Postgres (PGlite).
 *
 * These cover the paths where an e-commerce bug costs real money: pricing,
 * overselling, double-charging, coupon abuse and payment amount mismatches.
 *
 *   node scripts/test-order-flow.mjs
 */
import { PGlite } from '@electric-sql/pglite';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const db = new PGlite();
let passed = 0;
let failed = 0;

function check(label, condition, detail = '') {
  if (condition) {
    passed += 1;
    console.log(`  pass  ${label}`);
  } else {
    failed += 1;
    console.log(`  FAIL  ${label}${detail ? `\n        ${detail}` : ''}`);
  }
}

async function expectError(label, fn, matcher) {
  try {
    await fn();
    failed += 1;
    console.log(`  FAIL  ${label}\n        expected an error, none thrown`);
  } catch (error) {
    const ok = matcher ? matcher.test(error.message) : true;
    if (ok) {
      passed += 1;
      console.log(`  pass  ${label}`);
    } else {
      failed += 1;
      console.log(`  FAIL  ${label}\n        unexpected error: ${error.message}`);
    }
  }
}

const one = async (sql, params) => (await db.query(sql, params)).rows[0];
const all = async (sql, params) => (await db.query(sql, params)).rows;

// --- setup ------------------------------------------------------------------

await db.exec(`
  create schema if not exists auth;
  create table auth.users (
    id uuid primary key default gen_random_uuid(),
    email text unique,
    raw_user_meta_data jsonb default '{}'::jsonb
  );
  create or replace function auth.uid() returns uuid
    language sql stable as $s$ select nullif(current_setting('app.uid', true), '')::uuid $s$;
  do $s$ begin
    create role authenticated; create role anon; create role service_role;
  exception when duplicate_object then null; end $s$;
`);

const dir = path.join(process.cwd(), 'supabase', 'migrations');
for (const f of (await readdir(dir)).filter((f) => f.endsWith('.sql')).sort()) {
  await db.exec(await readFile(path.join(dir, f), 'utf8'));
}

// Seed: one customer, one category, one product at ₦48,000 with 3 in stock.
const user = await one(
  `insert into auth.users (email) values ('amaka@example.com') returning id`
);
await db.query(`select set_config('app.uid', $1, false)`, [user.id]);

const cat = await one(
  `insert into categories (slug, name) values ('women','Women') returning id`
);
const product = await one(
  `insert into products (slug, name, price_kobo, category_id)
   values ('wrap-dress','Aso-Oke Wrap Dress', 4800000, $1) returning id`,
  [cat.id]
);
const colour = await one(
  `insert into product_colors (product_id, name, hex) values ($1,'Terracotta','#c67139') returning id`,
  [product.id]
);
const size = await one(
  `insert into product_sizes (product_id, label) values ($1,'M') returning id`,
  [product.id]
);
const variant = await one(
  `insert into product_variants (product_id, color_id, size_id, stock)
   values ($1,$2,$3,3) returning id`,
  [product.id, colour.id, size.id]
);

const ADDRESS = JSON.stringify({
  full_name: 'Amaka Obi',
  line1: '12 Admiralty Way',
  city: 'Lagos',
  state: 'Lagos',
  phone: '+234800',
});

const placeOrder = (items, key, coupon = null, method = 'paystack') =>
  one(`select * from place_order($1::jsonb, $2::jsonb, $3::payment_method, $4, $5)`, [
    JSON.stringify(items),
    ADDRESS,
    method,
    key,
    coupon,
  ]);

// --- pricing ----------------------------------------------------------------

console.log('\nPricing and totals');

const order1 = await placeOrder([{ variant_id: variant.id, qty: 1 }], 'key-1');
check(
  'subtotal comes from the products table',
  order1.subtotal_kobo === 4800000,
  `got ${order1.subtotal_kobo}`
);
check(
  'under ₦50,000 is charged ₦2,500 shipping',
  order1.shipping_kobo === 250000,
  `got ${order1.shipping_kobo}`
);
check(
  'total = subtotal - discount + shipping',
  order1.total_kobo === 4800000 - 0 + 250000,
  `got ${order1.total_kobo}`
);
check('order number was generated', /^OC-\d+$/.test(order1.order_number), order1.order_number);
check(
  'paystack orders start pending_payment',
  order1.status === 'pending_payment' && order1.payment_status === 'pending',
  `${order1.status}/${order1.payment_status}`
);

const items1 = await all(`select * from order_items where order_id = $1`, [order1.id]);
check('line item snapshots the price', items1[0]?.unit_price_kobo === 4800000);
check('line item snapshots the variant label', items1[0]?.variant_label === 'M · Terracotta',
  items1[0]?.variant_label);

let stock = await one(`select stock from product_variants where id = $1`, [variant.id]);
check('stock was decremented on placement', stock.stock === 2, `got ${stock.stock}`);

// A client cannot influence price: place_order accepts no price field at all.
const tampered = await placeOrder(
  [{ variant_id: variant.id, qty: 1, price_kobo: 1, unit_price_kobo: 1 }],
  'key-tamper'
);
check(
  'injected price fields in the payload are ignored',
  tampered.subtotal_kobo === 4800000,
  `got ${tampered.subtotal_kobo}`
);

// --- idempotency ------------------------------------------------------------

console.log('\nIdempotency');

const replay = await placeOrder([{ variant_id: variant.id, qty: 1 }], 'key-1');
check('replaying an idempotency key returns the original order', replay.id === order1.id);

stock = await one(`select stock from product_variants where id = $1`, [variant.id]);
check('a replay does not decrement stock again', stock.stock === 1, `got ${stock.stock}`);

const orderCount = await one(`select count(*)::int as n from orders`);
check('a replay creates no second order', orderCount.n === 2, `got ${orderCount.n}`);

// --- overselling ------------------------------------------------------------

console.log('\nStock protection');

await expectError(
  'cannot buy more than remaining stock',
  () => placeOrder([{ variant_id: variant.id, qty: 99 }], 'key-oversell'),
  /left of one of your items/i
);

stock = await one(`select stock from product_variants where id = $1`, [variant.id]);
check('a rejected order leaves stock untouched', stock.stock === 1, `got ${stock.stock}`);

await expectError(
  'rejects a zero quantity',
  () => placeOrder([{ variant_id: variant.id, qty: 0 }], 'key-zero'),
  /invalid quantity/i
);

await expectError(
  'rejects an empty cart',
  () => placeOrder([], 'key-empty'),
  /cart is empty/i
);

// --- coupons ----------------------------------------------------------------

console.log('\nCoupons');

await db.exec(`
  insert into coupons (code, percent_off, max_uses) values ('OTTEEZ15', 15, 1);
  insert into coupons (code, percent_off, is_active) values ('DEAD', 50, false);
  insert into coupons (code, percent_off, min_subtotal_kobo) values ('BIG', 20, 10000000);
`);

const v1 = await one(`select * from validate_coupon('OTTEEZ15', 4800000)`);
check('valid coupon computes the discount', v1.valid === true && v1.discount_kobo === 720000,
  `${v1.valid}/${v1.discount_kobo}`);

const v2 = await one(`select * from validate_coupon('otteez15', 4800000)`);
check('coupon matching is case-insensitive', v2.valid === true);

const v3 = await one(`select * from validate_coupon('DEAD', 4800000)`);
check('inactive coupon is rejected', v3.valid === false, v3.reason);

const v4 = await one(`select * from validate_coupon('BIG', 4800000)`);
check('coupon below minimum spend is rejected', v4.valid === false, v4.reason);

const v5 = await one(`select * from validate_coupon('NOPE', 4800000)`);
check('unknown coupon is rejected', v5.valid === false, v5.reason);

// Restock so the coupon orders can proceed.
await db.query(`update product_variants set stock = 50 where id = $1`, [variant.id]);

const couponOrder = await placeOrder(
  [{ variant_id: variant.id, qty: 1 }],
  'key-coupon',
  'OTTEEZ15'
);
check('discount is applied to the order', couponOrder.discount_kobo === 720000,
  `got ${couponOrder.discount_kobo}`);
check('discounted total is correct',
  couponOrder.total_kobo === 4800000 - 720000 + 250000,
  `got ${couponOrder.total_kobo}`);

// max_uses was 1 and is now consumed.
const exhausted = await one(`select * from validate_coupon('OTTEEZ15', 4800000)`);
check('coupon is exhausted after max_uses', exhausted.valid === false, exhausted.reason);

const badCodeOrder = await placeOrder(
  [{ variant_id: variant.id, qty: 1 }],
  'key-badcode',
  'TOTALLY-FAKE'
);
check('an invalid code does not block the order, just gives no discount',
  badCodeOrder.discount_kobo === 0);

// --- free shipping threshold ------------------------------------------------

console.log('\nShipping threshold');

const bigOrder = await placeOrder([{ variant_id: variant.id, qty: 2 }], 'key-big');
check('₦96,000 order ships free', bigOrder.shipping_kobo === 0, `got ${bigOrder.shipping_kobo}`);
check('free-shipping total excludes a fee',
  bigOrder.total_kobo === 9600000, `got ${bigOrder.total_kobo}`);

// --- payment outcomes -------------------------------------------------------

console.log('\nPayment handling');

await db.query(`update orders set payment_reference = 'ref_ok' where id = $1`, [order1.id]);

await expectError(
  'rejects a webhook whose amount does not match the order',
  () => one(`select * from mark_order_paid('ref_ok', $1)`, [order1.total_kobo - 100000]),
  /amount mismatch/i
);

const paid = await one(`select * from mark_order_paid('ref_ok', $1)`, [order1.total_kobo]);
check('correct amount marks the order paid',
  paid.payment_status === 'paid' && paid.status === 'placed',
  `${paid.payment_status}/${paid.status}`);

const paidTwice = await one(`select * from mark_order_paid('ref_ok', $1)`, [order1.total_kobo]);
check('a duplicate webhook is a no-op', paidTwice.payment_status === 'paid');

await expectError(
  'unknown payment reference is rejected',
  () => one(`select * from mark_order_paid('ref_missing', 1000)`),
  /no order for reference/i
);

await expectError(
  'a paid order cannot be silently cancelled',
  () => one(`select * from cancel_order($1)`, [order1.id]),
  /refund a paid order/i
);

// --- cancellation restores stock -------------------------------------------

console.log('\nCancellation');

const before = await one(`select stock from product_variants where id = $1`, [variant.id]);
const toCancel = await placeOrder([{ variant_id: variant.id, qty: 2 }], 'key-cancel');
const during = await one(`select stock from product_variants where id = $1`, [variant.id]);
check('placing reserves stock', during.stock === before.stock - 2);

await one(`select * from cancel_order($1)`, [toCancel.id]);
const after = await one(`select stock from product_variants where id = $1`, [variant.id]);
check('cancelling returns the reserved stock', after.stock === before.stock,
  `${before.stock} -> ${during.stock} -> ${after.stock}`);

// --- review aggregates ------------------------------------------------------

console.log('\nReview aggregates');

await db.query(
  `insert into reviews (product_id, user_id, author_name, rating, body)
   values ($1, $2, 'Amaka O.', 5, 'Lovely')`,
  [product.id, user.id]
);
let p = await one(`select rating, review_count from products where id = $1`, [product.id]);
check('rating updates on new review', Number(p.rating) === 5 && p.review_count === 1,
  `${p.rating}/${p.review_count}`);

await db.query(`update reviews set is_published = false where product_id = $1`, [product.id]);
p = await one(`select rating, review_count from products where id = $1`, [product.id]);
check('unpublishing a review removes it from the aggregate', p.review_count === 0,
  `${p.rating}/${p.review_count}`);

// --- auth requirement -------------------------------------------------------

console.log('\nAuthentication');

await db.query(`select set_config('app.uid', '', false)`);
await expectError(
  'an anonymous caller cannot place an order',
  () => placeOrder([{ variant_id: variant.id, qty: 1 }], 'key-anon'),
  /signed in/i
);

// --- result -----------------------------------------------------------------

await db.close();
console.log(`\n${passed} passed, ${failed} failed\n`);
process.exit(failed === 0 ? 0 : 1);
