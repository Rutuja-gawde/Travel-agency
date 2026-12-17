import { NextResponse } from "next/server";
import { supabase } from "../../../lib/supabase";

const clean = (v, n) => String(v ?? "").trim().slice(0, n);

export async function POST(req) {
  let b;
  try { b = await req.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }

  if (b.website) return NextResponse.json({ ok: true }); // hidden spam-trap field was filled by a bot

  const name = clean(b.name, 100);
  const phone = clean(b.phone, 20).replace(/[^\d+]/g, "");
  if (!name || phone.replace(/\D/g, "").length < 10)
    return NextResponse.json({ error: "Please enter your name and a valid phone number." }, { status: 400 });
  if (!supabase)
    return NextResponse.json({ error: "Online booking is not set up yet. Please contact us on WhatsApp." }, { status: 503 });

  const date = /^\d{4}-\d{2}-\d{2}$/.test(b.date || "") ? b.date : null;
  const travellers = Number.parseInt(b.travellers, 10);
  const { error } = await supabase.from("bookings").insert({
    customer_name: name, phone, email: clean(b.email, 120) || null, package_title: clean(b.package, 120) || null,
    pickup: clean(b.pickup, 200) || null, travel_date: date,
    travellers: Number.isFinite(travellers) && travellers > 0 ? Math.min(travellers, 100) : null,
    notes: clean(b.notes, 1000) || null,
  });
  if (error) return NextResponse.json({ error: "Could not save your request. Please try again or use WhatsApp." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
