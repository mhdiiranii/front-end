import "server-only";

import { createClient } from "@supabase/supabase-js";
import type { Database } from "../../data/database.types";

type SupabaseEnvName =
  | "NEXT_PUBLIC_SUPABASE_URL"
  | "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY";

function readEnv(name: SupabaseEnvName) {
  const value = process.env[name];

  if (!value) {
    throw new Error(
      `Missing environment variable ${name}. Add it to .env.local (see .env.example).`,
    );
  }

  return value;
}

/**
 * Read-only Supabase client for Server Components and server-side data
 * functions. Uses the publishable key, so RLS decides what can be read.
 */
export function createSupabaseServerClient() {
  return createClient<Database>(
    readEnv("NEXT_PUBLIC_SUPABASE_URL"),
    readEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"),
    {
      auth: {
        autoRefreshToken: false,
        detectSessionInUrl: false,
        persistSession: false,
      },
    },
  );
}
