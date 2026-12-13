import 'server-only';

import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/types/database';

/**
 * Service-role client. Bypasses row-level security entirely.
 *
 * The `server-only` import above makes importing this from a client component
 * a build error rather than a runtime key leak. Use it only where RLS must be
 * bypassed on purpose:
 *
 *   - the Paystack webhook (no user session exists)
 *   - admin operations that span users
 *   - seeding
 *
 * Never reach for it just because a query is awkward under RLS — that usually
 * means the policy needs fixing.
 */
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error(
      'Supabase admin client requires NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY'
    );
  }

  return createSupabaseClient<Database>(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
