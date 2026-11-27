// This file creates ONE Supabase connection that the whole website shares.
import { createClient } from '@supabase/supabase-js'

// Vite reads these two values from the file .env.local
export const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
export const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

// If a value is missing, stop early with a clear message
if (!supabaseUrl || !supabaseKey) {
  throw new Error('Supabase settings are missing. Check your .env.local file.')
}

export const supabase = createClient(supabaseUrl, supabaseKey)