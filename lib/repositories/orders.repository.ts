import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database, OrderStatus, PaymentMethod, ShippingAddress } from '@/types/database';
import { koboToNaira } from '@/lib/money';

type Client = SupabaseClient<Database>;

export interface OrderLineView {
  id: string;
  productId: string | null;
  productSlug?: string;
  name: string;
  variantLabel: string;
  qty: number;
  unitPriceKobo: number;
  unitPrice: number;
  lineTotalKobo: number;
}

export interface OrderView {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  paymentStatus: Database['public']['Enums']['payment_status'];
  paymentMethod: PaymentMethod;
  paymentReference: string | null;
  subtotalKobo: number;
  discountKobo: number;
  shippingKobo: number;
  totalKobo: number;
  /** Naira, for display only. */
  total: number;
  couponCode: string | null;
  shippingAddress: ShippingAddress;
  placedAt: string;
  paidAt: string | null;
  lines: OrderLineView[];
}

const ORDER_SELECT = `
  id, order_number, status, payment_status, payment_method, payment_reference,
  subtotal_kobo, discount_kobo, shipping_kobo, total_kobo, coupon_code,
  shipping_address, created_at, paid_at,
  items:order_items (
    id, product_id, product_name, variant_label, unit_price_kobo, qty,
    product:products ( slug )
  )
`;

interface OrderQueryRow {
  id: string;
  order_number: string;
  status: OrderStatus;
  payment_status: Database['public']['Enums']['payment_status'];
  payment_method: PaymentMethod;
  payment_reference: string | null;
  subtotal_kobo: number;
  discount_kobo: number;
  shipping_kobo: number;
  total_kobo: number;
  coupon_code: string | null;
  shipping_address: ShippingAddress;
  created_at: string;
  paid_at: string | null;
  items: {
    id: string;
    product_id: string | null;
    product_name: string;
    variant_label: string;
    unit_price_kobo: number;
    qty: number;
    product: { slug: string } | { slug: string }[] | null;
  }[] | null;
}

function mapOrder(row: OrderQueryRow): OrderView {
  return {
    id: row.id,
    orderNumber: row.order_number,
    status: row.status,
    paymentStatus: row.payment_status,
    paymentMethod: row.payment_method,
    paymentReference: row.payment_reference,
    subtotalKobo: row.subtotal_kobo,
    discountKobo: row.discount_kobo,
    shippingKobo: row.shipping_kobo,
    totalKobo: row.total_kobo,
    total: koboToNaira(row.total_kobo),
    couponCode: row.coupon_code,
    shippingAddress: row.shipping_address,
    placedAt: row.created_at,
    paidAt: row.paid_at,
    lines: (row.items ?? []).map((i) => {
      const product = Array.isArray(i.product) ? i.product[0] : i.product;
      return {
        id: i.id,
        productId: i.product_id,
        productSlug: product?.slug,
        name: i.product_name,
        variantLabel: i.variant_label,
        qty: i.qty,
        unitPriceKobo: i.unit_price_kobo,
        unitPrice: koboToNaira(i.unit_price_kobo),
        lineTotalKobo: i.unit_price_kobo * i.qty,
      };
    }),
  };
}

/**
 * The caller's own orders. Row-level security scopes this to auth.uid(), so
 * there is deliberately no user id parameter to get wrong.
 */
export async function getMyOrders(db: Client): Promise<OrderView[]> {
  const { data, error } = await db
    .from('orders')
    .select(ORDER_SELECT)
    .order('created_at', { ascending: false });

  if (error) throw new Error(`getMyOrders: ${error.message}`);
  return (data as unknown as OrderQueryRow[]).map(mapOrder);
}

export async function getOrderByNumber(db: Client, orderNumber: string): Promise<OrderView | null> {
  const { data, error } = await db
    .from('orders')
    .select(ORDER_SELECT)
    .eq('order_number', orderNumber)
    .maybeSingle();

  if (error) throw new Error(`getOrderByNumber: ${error.message}`);
  return data ? mapOrder(data as unknown as OrderQueryRow) : null;
}

// ---------------------------------------------------------------------------
// Mutations — all through database functions, never direct inserts
// ---------------------------------------------------------------------------

export interface PlaceOrderInput {
  items: { variantId: string; qty: number }[];
  address: ShippingAddress;
  paymentMethod: PaymentMethod;
  /** Must be stable across retries of the same checkout attempt. */
  idempotencyKey: string;
  couponCode?: string | null;
  contactEmail?: string | null;
}

/**
 * Places an order. Prices, discount, shipping and stock are all decided by
 * the database function — nothing here is trusted to the caller beyond which
 * variants and how many.
 */
export async function placeOrder(db: Client, input: PlaceOrderInput): Promise<OrderView> {
  const { data, error } = await db.rpc('place_order', {
    p_items: input.items.map((i) => ({ variant_id: i.variantId, qty: i.qty })),
    p_address: input.address,
    p_payment_method: input.paymentMethod,
    p_idempotency_key: input.idempotencyKey,
    p_coupon_code: input.couponCode ?? null,
    p_contact_email: input.contactEmail ?? null,
  });

  if (error) throw new Error(error.message);

  // The function returns the order row; re-read it to pick up its lines.
  const row = data as unknown as { order_number: string };
  const order = await getOrderByNumber(db, row.order_number);
  if (!order) throw new Error('Order was created but could not be read back');
  return order;
}

export interface CouponCheck {
  valid: boolean;
  percentOff: number;
  discountKobo: number;
  reason: string | null;
}

export async function validateCoupon(
  db: Client,
  code: string,
  subtotalKobo: number
): Promise<CouponCheck> {
  const { data, error } = await db.rpc('validate_coupon', {
    p_code: code,
    p_subtotal_kobo: subtotalKobo,
  });

  if (error) throw new Error(`validateCoupon: ${error.message}`);

  const row = Array.isArray(data) ? data[0] : data;
  return {
    valid: Boolean(row?.valid),
    percentOff: row?.percent_off ?? 0,
    discountKobo: row?.discount_kobo ?? 0,
    reason: row?.reason ?? null,
  };
}
