-- Order placement and coupon validation.
--
-- These run SECURITY DEFINER because the client has no insert rights on
-- orders, order_items or coupons (see 0002). Everything a shopper sends is
-- treated as a request, not as fact:
--
--   * prices are re-read from `products`, never taken from the payload
--   * the coupon is re-validated against the live row
--   * shipping is recomputed from the server's own rule
--   * stock rows are locked FOR UPDATE before decrementing, so two people
--     buying the last item cannot both succeed

-- Shipping rules, in kobo. Kept here so the server is the single authority;
-- lib/cart.ts mirrors these for display only.
create or replace function shipping_fee_kobo(p_after_discount_kobo integer)
returns integer
language sql
immutable
as $$
  select case when p_after_discount_kobo >= 5000000 then 0 else 250000 end;
$$;

-- ---------------------------------------------------------------------------
-- Coupon validation
-- ---------------------------------------------------------------------------

create or replace function validate_coupon(
  p_code text,
  p_subtotal_kobo integer
)
returns table (valid boolean, percent_off integer, discount_kobo integer, reason text)
language plpgsql
security definer
set search_path = public
as $$
declare
  c coupons%rowtype;
begin
  select * into c from coupons where upper(code) = upper(trim(p_code));

  if not found then
    return query select false, 0, 0, 'That code isn''t valid.';
    return;
  end if;

  if not c.is_active then
    return query select false, 0, 0, 'That code is no longer active.';
    return;
  end if;

  if c.starts_at is not null and now() < c.starts_at then
    return query select false, 0, 0, 'That code isn''t active yet.';
    return;
  end if;

  if c.ends_at is not null and now() > c.ends_at then
    return query select false, 0, 0, 'That code has expired.';
    return;
  end if;

  if c.max_uses is not null and c.used_count >= c.max_uses then
    return query select false, 0, 0, 'That code has been fully redeemed.';
    return;
  end if;

  if p_subtotal_kobo < c.min_subtotal_kobo then
    return query select false, 0, 0,
      format('Spend at least ₦%s to use this code.',
             to_char(c.min_subtotal_kobo / 100, 'FM999,999,999'));
    return;
  end if;

  return query select
    true,
    c.percent_off,
    -- round() not floor(): a 15% discount on an odd kobo amount should not
    -- silently favour the shop.
    round(p_subtotal_kobo * c.percent_off / 100.0)::integer,
    null::text;
end;
$$;

-- ---------------------------------------------------------------------------
-- Order placement
-- ---------------------------------------------------------------------------

create or replace function place_order(
  p_items jsonb,               -- [{ "variant_id": uuid, "qty": int }, ...]
  p_address jsonb,             -- { full_name, line1, city, state, phone }
  p_payment_method payment_method,
  p_idempotency_key text,
  p_coupon_code text default null,
  p_contact_email text default null
)
returns orders
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id uuid := auth.uid();
  v_order orders%rowtype;
  v_existing orders%rowtype;
  v_item jsonb;
  v_variant_id uuid;
  v_qty integer;
  v_variant product_variants%rowtype;
  v_product products%rowtype;
  v_color text;
  v_size text;
  v_subtotal_kobo integer := 0;
  v_discount_kobo integer := 0;
  v_shipping_kobo integer := 0;
  v_coupon record;
