import { supabase } from "./supabase";

export async function getReviews(limit = 6) {
  if (!supabase) return [];
  const { data, error } = await supabase.from("reviews").select("*").eq("approved", true).order("created_at", { ascending: false }).limit(limit);
  return error ? [] : data || [];
}

export const photoUrl = (path) => `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/review-photos/${path}`;
