export type CategoryKey = 'earrings' | 'necklaces' | 'rings' | 'bracelets';

export type FinishOption = '18k Gold Vermeil' | 'Rose Gold Vermeil';

export type PageRoute =
  | { name: 'home' }
  | { name: 'catalog'; category?: CategoryKey | 'all' }
  | { name: 'product'; productId: string }
  | { name: 'bag'; section?: 'bag' | 'wishlist' }
  | { name: 'admin'; section?: 'overview' | 'orders' | 'inventory' };

export interface Product {
  id: string;
  sku: string;
  title: string;
  category: CategoryKey;
  price: number;
  material: string;
  description: string;
  badge?: string;
  image: string;
  gallery: string[];
  dimensions: string[];
  stock: number;
  featured?: boolean;
}

export interface CartItem {
  productId: string;
  finish: FinishOption;
  qty: number;
}

export type OrderStatus = 'Packing' | 'Fulfilled';

export interface Order {
  id: string;
  customer: string;
  email: string;
  city: string;
  piecesSummary: string;
  giftNote?: string;
  status: OrderStatus;
  total: number;
  createdAt: string;
}
