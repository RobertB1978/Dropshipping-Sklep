// A. WARSTWA PRODUKTOWA & C. PRICING
export enum Currency {
  USD = 'USD',
  EUR = 'EUR',
  PLN = 'PLN'
}

export enum AvailabilityStatus {
  IN_STOCK = 'IN_STOCK',
  LOW_STOCK = 'LOW_STOCK',
  OUT_OF_STOCK = 'OUT_OF_STOCK',
  DISCONTINUED = 'DISCONTINUED'
}

export interface Supplier {
  id: string;
  name: string;
  reliabilityScore: number; // 0-100
  apiStatus: 'ONLINE' | 'DEGRADED' | 'OFFLINE';
  lastSync: string;
}

export interface ProductVariant {
  id: string;
  sku: string;
  name: string;
  color?: string;
  size?: string;
  inventory: number;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  category: string;
  baseCost: number; // Cost from supplier
  price: number; // Selling price
  compareAtPrice?: number;
  currency: Currency;
  images: string[];
  supplierId: string;
  availability: AvailabilityStatus;
  variants: ProductVariant[];
  tags: string[];
}

// G. ZAMÓWIENIA (ORDER LIFECYCLE)
export enum OrderStatus {
  CREATED = 'CREATED',
  PAID = 'PAID',
  SENT_TO_SUPPLIER = 'SENT_TO_SUPPLIER', // Automatyzacja
  SHIPPED = 'SHIPPED',
  COMPLETED = 'COMPLETED',
  REFUNDED = 'REFUNDED'
}

export interface OrderItem {
  productId: string;
  variantId?: string;
  quantity: number;
  priceAtPurchase: number;
}

export interface Order {
  id: string;
  customerId: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
  paymentMethod: 'STRIPE' | 'PAYPAL';
  trackingNumber?: string;
}

// B. DROPSHIPPING ENGINE STATS
export interface EngineStats {
  totalOrders: number;
  revenue: number;
  avgMargin: number;
  pendingSync: number;
  apiHealth: number;
}
