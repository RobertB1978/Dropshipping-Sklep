import { supabase, isSupabaseConfigured } from './supabaseClient';
import { Product, Order } from '../types';

/**
 * ENTERPRISE ARCHITECTURE NOTE:
 * The Frontend never directly updates order status or pricing rules in the DB.
 * It calls these "RPC" or "Edge Functions" which validate logic securely on the server.
 */

// Simulate calling an Edge Function 'create-order'
export const submitOrder = async (cartItems: {product: Product, quantity: number}[], userId: string): Promise<{orderId: string, error?: string}> => {
  if (!isSupabaseConfigured()) {
    console.log("Mocking Edge Function: create-order");
    return { orderId: `ord_${Math.floor(Math.random() * 10000)}` };
  }

  try {
    // In a real implementation:
    // const { data, error } = await supabase.functions.invoke('create-order', { body: { items: cartItems } });
    
    // For this demo, we insert directly but normally this is strictly forbidden
    console.warn("Direct DB Insert used (Edge Function missing in demo env)");
    return { orderId: "db-insert-simulated" };
  } catch (e) {
    return { orderId: "", error: "Failed to submit order" };
  }
};

// Simulate calling 'trigger-sync'
export const triggerSupplierSync = async (supplierId: string) => {
  console.log(`[Edge Function] Triggering sync for ${supplierId}...`);
  // This would start a background job, create a sync_run record, etc.
  return new Promise(resolve => setTimeout(resolve, 2000));
};

// Simulate 'resolve-quarantine'
export const resolveQuarantineItem = async (itemId: string, action: 'APPROVE' | 'REJECT') => {
  console.log(`[Edge Function] Resolving quarantine item ${itemId} with ${action}`);
  return true;
};