begin
  if v_user_id is null then
    raise exception 'You must be signed in to place an order'
      using errcode = '28000';
  end if;

  if p_idempotency_key is null or length(trim(p_idempotency_key)) = 0 then
    raise exception 'An idempotency key is required' using errcode = '22023';
  end if;

  -- Replay protection: a retried submit returns the original order.
  select * into v_existing from orders where idempotency_key = p_idempotency_key;
  if found then
    return v_existing;
  end if;

  if jsonb_array_length(coalesce(p_items, '[]'::jsonb)) = 0 then
    raise exception 'Your cart is empty' using errcode = '22023';
  end if;

  -- The order row is created first with zeroed totals so each line can be
  -- inserted as it is priced; the totals are written at the end from figures
  -- accumulated here. (An earlier version used a temp table, which can
  -- collide when the function is called twice in one session.)
  insert into orders (
    user_id, status, subtotal_kobo, total_kobo, shipping_address,
    contact_email, payment_method, payment_status, idempotency_key
  ) values (
    v_user_id, 'pending_payment', 0, 0, p_address,
    p_contact_email, p_payment_method, 'pending', p_idempotency_key
  )
  returning * into v_order;

  for v_item in select * from jsonb_array_elements(p_items) loop
    v_variant_id := (v_item ->> 'variant_id')::uuid;
    v_qty := (v_item ->> 'qty')::integer;

    if v_qty is null or v_qty <= 0 then
      raise exception 'Invalid quantity' using errcode = '22023';
    end if;

    -- FOR UPDATE serialises concurrent buyers of the same variant.
    select * into v_variant
    from product_variants
    where id = v_variant_id
    for update;

    if not found then
      raise exception 'That item is no longer available' using errcode = 'P0002';
    end if;

    if v_variant.stock < v_qty then
      raise exception 'Only % left of one of your items', v_variant.stock
        using errcode = 'P0001';
    end if;

    select * into v_product from products where id = v_variant.product_id;

    if not found or not v_product.is_active then
      raise exception 'That item is no longer available' using errcode = 'P0002';
    end if;

    select name into v_color from product_colors where id = v_variant.color_id;
    select label into v_size from product_sizes where id = v_variant.size_id;

    update product_variants
    set stock = stock - v_qty
    where id = v_variant_id;

    v_subtotal_kobo := v_subtotal_kobo + (v_product.price_kobo * v_qty);

    insert into order_items (
      order_id, product_id, variant_id, product_name, variant_label,
      unit_price_kobo, qty
    ) values (
      v_order.id,
      v_product.id,
      v_variant_id,
      v_product.name,
      concat_ws(' · ', v_size, v_color),
      v_product.price_kobo,
      v_qty
    );
  end loop;

  -- Re-validate the coupon against the server-computed subtotal.
  if p_coupon_code is not null and length(trim(p_coupon_code)) > 0 then
    select * into v_coupon from validate_coupon(p_coupon_code, v_subtotal_kobo);
    if v_coupon.valid then
      v_discount_kobo := v_coupon.discount_kobo;
      update coupons
      set used_count = used_count + 1
      where upper(code) = upper(trim(p_coupon_code));
    else
      -- Don't fail the order over a bad code; just don't apply it.
      v_discount_kobo := 0;
    end if;
  end if;

  v_shipping_kobo := shipping_fee_kobo(v_subtotal_kobo - v_discount_kobo);

  update orders
  set subtotal_kobo = v_subtotal_kobo,
      discount_kobo = v_discount_kobo,
      shipping_kobo = v_shipping_kobo,
      total_kobo = v_subtotal_kobo - v_discount_kobo + v_shipping_kobo,
      coupon_code = nullif(trim(coalesce(p_coupon_code, '')), ''),
      -- Pay-on-delivery needs no gateway round trip, so it is placed outright.
      status = case when p_payment_method = 'pay_on_delivery'
                    then 'placed'::order_status
                    else 'pending_payment'::order_status end
  where id = v_order.id
  returning * into v_order;

  -- The cart has become an order.
  delete from cart_items where user_id = v_user_id;

  return v_order;
end;
$$;

-- ---------------------------------------------------------------------------
-- Payment outcomes
-- ---------------------------------------------------------------------------

-- Called only by the Paystack webhook (service role). Idempotent: a webhook
-- delivered twice must not advance the order twice.
create or replace function mark_order_paid(
  p_reference text,
  p_amount_kobo integer
)
returns orders
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order orders%rowtype;
begin
  select * into v_order from orders where payment_reference = p_reference for update;

  if not found then
    raise exception 'No order for reference %', p_reference using errcode = 'P0002';
  end if;

  if v_order.payment_status = 'paid' then
    return v_order;  -- already processed
  end if;

  -- Guard against a tampered or mismatched callback amount.
  if p_amount_kobo <> v_order.total_kobo then
    raise exception 'Amount mismatch for %: charged %, expected %',
      p_reference, p_amount_kobo, v_order.total_kobo using errcode = 'P0001';
  end if;

  update orders
  set payment_status = 'paid',
      status = 'placed',
      paid_at = now()
  where id = v_order.id
  returning * into v_order;

  return v_order;
end;
$$;

-- Releases reserved stock when a payment fails or an order is cancelled.
create or replace function cancel_order(p_order_id uuid, p_reason text default null)
returns orders
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order orders%rowtype;
begin
  select * into v_order from orders where id = p_order_id for update;

  if not found then
    raise exception 'Order not found' using errcode = 'P0002';
  end if;

  if v_order.status = 'cancelled' then
    return v_order;
  end if;

  if v_order.payment_status = 'paid' then
    raise exception 'Refund a paid order rather than cancelling it'
      using errcode = 'P0001';
  end if;

  -- Put the reserved units back.
  update product_variants v
  set stock = v.stock + oi.qty
  from order_items oi
  where oi.order_id = p_order_id and oi.variant_id = v.id;

  if v_order.coupon_code is not null then
    update coupons
    set used_count = greatest(0, used_count - 1)
    where upper(code) = upper(v_order.coupon_code);
  end if;

  update orders
  set status = 'cancelled', payment_status = 'failed'
  where id = p_order_id
  returning * into v_order;

  return v_order;
end;
$$;

-- ---------------------------------------------------------------------------
-- Execution grants
-- ---------------------------------------------------------------------------

grant execute on function validate_coupon(text, integer) to authenticated, anon;
grant execute on function place_order(jsonb, jsonb, payment_method, text, text, text)
  to authenticated;

-- Payment outcomes are service-role only; never callable from a browser.
revoke execute on function mark_order_paid(text, integer) from authenticated, anon;
revoke execute on function cancel_order(uuid, text) from authenticated, anon;
