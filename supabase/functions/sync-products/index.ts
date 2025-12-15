// @ts-ignore
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
// @ts-ignore
import { createClient } from "https://esm.sh/@supabase/supabase-js@2"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req: any) => {
  // Only allow admin triggered syncs
  const authHeader = req.headers.get('Authorization')
  // Verify JWT logic would go here...

  const { supplierId } = await req.json()
  
  const supabase = createClient(
    // @ts-ignore
    Deno.env.get('SUPABASE_URL') ?? '',
    // @ts-ignore
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
  )

  // 1. Fetch from External Supplier API (Mocked)
  // In production, this uses fetch('https://api.supplier.com/products')
  const mockExternalData = [
    { sku: 'EXT-001', name: 'Gaming Chair', cost: 120.00, stock: 50 },
    { sku: 'EXT-002', name: 'Broken Item', cost: -50.00, stock: 0 }, // Invalid Price
    { sku: 'EXT-003', name: null, cost: 10.00, stock: 100 } // Missing Name
  ]

  let processed = 0
  let quarantined = 0

  for (const item of mockExternalData) {
    // 2. VALIDATION LAYER (Anti-Corruption)
    const errors = []
    if (item.cost <= 0) errors.push("Invalid Cost")
    if (!item.name) errors.push("Missing Name")

    if (errors.length > 0) {
      // 3. QUARANTINE LOGIC
      await supabase.from('quarantine_items').insert({
        supplier_id: supplierId,
        raw_data: item,
        error_reason: errors.join(', ')
      })
      quarantined++
      continue
    }

    // 4. UPSERT PRODUCT
    // Apply Pricing Rule (e.g., x1.5 margin)
    const retailPrice = item.cost * 1.5

    await supabase.from('products').upsert({
      supplier_sku: item.sku,
      supplier_id: supplierId,
      title: item.name,
      base_cost: item.cost,
      price: retailPrice,
      inventory_count: item.stock,
      availability: item.stock > 0 ? 'IN_STOCK' : 'OUT_OF_STOCK'
    }, { onConflict: 'supplier_sku' })
    
    processed++
  }

  return new Response(
    JSON.stringify({ 
      status: 'completed', 
      processed, 
      quarantined 
    }),
    { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
  )
})
