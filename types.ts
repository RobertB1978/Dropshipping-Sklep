// DOMAIN TYPES MATCHING DB SCHEMA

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
  reliabilityScore: number; 
  apiStatus: 'ONLINE' | 'DEGRADED' | 'OFFLINE';
  lastSync: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  category: string;
  baseCost: number; 
  price: number; 
  compareAtPrice?: number;
  currency: Currency;
  images: string[];
  supplierId: string;
  availability: AvailabilityStatus;
  tags: string[];
  inventoryCount: number;
}

export enum OrderStatus {
  CREATED = 'CREATED',
  PAID = 'PAID',
  PROCESSING = 'PROCESSING',
  SENT_TO_SUPPLIER = 'SENT_TO_SUPPLIER',
  SHIPPED = 'SHIPPED',
  COMPLETED = 'COMPLETED',
  REFUNDED = 'REFUNDED',
  CANCELLED = 'CANCELLED'
}

export interface OrderItem {
  productId: string;
  productName: string; // Denormalized for display
  quantity: number;
  priceAtPurchase: number;
}

export interface Order {
  id: string;
  customerId: string; // auth.users.id
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
  paymentMethod: 'STRIPE' | 'PAYPAL';
  trackingNumber?: string;
}

// ENTERPRISE FEATURES

export interface AuditLogEntry {
  id: string;
  tableName: string;
  action: 'INSERT' | 'UPDATE' | 'DELETE';
  recordId: string;
  performedBy: string;
  createdAt: string;
  details: string; // Constructed from old_data/new_data
}

export interface SyncRun {
  id: string;
  supplierId: string;
  status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED';
  itemsProcessed: number;
  itemsFailed: number;
  startedAt: string;
}

export interface QuarantineItem {
  id: string;
  productTitle: string;
  errorReason: string;
  rawJson: string;
}
