import { supabase } from "./supabase";

export async function getPackages() {
  if (!supabase) return [];
  const { data, error } = await supabase.from("packages").select("*").eq("active", true).order("sort_order");
  return error ? [] : data || [];
}

export async function getPackage(id) {
  if (!supabase || !/^[0-9a-f-]{36}$/i.test(String(id))) return null;
  const { data, error } = await supabase.from("packages").select("*").eq("id", id).eq("active", true).maybeSingle();
  return error ? null : data;
}
