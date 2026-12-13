-- Otteez Collections — core schema
--
-- Money: every monetary column is an INTEGER count of kobo (1 naira = 100
-- kobo) and carries a `_kobo` suffix so the unit is never ambiguous at a call
-- site. Nothing monetary is ever a float, and Paystack is charged the kobo
-- value straight from the row — never a figure recomputed from a display
-- string.

-- No extensions required: gen_random_uuid() is core Postgres since 13, and
-- case-insensitive email uniqueness is done with a lower() index rather than
-- citext. Keeps the schema portable and testable without a live Supabase.

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------

create type user_role as enum ('customer', 'admin');

create type order_status as enum (
  'pending_payment',
  'placed',
  'processing',
  'shipped',
  'out_for_delivery',
  'delivered',
  'cancelled',
  'refunded'
);

create type payment_status as enum ('pending', 'paid', 'failed', 'refunded');

create type payment_method as enum ('paystack', 'pay_on_delivery', 'bank_transfer');

-- ---------------------------------------------------------------------------
-- Shared trigger: keep updated_at honest
-- ---------------------------------------------------------------------------

create or replace function set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Profiles — 1:1 with auth.users
-- ---------------------------------------------------------------------------

create table profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  phone text,
  role user_role not null default 'customer',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger profiles_updated_at
  before update on profiles
  for each row execute function set_updated_at();

-- Every new auth user gets a profile automatically, so application code never
-- has to cope with a signed-in user that has no profile row.
create or replace function handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''));
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- ---------------------------------------------------------------------------
-- Catalogue
-- ---------------------------------------------------------------------------

create table categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  blurb text,
  position integer not null default 0,
  created_at timestamptz not null default now()
);

create table products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text not null default '',
  price_kobo integer not null check (price_kobo >= 0),
  compare_at_price_kobo integer check (compare_at_price_kobo >= 0),
  category_id uuid not null references categories (id) on delete restrict,
  badge text check (badge in ('New', 'Featured')),
  tags text[] not null default '{}',
  is_active boolean not null default true,
  -- Denormalised review aggregates, maintained by trigger below. Keeps the
  -- catalogue grid to a single query instead of an N+1 over reviews.
  rating numeric(2,1) not null default 0,
  review_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint compare_at_above_price
    check (compare_at_price_kobo is null or compare_at_price_kobo > price_kobo)
);

create index products_category_idx on products (category_id);
create index products_active_idx on products (is_active) where is_active;
-- Supports the catalogue's text search without a separate search service.
create index products_search_idx on products
  using gin (to_tsvector('english', name || ' ' || coalesce(description, '')));

create trigger products_updated_at
  before update on products
  for each row execute function set_updated_at();

create table product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products (id) on delete cascade,
  storage_path text not null,
  alt text not null default '',
  position integer not null default 0,
  created_at timestamptz not null default now()
);

create index product_images_product_idx on product_images (product_id, position);

create table product_colors (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products (id) on delete cascade,
  name text not null,
  hex text not null check (hex ~* '^#[0-9a-f]{6}$'),
  position integer not null default 0,
  unique (product_id, name)
);

create table product_sizes (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products (id) on delete cascade,
  label text not null,
  position integer not null default 0,
  unique (product_id, label)
);

-- The real unit of inventory. A product with 3 colours and 5 sizes has 15
-- variants, each independently stocked.
create table product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products (id) on delete cascade,
  color_id uuid references product_colors (id) on delete cascade,
  size_id uuid references product_sizes (id) on delete cascade,
  sku text unique,
  stock integer not null default 0 check (stock >= 0),
  created_at timestamptz not null default now(),
  unique (product_id, color_id, size_id)
);

create index product_variants_product_idx on product_variants (product_id);

-- ---------------------------------------------------------------------------
-- Customers: addresses, cart, wishlist
-- ---------------------------------------------------------------------------

create table addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  full_name text not null,
  line1 text not null,
  city text not null,
  state text not null,
  phone text not null,
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

create index addresses_user_idx on addresses (user_id);
-- At most one default per customer.
create unique index addresses_one_default_idx
  on addresses (user_id) where is_default;

create table cart_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  variant_id uuid not null references product_variants (id) on delete cascade,
  qty integer not null check (qty > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, variant_id)
);

create index cart_items_user_idx on cart_items (user_id);

create trigger cart_items_updated_at
  before update on cart_items
  for each row execute function set_updated_at();

create table wishlist_items (
  user_id uuid not null references auth.users (id) on delete cascade,
  product_id uuid not null references products (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, product_id)
);

