export type Category = 'Women' | 'Men' | 'Footwear' | 'Bags' | 'Watches';

export interface ColorOption {
  name: string;
  hex: string;
}

export interface Review {
  id: string;
  who: string;
  rating: number;
  text: string;
  photos?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number; // naira, integer
  compareAtPrice?: number;
  category: Category;
  tags: string[];
  colors: ColorOption[];
  sizes: string[];
  badge?: 'New' | 'Featured' | null;
  rating: number;
  reviewCount: number;
  reviews: Review[];
}
