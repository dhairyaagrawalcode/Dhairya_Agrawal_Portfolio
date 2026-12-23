/**
 * Supabase Client (`lib/supabase.ts`)
 * Initializes the shared Supabase client using public environment variables
 * defined in `.env` so both Server Components (reads) and Client Components
 * (contact form submissions) can query Postgres securely under RLS policies.
 */
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Fail fast during build/startup if required Supabase credentials are missing
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Missing Supabase URL or Anon Key environment variables inside .env.local",
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
