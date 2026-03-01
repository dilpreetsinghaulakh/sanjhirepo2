import { createClient } from "@supabase/supabase-js";

export default function getClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_KEY;

  if (!supabaseUrl) {
    throw new Error("Missing SUPABASE_URL");
  }

  if (!supabaseKey) {
    throw new Error("Missing SUPABASE_KEY");
  }

  return createClient(supabaseUrl, supabaseKey);
}
