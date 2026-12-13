/**
 * Database types, mirroring supabase/migrations/.
 *
 * Hand-written for now. Once the Supabase project exists, replace this file
 * wholesale with the generated version — the shape is deliberately the same:
 *
 *   npx supabase gen types typescript --project-id <id> > types/database.ts
 *
 * Reminder when reading these: every `*_kobo` field is an integer count of
 * kobo, not naira.
 */

export type UserRole = 'customer' | 'admin';

export type OrderStatus =
  | 'pending_payment'
  | 'placed'
  | 'processing'
  | 'shipped'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';

export type PaymentMethod = 'paystack' | 'pay_on_delivery' | 'bank_transfer';

export interface ShippingAddress {
  full_name: string;
  line1: string;
  city: string;
  state: string;
  phone: string;
}

type Timestamps = { created_at: string };

export interface CategoryRow extends Timestamps {
  id: string;
  slug: string;
  name: string;
  blurb: string | null;
  position: number;
}

export interface ProductRow extends Timestamps {
  id: string;
  slug: string;
  name: string;
  description: string;
  price_kobo: number;
  compare_at_price_kobo: number | null;
  category_id: string;
  badge: 'New' | 'Featured' | null;
  tags: string[];
  is_active: boolean;
  rating: number;
  review_count: number;
  updated_at: string;
}

export interface ProductImageRow extends Timestamps {
  id: string;
  product_id: string;
  storage_path: string;
  alt: string;
  position: number;
}

export interface ProductColorRow {
  id: string;
  product_id: string;
  name: string;
  hex: string;
  position: number;
}

export interface ProductSizeRow {
  id: string;
  product_id: string;
  label: string;
  position: number;
}

export interface ProductVariantRow extends Timestamps {
  id: string;
  product_id: string;
  color_id: string | null;
  size_id: string | null;
  sku: string | null;
  stock: number;
}

export interface ReviewRow extends Timestamps {
  id: string;
  product_id: string;
  user_id: string | null;
  author_name: string;
  rating: number;
  body: string;
  is_published: boolean;
  verified_purchase: boolean;
}

export interface OrderRow extends Timestamps {
  id: string;
  order_number: string;
  user_id: string | null;
  status: OrderStatus;
  subtotal_kobo: number;
  discount_kobo: number;
  shipping_kobo: number;
  total_kobo: number;
  coupon_code: string | null;
  shipping_address: ShippingAddress;
  contact_email: string | null;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  payment_reference: string | null;
  paid_at: string | null;
  idempotency_key: string | null;
  updated_at: string;
}

export interface OrderItemRow extends Timestamps {
  id: string;
  order_id: string;
  product_id: string | null;
  variant_id: string | null;
  product_name: string;
  variant_label: string;
  unit_price_kobo: number;
  qty: number;
}

export interface ProfileRow extends Timestamps {
  id: string;
  full_name: string | null;
  phone: string | null;
  role: UserRole;
  updated_at: string;
}

export interface AddressRow extends Timestamps {
  id: string;
  user_id: string;
  full_name: string;
  line1: string;
  city: string;
  state: string;
  phone: string;
  is_default: boolean;
}

export interface CartItemRow extends Timestamps {
  id: string;
  user_id: string;
  variant_id: string;
  qty: number;
  updated_at: string;
}

export interface BlogPostRow extends Timestamps {
  id: string;
  slug: string;
  title: string;
  tag: string;
  excerpt: string;
  body: string;
  read_minutes: number;
  cover_path: string | null;
  published_at: string | null;
  updated_at: string;
}

/**
 * supabase-js constrains tables and function args to `Record<string, unknown>`.
 * An `interface` has no implicit index signature and so fails that check,
 * while a mapped type does — this rewraps the interfaces above without having
 * to restate every one as a type alias.
 */
type Loosen<T> = { [K in keyof T]: T[K] };

/**
 * Minimal shape of a table for the generic Database type below.
 *
 * `Relationships` is required by postgrest-js's GenericTable. Omitting it
 * makes the whole schema fail its constraint, which silently collapses
 * `Schema` to `never` and types every rpc() argument as `undefined` — an
 * error that points at the call site, not at this file. Generated types
 * populate it with real foreign keys; an empty tuple is enough for the
 * queries here, which name their joins explicitly.
 */
type Table<Row> = {
  Row: Loosen<Row>;
  Insert: Partial<Loosen<Row>>;
  Update: Partial<Loosen<Row>>;
  Relationships: [];
};

export interface Database {
  public: {
    // supabase-js constrains the schema shape: without Views and
    // CompositeTypes present, the generic falls through and `rpc()` typing
    // collapses to `undefined`.
    Views: Record<string, never>;
    CompositeTypes: Record<string, never>;
    Tables: {
      categories: Table<CategoryRow>;
      products: Table<ProductRow>;
      product_images: Table<ProductImageRow>;
      product_colors: Table<ProductColorRow>;
      product_sizes: Table<ProductSizeRow>;
      product_variants: Table<ProductVariantRow>;
      reviews: Table<ReviewRow>;
      orders: Table<OrderRow>;
      order_items: Table<OrderItemRow>;
      profiles: Table<ProfileRow>;
      addresses: Table<AddressRow>;
      cart_items: Table<CartItemRow>;
      wishlist_items: Table<{ user_id: string; product_id: string; created_at: string }>;
      blog_posts: Table<BlogPostRow>;
      newsletter_subscribers: Table<{
        id: string;
        email: string;
        unsubscribed_at: string | null;
        created_at: string;
      }>;
      contact_messages: Table<{
        id: string;
        name: string;
        email: string;
        message: string;
        handled_at: string | null;
        created_at: string;
      }>;
      coupons: Table<{
        id: string;
        code: string;
        percent_off: number;
        min_subtotal_kobo: number;
        max_uses: number | null;
        used_count: number;
        starts_at: string | null;
        ends_at: string | null;
        is_active: boolean;
        created_at: string;
      }>;
    };
    Functions: {
      validate_coupon: {
        Args: { p_code: string; p_subtotal_kobo: number };
        Returns: {
          valid: boolean;
          percent_off: number;
          discount_kobo: number;
          reason: string | null;
        }[];
      };
      place_order: {
        Args: {
          p_items: { variant_id: string; qty: number }[];
          p_address: ShippingAddress;
          p_payment_method: PaymentMethod;
          p_idempotency_key: string;
          p_coupon_code?: string | null;
          p_contact_email?: string | null;
        };
        Returns: OrderRow;
      };
      mark_order_paid: {
        Args: { p_reference: string; p_amount_kobo: number };
        Returns: OrderRow;
      };
      cancel_order: {
        Args: { p_order_id: string; p_reason?: string | null };
        Returns: OrderRow;
      };
      is_admin: { Args: Record<string, never>; Returns: boolean };
    };
    Enums: {
      user_role: UserRole;
      order_status: OrderStatus;
      payment_status: PaymentStatus;
      payment_method: PaymentMethod;
    };
  };
}
