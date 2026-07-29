export type OrderStatus =
  | 'placed'
  | 'processing'
  | 'shipped'
  | 'out_for_delivery'
  | 'delivered';

export interface OrderLine {
  productId: string;
  name: string;
  variantLabel: string;
  qty: number;
  priceAtPurchase: number;
}

export interface Order {
  id: string;
  status: OrderStatus;
  date: string;
  total: number;
  lines: OrderLine[];
}

export interface CartLine {
  productId: string;
  qty: number;
  size?: string;
  color?: string;
}
