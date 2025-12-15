import { supabase, isSupabaseConfigured } from './supabaseClient';
import { MOCK_PRODUCTS, MOCK_SUPPLIERS, MOCK_ORDERS } from '../constants';
import { Product, Supplier, Order, AvailabilityStatus, Currency, OrderStatus, AuditLogEntry, SyncRun, QuarantineItem } from '../types';

// --- MAPPERS ---
const mapProductFromDB = (row: any): Product => ({
  id: row.id,
  title: row.title,
  description: row.description || '',
  category: row.category || 'Uncategorized',
  baseCost: Number(row.base_cost) || 0,
  price: Number(row.price) || 0,
  currency: (row.currency as Currency) || Currency.USD,
  images: row.images || [],
  supplierId: row.supplier_id,
  availability: (row.availability as AvailabilityStatus) || AvailabilityStatus.OUT_OF_STOCK,
  tags: row.tags || [],
  inventoryCount: row.inventory_count || 0
});

// --- CORE FETCHING ---

export const fetchProducts = async (): Promise<Product[]> => {
  if (!isSupabaseConfigured()) return Promise.resolve(MOCK_PRODUCTS);
  const { data, error } = await supabase!.from('products').select('*');
  return error ? MOCK_PRODUCTS : data.map(mapProductFromDB);
};

export const fetchSuppliers = async (): Promise<Supplier[]> => {
  if (!isSupabaseConfigured()) return Promise.resolve(MOCK_SUPPLIERS);
  const { data, error } = await supabase!.from('suppliers').select('*');
  return error ? MOCK_SUPPLIERS : data.map((row: any) => ({
    id: row.id,
    name: row.name,
    reliabilityScore: row.reliability_score,
    apiStatus: row.status,
    lastSync: row.created_at // Simplified
  }));
};

export const fetchOrders = async (): Promise<Order[]> => {
  if (!isSupabaseConfigured()) return Promise.resolve(MOCK_ORDERS);
  const { data, error } = await supabase!.from('orders').select('*').order('created_at', { ascending: false });
  // Note: Fetching items requires a join, simplified here
  return error ? MOCK_ORDERS : data.map((row: any) => ({
    id: row.id,
    customerId: row.user_id || 'guest',
    items: [], 
    total: Number(row.total_amount),
    status: row.status,
    createdAt: row.created_at,
    paymentMethod: 'STRIPE'
  }));
};

export const updateProductDescriptionInDb = async (id: string, newDescription: string): Promise<boolean> => {
  if (!isSupabaseConfigured()) return true;
  const { error } = await supabase!.from('products').update({ description: newDescription }).eq('id', id);
  return !error;
};

// --- ENTERPRISE DATA FETCHING (MOCKED IF NO DB) ---

export const fetchAuditLogs = async (): Promise<AuditLogEntry[]> => {
  if (!isSupabaseConfigured()) {
    return [
      { id: 'aud_1', tableName: 'products', action: 'UPDATE', recordId: 'prod_01', performedBy: 'admin', createdAt: '2023-10-27T10:00:00Z', details: 'Changed Price: 349.99 -> 359.99' },
      { id: 'aud_2', tableName: 'orders', action: 'UPDATE', recordId: 'ord_9921', performedBy: 'system', createdAt: '2023-10-27T09:45:00Z', details: 'Status: PAID -> SENT_TO_SUPPLIER' },
      { id: 'aud_3', tableName: 'suppliers', action: 'UPDATE', recordId: 'sup_01', performedBy: 'cron', createdAt: '2023-10-27T09:00:00Z', details: 'Sync Completed' },
    ];
  }
  const { data, error } = await supabase!.from('audit_logs').select('*').order('created_at', { ascending: false }).limit(50);
  if (error) return [];
  return data.map((row: any) => ({
    id: row.id,
    tableName: row.table_name,
    action: row.action,
    recordId: row.record_id,
    performedBy: row.performed_by || 'system',
    createdAt: row.created_at,
    details: 'Details hidden in summary'
  }));
};

export const fetchSyncRuns = async (): Promise<SyncRun[]> => {
    // Mock Data for Sync Visualization
    return [
        { id: 'run_1', supplierId: 'sup_01', status: 'COMPLETED', itemsProcessed: 1420, itemsFailed: 2, startedAt: '2023-10-27T08:00:00Z' },
        { id: 'run_2', supplierId: 'sup_02', status: 'RUNNING', itemsProcessed: 500, itemsFailed: 0, startedAt: '2023-10-27T10:30:00Z' },
        { id: 'run_3', supplierId: 'sup_03', status: 'FAILED', itemsProcessed: 10, itemsFailed: 140, startedAt: '2023-10-26T22:00:00Z' },
    ];
};

export const fetchQuarantineItems = async (): Promise<QuarantineItem[]> => {
    // Mock Data for Quarantine
    return [
        { id: 'q_1', productTitle: 'Gaming Mouse X1', errorReason: 'Price is 0 or negative', rawJson: '{"sku":"GM-X1", "price": -10}' },
        { id: 'q_2', productTitle: 'Unknown Item', errorReason: 'Missing required field: category', rawJson: '{"sku":"UNK-99"}' },
    ];
};
