// lib/supabase.js
// Initializes and exports the Supabase client used across API routes.
// Both env vars are prefixed NEXT_PUBLIC_ so they are available on the
// client side too (needed if you ever query Supabase directly from a
// Client Component instead of through an API route).

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
