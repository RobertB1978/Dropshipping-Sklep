import { createClient } from '@supabase/supabase-js';

// NOTE: In a real production app, these should be in .env files.
// For this environment, if they are missing, the dataProvider will gracefully fallback to MOCK data.
const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_ANON_KEY || '';

export const supabase = (supabaseUrl && supabaseKey) 
  ? createClient(supabaseUrl, supabaseKey) 
  : null;

export const isSupabaseConfigured = () => !!supabase;