-- ---------------------------------------------------------------------------
-- Coupons
-- ---------------------------------------------------------------------------

create table coupons (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  percent_off integer not null check (percent_off between 1 and 100),
  min_subtotal_kobo integer not null default 0 check (min_subtotal_kobo >= 0),
  max_uses integer check (max_uses > 0),
  used_count integer not null default 0 check (used_count >= 0),
  starts_at timestamptz,
  ends_at timestamptz,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  constraint coupon_window check (ends_at is null or starts_at is null or ends_at > starts_at)
);

-- ---------------------------------------------------------------------------
-- Orders
-- ---------------------------------------------------------------------------

create sequence order_number_seq start 10500;

create table orders (
  id uuid primary key default gen_random_uuid(),
  -- Human-facing reference, e.g. OC-10500. Stable and safe to share.
  order_number text not null unique
    default 'OC-' || nextval('order_number_seq'),
  user_id uuid references auth.users (id) on delete set null,
  status order_status not null default 'pending_payment',

  -- Totals are computed and written server-side only.
  subtotal_kobo integer not null check (subtotal_kobo >= 0),
  discount_kobo integer not null default 0 check (discount_kobo >= 0),
  shipping_kobo integer not null default 0 check (shipping_kobo >= 0),
  total_kobo integer not null check (total_kobo >= 0),
  coupon_code text,

  -- Address is snapshotted, not referenced: editing a saved address later
  -- must not rewrite where a past order was delivered.
  shipping_address jsonb not null,
  contact_email text,

  payment_method payment_method not null,
  payment_status payment_status not null default 'pending',
  payment_reference text unique,
  paid_at timestamptz,

  -- Supplied by the client per checkout attempt. A double-submitted form or
  -- a retried request returns the original order instead of creating a
  -- second one and charging twice.
  idempotency_key text unique,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index orders_user_idx on orders (user_id, created_at desc);
create index orders_status_idx on orders (status);
create index orders_payment_reference_idx on orders (payment_reference);

create trigger orders_updated_at
  before update on orders
  for each row execute function set_updated_at();

create table order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders (id) on delete cascade,
  -- Nullable: a product may be deleted later, but the line must survive.
  product_id uuid references products (id) on delete set null,
  variant_id uuid references product_variants (id) on delete set null,

  -- Snapshots, so an order always renders as it was bought.
  product_name text not null,
  variant_label text not null default '',
  unit_price_kobo integer not null check (unit_price_kobo >= 0),
  qty integer not null check (qty > 0),

  created_at timestamptz not null default now()
);

create index order_items_order_idx on order_items (order_id);

-- ---------------------------------------------------------------------------
-- Reviews
-- ---------------------------------------------------------------------------

create table reviews (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products (id) on delete cascade,
  user_id uuid references auth.users (id) on delete set null,
  author_name text not null,
  rating integer not null check (rating between 1 and 5),
  body text not null default '',
  is_published boolean not null default true,
  -- Set when the reviewer actually bought the item.
  verified_purchase boolean not null default false,
  created_at timestamptz not null default now(),
  -- One review per customer per product.
  unique (product_id, user_id)
);

create index reviews_product_idx on reviews (product_id) where is_published;

-- Keep products.rating / review_count in step with published reviews.
create or replace function refresh_product_rating()
returns trigger
language plpgsql
as $$
declare
  target uuid := coalesce(new.product_id, old.product_id);
begin
  update products p
  set rating = coalesce(
        (select round(avg(r.rating)::numeric, 1)
         from reviews r where r.product_id = target and r.is_published), 0),
      review_count = (
        select count(*) from reviews r
        where r.product_id = target and r.is_published)
  where p.id = target;
  return null;
end;
$$;

create trigger reviews_refresh_rating
  after insert or update or delete on reviews
  for each row execute function refresh_product_rating();

-- ---------------------------------------------------------------------------
-- Content & capture
-- ---------------------------------------------------------------------------

create table blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  tag text not null default '',
  excerpt text not null default '',
  body text not null default '',
  read_minutes integer not null default 3,
  cover_path text,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index blog_posts_published_idx on blog_posts (published_at desc)
  where published_at is not null;

create trigger blog_posts_updated_at
  before update on blog_posts
  for each row execute function set_updated_at();

create table newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  unsubscribed_at timestamptz,
  created_at timestamptz not null default now()
);

-- Case-insensitive uniqueness: Ada@x.com and ada@x.com are one subscriber.
create unique index newsletter_subscribers_email_idx
  on newsletter_subscribers (lower(email));

create table contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  handled_at timestamptz,
  created_at timestamptz not null default now()
);
