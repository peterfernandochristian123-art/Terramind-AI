import { createBrowserClient } from "@supabase/ssr";
import { getSupabaseConfig } from "./config";

/** Create a Supabase client for use in Client Components. */
export function createClient() {
  const { url, key } = getSupabaseConfig();
  return createBrowserClient(url, key);
}
