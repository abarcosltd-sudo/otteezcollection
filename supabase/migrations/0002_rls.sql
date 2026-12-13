-- Row-level security.
--
-- Default posture: every table is locked, then opened deliberately. The
-- browser holds the anon key and can call PostgREST directly, so these
-- policies — not the application code — are what actually stops one customer
-- reading another's orders.
--
-- Writes to money-bearing tables (orders, order_items, coupons, stock) are
-- granted to NOBODY here. They happen only through SECURITY DEFINER functions
-- (migration 0003) or the service-role key on the server, so a total can
-- never be set by the client.

-- ---------------------------------------------------------------------------
-- Helper: is the caller an admin?
-- ---------------------------------------------------------------------------

-- SECURITY DEFINER so the lookup itself isn't subject to the profiles policy,
-- which would otherwise recurse.
create or replace function is_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- ---------------------------------------------------------------------------
-- Catalogue: world-readable, admin-writable
-- ---------------------------------------------------------------------------

alter table categories enable row level security;
alter table products enable row level security;
alter table product_images enable row level security;
alter table product_colors enable row level security;
alter table product_sizes enable row level security;
alter table product_variants enable row level security;

create policy "categories are public"
  on categories for select using (true);
create policy "admins manage categories"
  on categories for all using (is_admin()) with check (is_admin());

-- Draft products stay invisible to shoppers but visible to admins.
create policy "active products are public"
  on products for select using (is_active or is_admin());
create policy "admins manage products"
  on products for all using (is_admin()) with check (is_admin());

create policy "product images are public"
  on product_images for select using (true);
create policy "admins manage product images"
  on product_images for all using (is_admin()) with check (is_admin());

create policy "product colors are public"
  on product_colors for select using (true);
create policy "admins manage product colors"
  on product_colors for all using (is_admin()) with check (is_admin());

create policy "product sizes are public"
  on product_sizes for select using (true);
create policy "admins manage product sizes"
  on product_sizes for all using (is_admin()) with check (is_admin());

-- Stock is readable (the PDP shows availability) but only ever written by
-- admins or the checkout function.
create policy "variants are public"
  on product_variants for select using (true);
create policy "admins manage variants"
  on product_variants for all using (is_admin()) with check (is_admin());

-- ---------------------------------------------------------------------------
-- Profiles
-- ---------------------------------------------------------------------------

alter table profiles enable row level security;

create policy "users read own profile"
  on profiles for select using (auth.uid() = id or is_admin());

-- Note the absence of `role` protection here: a user could otherwise promote
-- themselves. Column-level privileges below revoke that.
create policy "users update own profile"
  on profiles for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "admins manage profiles"
  on profiles for all using (is_admin()) with check (is_admin());

-- Block self-promotion: the `role` column is not updatable by ordinary
-- clients at all, regardless of the row policy above.
revoke update (role) on profiles from authenticated, anon;

-- ---------------------------------------------------------------------------
-- Addresses, cart, wishlist — strictly owner-scoped
-- ---------------------------------------------------------------------------

alter table addresses enable row level security;
alter table cart_items enable row level security;
alter table wishlist_items enable row level security;

create policy "users manage own addresses"
  on addresses for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "users manage own cart"
  on cart_items for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "users manage own wishlist"
  on wishlist_items for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- Orders — readable by owner, never writable by the client
-- ---------------------------------------------------------------------------

alter table orders enable row level security;
alter table order_items enable row level security;

create policy "users read own orders"
  on orders for select using (auth.uid() = user_id or is_admin());

create policy "admins update orders"
  on orders for update using (is_admin()) with check (is_admin());

create policy "users read own order items"
  on order_items for select using (
    exists (
      select 1 from orders o
      where o.id = order_items.order_id
        and (o.user_id = auth.uid() or is_admin())
    )
  );

-- Deliberately no INSERT policy for either table. Orders are created solely
-- by place_order() in migration 0003, which recomputes every figure from the
-- products table.

-- ---------------------------------------------------------------------------
-- Coupons — validated server-side, never enumerable
-- ---------------------------------------------------------------------------

alter table coupons enable row level security;

-- No public select: letting the client list coupons would leak every unused
-- discount code. validate_coupon() in 0003 is the only read path.
create policy "admins manage coupons"
  on coupons for all using (is_admin()) with check (is_admin());

-- ---------------------------------------------------------------------------
-- Reviews
-- ---------------------------------------------------------------------------

alter table reviews enable row level security;

create policy "published reviews are public"
  on reviews for select using (is_published or is_admin() or auth.uid() = user_id);

-- A customer may only review a product they actually received.
create policy "buyers write reviews"
  on reviews for insert with check (
    auth.uid() = user_id
    and exists (
      select 1
      from order_items oi
      join orders o on o.id = oi.order_id
      where o.user_id = auth.uid()
        and oi.product_id = reviews.product_id
        and o.status = 'delivered'
    )
  );

create policy "users edit own review"
  on reviews for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "admins manage reviews"
  on reviews for all using (is_admin()) with check (is_admin());

-- ---------------------------------------------------------------------------
-- Content & capture
-- ---------------------------------------------------------------------------

alter table blog_posts enable row level security;
alter table newsletter_subscribers enable row level security;
alter table contact_messages enable row level security;

create policy "published posts are public"
  on blog_posts for select
  using ((published_at is not null and published_at <= now()) or is_admin());
create policy "admins manage posts"
  on blog_posts for all using (is_admin()) with check (is_admin());

-- Anyone may subscribe; nobody but an admin may read the list back.
create policy "anyone can subscribe"
  on newsletter_subscribers for insert with check (true);
create policy "admins read subscribers"
  on newsletter_subscribers for select using (is_admin());
create policy "admins manage subscribers"
  on newsletter_subscribers for all using (is_admin()) with check (is_admin());

create policy "anyone can send a message"
  on contact_messages for insert with check (true);
create policy "admins read messages"
  on contact_messages for select using (is_admin());
create policy "admins manage messages"
  on contact_messages for all using (is_admin()) with check (is_admin());
