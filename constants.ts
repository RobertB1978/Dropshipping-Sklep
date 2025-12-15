import { Product, Supplier, AvailabilityStatus, Currency, Order, OrderStatus } from './types';

export const MOCK_SUPPLIERS: Supplier[] = [
  { id: 'sup_01', name: 'Global Tech Source', reliabilityScore: 98, apiStatus: 'ONLINE', lastSync: '2 mins ago' },
  { id: 'sup_02', name: 'EuroFashion Drop', reliabilityScore: 92, apiStatus: 'ONLINE', lastSync: '5 mins ago' },
  { id: 'sup_03', name: 'HomeDecor Direct', reliabilityScore: 85, apiStatus: 'DEGRADED', lastSync: '1 hour ago' },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod_01',
    title: 'ErgoChair Pro Ultra',
    description: 'The ultimate in ergonomic comfort. Designed for 12+ hour sessions.',
    category: 'Office',
    baseCost: 150.00,
    price: 349.99,
    compareAtPrice: 499.99,
    currency: Currency.USD,
    images: ['https://picsum.photos/400/400?random=1'],
    supplierId: 'sup_01',
    availability: AvailabilityStatus.IN_STOCK,
    tags: ['ergonomic', 'office', 'premium'],
    inventoryCount: 150
  },
  {
    id: 'prod_02',
    title: 'Smart Home Hub V2',
    description: 'Control your entire home with a single touch. Matter compatible.',
    category: 'Electronics',
    baseCost: 45.00,
    price: 129.00,
    currency: Currency.USD,
    images: ['https://picsum.photos/400/400?random=2'],
    supplierId: 'sup_01',
    availability: AvailabilityStatus.LOW_STOCK,
    tags: ['smart home', 'tech'],
    inventoryCount: 12
  },
  {
    id: 'prod_03',
    title: 'Minimalist Oak Desk',
    description: 'Solid oak wood desk with integrated cable management.',
    category: 'Furniture',
    baseCost: 200.00,
    price: 450.00,
    currency: Currency.USD,
    images: ['https://picsum.photos/400/400?random=3'],
    supplierId: 'sup_03',
    availability: AvailabilityStatus.IN_STOCK,
    tags: ['wood', 'minimalist'],
    inventoryCount: 45
  }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ord_9921',
    customerId: 'cust_01',
    items: [{ productId: 'prod_01', productName: 'ErgoChair Pro Ultra', quantity: 1, priceAtPurchase: 349.99 }],
    total: 349.99,
    status: OrderStatus.SHIPPED,
    createdAt: '2023-10-25T14:00:00Z',
    paymentMethod: 'STRIPE',
    trackingNumber: 'TRK992811'
  },
  {
    id: 'ord_9922',
    customerId: 'cust_05',
    items: [{ productId: 'prod_02', productName: 'Smart Home Hub V2', quantity: 2, priceAtPurchase: 129.00 }],
    total: 258.00,
    status: OrderStatus.SENT_TO_SUPPLIER,
    createdAt: '2023-10-26T09:30:00Z',
    paymentMethod: 'PAYPAL'
  },
  {
    id: 'ord_9923',
    customerId: 'cust_12',
    items: [{ productId: 'prod_03', productName: 'Minimalist Oak Desk', quantity: 1, priceAtPurchase: 450.00 }],
    total: 450.00,
    status: OrderStatus.PAID,
    createdAt: '2023-10-26T10:15:00Z',
    paymentMethod: 'STRIPE'
  }
];