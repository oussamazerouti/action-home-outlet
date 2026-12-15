export type Language = 'fr' | 'ar' | 'en';
export type Currency = 'DZD' | 'EUR' | 'USD';
export type CategoryId = 'vaisselle' | 'decoration' | 'cosmetique';

export type PageRoute =
  | 'home'
  | 'shop'
  | 'category'
  | 'product'
  | 'checkout'
  | 'account'
  | 'admin';

export type ProductArtworkKey =
  | 'ribbed-plates'
  | 'espresso-duo'
  | 'stoneware-bowls'
  | 'fluted-carafe'
  | 'travertine-platter'
  | 'brass-cutlery'
  | 'arch-vase'
  | 'fluted-amphora'
  | 'brass-candleholders'
  | 'boucle-cushion'
  | 'sculptural-knot'
  | 'amber-lantern'
  | 'amber-serum'
  | 'velvet-cream'
  | 'botanical-soap'
  | 'oud-candle'
  | 'rose-mist'
  | 'reed-diffuser';

export interface LocalizedText {
  fr: string;
  en: string;
  ar: string;
}

export interface Product {
  id: string;
  sku: string;
  category: CategoryId;
  name: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  details: LocalizedText;
  care: LocalizedText;
  dimensions: string;
  material: LocalizedText;
  priceDzd: number;
  compareAtDzd?: number;
  stock: number;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  artworkKey: ProductArtworkKey;
  lifestyleImage: string;
  atelierImage: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered';

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  email: string;
  wilaya: string;
  commune: string;
  address: string;
  paymentMethod: 'cod' | 'card';
  items: { productId: string; name: string; quantity: number; priceDzd: number }[];
  subtotalDzd: number;
  shippingDzd: number;
  discountDzd: number;
  totalDzd: number;
  status: OrderStatus;
  date: string;
}

export interface CustomerProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  wilaya: string;
  ordersCount: number;
  totalSpentDzd: number;
  joinedDate: string;
  tier: 'Standard' | 'Privilège' | 'VIP';
}

export interface PromoCode {
  code: string;
  discountPercent: number;
  description: LocalizedText;
  active: boolean;
  usageCount: number;
  minOrderDzd: number;
}

export interface WilayaZone {
  code: string;
  nameFr: string;
  nameAr: string;
  shippingDzd: number;
  estimatedDays: string;
  courier: string;
  active: boolean;
}
