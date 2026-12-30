"use client";
import { useCallback, useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { SITE } from "../../lib/site";

const EMPTY = { title: "", category: "", itinerary: "", price: "", emoji: "🚐", duration: "", description: "", price_note: "", sort_order: 0, active: true, image_url: "" };

export default function Packages() {
  const [rows, setRows] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [km, setKm] = useState("");
  const kmN = Number(km) || 0;
  const rupees = (n) => "₹" + (Math.round(n / 50) * 50).toLocaleString("en-IN");

  const load = useCallback(async () => {
    const { data, error } = await supabase.from("packages").select("*").order("sort_order").order("created_at");
    if (error) setMsg("Could not load packages: " + error.message); else setRows(data);
  }, []);
  useEffect(() => { load(); }, [load]);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  async function save(e) {
    e.preventDefault();
    setBusy(true); setMsg("");
    let image_url = form.image_url || null;
    if (file) {
      const path = `${Date.now()}-${file.name.replace(/[^\w.-]/g, "_")}`;
      const { error: ue } = await supabase.storage.from("package-images").upload(path, file);
      if (ue) { setMsg("Image upload failed: " + ue.message); setBusy(false); return; }
      image_url = supabase.storage.from("package-images").getPublicUrl(path).data.publicUrl;
    }
    const row = {
      title: form.title.trim(), category: form.category.trim() || null, itinerary: form.itinerary.trim() || null, price: form.price === "" || form.price == null ? null : Number(form.price), emoji: form.emoji || "🚐", duration: form.duration || null, description: form.description || null,
      price_note: form.price_note || null, sort_order: Number(form.sort_order) || 0, active: form.active, image_url,
    };
    const { error } = form.id ? await supabase.from("packages").update(row).eq("id", form.id) : await supabase.from("packages").insert(row);
    setBusy(false);
    if (error) return setMsg("Could not save: " + error.message);
    setForm(EMPTY); setFile(null); e.target.reset(); setMsg("✅ Saved. It appears on the website within about a minute."); load();
  }

  async function remove(p) {
    if (!confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    const { error } = await supabase.from("packages").delete().eq("id", p.id);
    if (error) alert(error.message); else load();
  }

  return (
    <>
      <form className="form" onSubmit={save}>
        <h3>{form.id ? "Edit package" : "Add a package"}</h3>
        <div className="two">
          <label>Category (groups cards under a heading)<input list="pkg-cats" value={form.category} onChange={set("category")} placeholder="e.g. Pilgrimage Yatra" /></label>
          <datalist id="pkg-cats"><option value="Pilgrimage Yatra" /><option value="Weekend Getaways" /><option value="Family Tours" /><option value="Outstation Cab" /></datalist>
        </div>
        <div className="two">
          <label>Title<input value={form.title} onChange={set("title")} required placeholder="e.g. Pandharpur Darshan" /></label>
          <label>Duration<input value={form.duration} onChange={set("duration")} placeholder="e.g. 1 Day" /></label>
        </div>
        <label>Description<textarea rows="3" value={form.description} onChange={set("description")} /></label>
        <label>Itinerary (opens when visitors click "View itinerary"). Start each day with "Day 1 - Title", then lines starting with Morning:, Afternoon: or Evening:. Optional picture: "Photo: https://..."<textarea rows="9" value={form.itinerary} onChange={set("itinerary")} placeholder={"Day 1 - Pandharpur Darshan\nMorning: Pickup and drive to Pandharpur\nMorning: Darshan at Vitthal Rukmini Temple\nAfternoon: Pundalik Temple\nEvening: Return journey"} /></label>
        <div className="two">
          <label>Fixed price in ₹ (shown on the card as "₹8,000 only")<input type="number" min="0" value={form.price} onChange={set("price")} placeholder="e.g. 8000" /></label>
          <label>Price note (optional)<input value={form.price_note} onChange={set("price_note")} placeholder="e.g. Toll extra · food & stay not included" /></label>
        </div>
        <div className="adm-meta" style={{ background: "var(--soft)", borderRadius: 12, padding: "10px 14px" }}>
          <label style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", fontSize: ".85rem" }}>Price helper: total km of the trip (going + return + local) <input type="number" min="0" value={km} onChange={(e) => setKm(e.target.value)} style={{ width: 110, padding: 8, borderRadius: 10, border: "1px solid var(--line)" }} /></label>
          {kmN > 0 && <p style={{ margin: "6px 0 0" }}>At {SITE.rate}: <b>{rupees(kmN * SITE.rateMin)} – {rupees(kmN * SITE.rateMax)}</b> (before toll, food and stay). Type the final price you want in the Fixed price box above.</p>}
        </div>
        <div className="two">
          <label>Photo{form.image_url && " (current photo kept unless you choose a new one)"}<input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0] || null)} /></label>
          <label>Order (smaller shows first)<input type="number" value={form.sort_order} onChange={set("sort_order")} /></label>
        </div>
        <label style={{ display: "flex", gap: 8, alignItems: "center" }}><input type="checkbox" checked={form.active} onChange={set("active")} style={{ width: "auto" }} /> Show on website</label>
        {msg && <p>{msg}</p>}
        <div className="adm-row">
          <button className="btn btn-y" disabled={busy}>{busy ? "Saving..." : form.id ? "Save changes" : "Add package"}</button>
          {form.id && <button type="button" className="btn btn-o adm-btn" onClick={() => { setForm(EMPTY); setFile(null); }} style={{ color: "var(--text)", borderColor: "var(--line)" }}>Cancel</button>}
        </div>
      </form>

      <div className="adm-list" style={{ marginTop: 28 }}>
        {!rows ? <p>Loading...</p> : !rows.length ? <p style={{ color: "var(--muted)" }}>No packages yet. Add your first one above.</p> : rows.map((p) => (
          <div className="adm-card" key={p.id}>
            <div className="adm-row"><b>{p.emoji} {p.title}</b><span className="badge-s" style={{ background: p.active ? "#1f9d55" : "#999" }}>{p.active ? "visible" : "hidden"}</span></div>
            <p className="adm-meta">{[p.category, p.duration, p.price != null ? "₹" + Number(p.price).toLocaleString("en-IN") : null, p.price_note].filter(Boolean).join(" · ")}</p>
            <div className="adm-row" style={{ marginTop: 8 }}>
              <button className="btn btn-y adm-btn" onClick={() => { setForm({ ...EMPTY, ...p, category: p.category || "", itinerary: p.itinerary || "", price: p.price ?? "", description: p.description || "", duration: p.duration || "", price_note: p.price_note || "", image_url: p.image_url || "" }); setFile(null); scrollTo({ top: 0, behavior: "smooth" }); }}>Edit</button>
              <button className="btn adm-btn" style={{ background: "#d33", color: "#fff" }} onClick={() => remove(p)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
