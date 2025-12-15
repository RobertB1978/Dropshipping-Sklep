# DropScale Enterprise - Backend Deployment

This project uses a hybrid architecture. The UI runs in the browser, but the business logic and database schema are designed for Supabase.

## 1. Database Setup
1. Create a new project on [Supabase.com](https://supabase.com).
2. Go to the **SQL Editor**.
3. Copy the content of `supabase/migrations/20240101_init.sql` and run it.
   - This creates tables (Products, Orders, Audit Logs).
   - Enables RLS (Row Level Security).
   - Creates Triggers for auditing.

## 2. Edge Functions (Server-Side Logic)
The `supabase/functions` directory contains the secure backend logic.

1. Install Supabase CLI: `npm install -g supabase`
2. Login: `supabase login`
3. Link project: `supabase link --project-ref <your-project-id>`
4. Deploy functions:
   ```bash
   supabase functions deploy create-order
   supabase functions deploy sync-products
   ```

## 3. Environment Variables
In your frontend `.env.local` or hosting provider:

```
SUPABASE_URL=https://<your-id>.supabase.co
SUPABASE_ANON_KEY=<your-anon-key>
```

In your Supabase Dashboard > Settings > Edge Functions:
- Add `STRIPE_SECRET_KEY` (if implementing real payments).

## 4. Architecture Notes
- **Pricing:** Prices are calculated server-side in `create-order`. The frontend price is just for display.
- **Sync:** The `sync-products` function acts as an Anti-Corruption Layer, quarantining bad data before it hits the `products` table.
