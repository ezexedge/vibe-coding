// lib/supabaseClient.ts
import { createClient } from "@supabase/supabase-js";

// Provide fallback values for local development to avoid runtime errors when env vars are missing.
// Provide fallback values for local development to avoid runtime errors when env vars are missing.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || "";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
