export type ProductCategory = 
  | 'headphones'
  | 'earbuds'
  | 'mice'
  | 'keyboards'
  | 'watches'
  | 'gadgets';

export interface ProductColor {
  name: string;
  hex: string;
  imageIndex?: number;
}

export interface ProductSpec {
  [category: string]: {
    [key: string]: string;
  } | string;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  discountPrice?: number;
  category: ProductCategory;
  brand: string;
  rating: number;
  reviewCount: number;
  images: string[];
  colors: ProductColor[];
  storageOptions?: string[];
  ramOptions?: string[];
  specs: Record<string, string>;
  highlights: string[];
  inStock: boolean;
  stockCount: number;
  isNew?: boolean;
  isFeatured?: boolean;
  isHero?: boolean;
  tags: string[];
  bundleAccessories?: string[];
  warrantyOptions?: { name: string; price: number; duration: string }[];
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
  helpfulCount: number;
}

export interface CartItem {
  id: string; // unique item id (productId + color + storage)
  product: Product;
  selectedColor: ProductColor;
  selectedStorage?: string;
  selectedRam?: string;
  warranty?: { name: string; price: number };
  quantity: number;
}

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface PaymentDetails {
  method: 'card' | 'apple_pay' | 'google_pay' | 'klarna';
  cardLast4?: string;
  cardBrand?: string;
}

export type OrderStatus = 'Processing' | 'Confirmed' | 'Shipped' | 'Out for Delivery' | 'Delivered';

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  items: CartItem[];
  shippingAddress: ShippingAddress;
  paymentDetails: PaymentDetails;
  subtotal: number;
  discount: number;
  tax: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  trackingNumber: string;
  carrier: string;
  estimatedDelivery: string;
}

export interface FilterState {
  category: string;
  brand: string[];
  priceRange: [number, number];
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
  inStockOnly: boolean;
  tags: string[];
  searchQuery: string;
}

export interface PromoCode {
  code: string;
  discountPercentage: number;
  description: string;
  minSpend?: number;
}
