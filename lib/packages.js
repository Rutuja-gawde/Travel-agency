import { supabase } from "./supabase";

export async function getPackages() {
  if (!supabase) return [];
  const { data, error } = await supabase.from("packages").select("*").eq("active", true).order("sort_order");
  return error ? [] : data || [];
}
