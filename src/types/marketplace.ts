export type CategoryId =
  | 'all'
  | 'electronics'
  | 'appliances'
  | 'fashion'
  | 'beauty'
  | 'home'
  | 'sport'
  | 'books'
  | 'auto';

export type ArtworkKind =
  | 'photo'
  | 'laptop'
  | 'smartwatch'
  | 'vacuum'
  | 'humidifier'
  | 'backpack'
  | 'jacket'
  | 'keyboard'
  | 'speaker'
  | 'kettle'
  | 'helmet'
  | 'book'
  | 'dashcam'
  | 'lego';

export interface ProductVariant {
  id: string;
  label: string;
  colorHex?: string;
  priceDelta: number;
  stock: number;
}

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
  verifiedPurchase: boolean;
}

export interface ProductSpec {
  key: string;
  value: string;
}

export interface Product {
  id: string;
  title: string;
  brand: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviewCount: number;
  ordersCount: number;
  seller: string;
  sellerRating: number;
  deliveryDays: number;
  installmentEligible: boolean;
  tag?: string;
  imageUrl?: string;
  artworkKind: ArtworkKind;
  accentTone?: string;
  description: string;
  variants: ProductVariant[];
  specs: ProductSpec[];
  reviews: ProductReview[];
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}

export interface PickupPoint {
  id: string;
  city: string;
  district: string;
  name: string;
  address: string;
  hours: string;
  hasFittingRoom: boolean;
  deliveryLabel: string;
}

export type OrderStatus = 'accepted' | 'sorting' | 'in_transit' | 'ready' | 'delivered';

export type PaymentMethod = 'card' | 'payme' | 'click' | 'nasiya' | 'cod';

export type DeliveryMethod = 'pickup' | 'courier';

export interface OrderRecord {
  id: string;
  createdAt: string;
  status: OrderStatus;
  items: {
    productId: string;
    title: string;
    variantLabel: string;
    quantity: number;
    unitPrice: number;
    imageUrl?: string;
    artworkKind: ArtworkKind;
  }[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  installmentMonths?: number;
  deliveryMethod: DeliveryMethod;
  destinationLabel: string;
  customerName: string;
  customerPhone: string;
}

export interface UserProfile {
  name: string;
  phone: string;
  city: string;
  address: string;
}

export type ActiveWorkspaceView = 'storefront' | 'nasiya' | 'pickup' | 'orders';
export type OrdersTab = 'orders' | 'wishlist' | 'profile';
