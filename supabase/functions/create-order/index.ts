// @ts-ignore
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
// @ts-ignore
import { createClient } from "https://esm.sh/@supabase/supabase-js@2"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req: any) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const supabase = createClient(
      // @ts-ignore
      Deno.env.get('SUPABASE_URL') ?? '',
      // @ts-ignore
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    const { items, userId, idempotencyKey } = await req.json()

    // 1. IDEMPOTENCY CHECK
    const { data: existingOrder } = await supabase
      .from('orders')
      .select('id')
      .eq('idempotency_key', idempotencyKey)
      .single()

    if (existingOrder) {
      return new Response(
        JSON.stringify({ orderId: existingOrder.id, message: "Order already exists" }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
      )
    }

    // 2. SERVER-SIDE PRICE CALCULATION & STOCK CHECK
    // Never trust the price sent from the frontend!
    let totalAmount = 0
    const verifiedItems = []

    for (const item of items) {
      const { data: product, error } = await supabase
        .from('products')
        .select('price, base_cost, title, inventory_count')
        .eq('id', item.productId)
        .single()

      if (error || !product) {
        throw new Error(`Product ${item.productId} not found`)
      }

      if (product.inventory_count < item.quantity) {
        throw new Error(`Insufficient stock for ${product.title}`)
      }

      totalAmount += product.price * item.quantity
      verifiedItems.push({
        product_id: item.productId,
        quantity: item.quantity,
        price_at_purchase: product.price,
        cost_at_purchase: product.base_cost,
        product_name_snapshot: product.title
      })
    }

    // 3. DATABASE TRANSACTION (Simulated via sequential operations for Supabase JS)
    
    // A. Create Order
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        user_id: userId,
        status: 'CREATED',
        total_amount: totalAmount,
        idempotency_key: idempotencyKey
      })
      .select()
      .single()

    if (orderError) throw orderError

    // B. Insert Items
    const orderItemsPayload = verifiedItems.map(item => ({
      order_id: order.id,
      ...item
    }))

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItemsPayload)

    if (itemsError) throw itemsError

    // C. Decrement Stock (Atomic Update)
    for (const item of verifiedItems) {
      await supabase.rpc('decrement_stock', { 
        row_id: item.product_id, 
        quantity: item.quantity 
      })
    }

    // 4. MOCK PAYMENT INTENT CREATION (Stripe would go here)
    const clientSecret = `pi_mock_${Math.random().toString(36).substring(7)}_secret_${Math.random().toString(36).substring(7)}`

    return new Response(
      JSON.stringify({ 
        orderId: order.id, 
        clientSecret: clientSecret,
        total: totalAmount 
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
    )

  } catch (error: any) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
    )
  }
})
