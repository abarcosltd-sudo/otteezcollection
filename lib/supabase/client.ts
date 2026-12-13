'use client';

import { createBrowserClient } from '@supabase/ssr';
import type { Database } from '@/types/database';

/**
 * Supabase client for client components.
 *
 * Uses the anon key, which is public by design — row-level security is what
 * protects the data, not the secrecy of this key. Anything this client can
 * reach, a visitor with devtools can reach too, so never rely on the UI
 * hiding a query.
 */
export function createClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
