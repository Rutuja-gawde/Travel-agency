import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// null until you add the keys in .env.local - the site still works with placeholders
export const supabase = url && key ? createClient(url, key) : null;
