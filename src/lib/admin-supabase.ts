import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * PLACEHOLDER Supabase connection for the hidden /admin console.
 *
 * Connect your own Supabase project by setting these env vars in a .env file:
 *   VITE_ADMIN_SUPABASE_URL=https://<your-project>.supabase.co
 *   VITE_ADMIN_SUPABASE_ANON_KEY=<your anon/publishable key>
 *
 * Until they're set, `adminSupabase` is null: the login screen still renders,
 * it just can't sign anyone in. Nothing else on the site depends on this.
 */
const url = import.meta.env.VITE_ADMIN_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_ADMIN_SUPABASE_ANON_KEY as string | undefined;

export const isAdminSupabaseConfigured = Boolean(url && anonKey);

let client: SupabaseClient | null = null;
if (isAdminSupabaseConfigured) {
  try {
    client = createClient(url!, anonKey!, {
      auth: { persistSession: true, autoRefreshToken: true },
    });
  } catch (error) {
    console.error("Admin Supabase client failed to initialize", error);
    client = null;
  }
}

export const adminSupabase = client;