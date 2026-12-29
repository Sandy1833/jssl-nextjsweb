import { createClient } from "@supabase/supabase-js";

/**
 * Lazily creates a server-only Supabase admin client using the service role key.
 * Returns null if SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is not configured.
 */
export function getSupabaseAdmin() {
  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    return null;
  }

  return createClient(url, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
