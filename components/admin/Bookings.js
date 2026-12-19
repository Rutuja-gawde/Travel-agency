"use client";
import { useCallback, useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { SITE } from "../../lib/site";

const STATUSES = ["pending", "confirmed", "advance_paid", "completed", "cancelled"];
const COLOR = { pending: "#e0a800", confirmed: "#2b7de9", advance_paid: "#7a4fd6", completed: "#1f9d55", cancelled: "#999" };

export default function Bookings() {
  const [rows, setRows] = useState(null);
  const [filter, setFilter] = useState("all");
  const [err, setErr] = useState("");
  const [adv, setAdv] = useState({});

  const load = useCallback(async () => {
    const { data, error } = await supabase.from("bookings").select("*").order("created_at", { ascending: false });
    if (error) setErr("Could not load bookings. Is this email added to the admins table? (" + error.message + ")");
    else { setErr(""); setRows(data); }
  }, []);
  useEffect(() => { load(); }, [load]);

  async function setStatus(id, status) {
    const { error } = await supabase.from("bookings").update({ status }).eq("id", id);
    if (error) alert("Could not update: " + error.message); else load();
  }

  async function saveAdvance(id, val) {
    const n = Number.parseInt(val, 10);
    const { error } = await supabase.from("bookings").update({ advance_amount: Number.isFinite(n) && n > 0 ? n : null }).eq("id", id);
    if (error) alert("Could not save advance: " + error.message);
  }

  async function makeLink(id) {
    const { error } = await supabase.from("bookings").update({ review_token: crypto.randomUUID() }).eq("id", id);
    if (error) alert("Could not create link: " + error.message); else load();
  }

  if (err) return <p style={{ color: "#d33" }}>{err}</p>;
  if (!rows) return <p>Loading...</p>;
  const shown = filter === "all" ? rows : rows.filter((r) => r.status === filter);

  return (
    <>
      <div className="tabs sm">
        {["all", ...STATUSES].map((s) => <button key={s} className={filter === s ? "on" : ""} onClick={() => setFilter(s)}>{s.replace("_", " ")}</button>)}
        <button onClick={load}>↻ Refresh</button>
      </div>
      {!shown.length && <p style={{ color: "var(--muted)" }}>No booking requests here yet.</p>}
      <div className="adm-list">
        {shown.map((b) => {
          const digits = b.phone.replace(/\D/g, "");
          const num = digits.length === 10 ? "91" + digits : digits;
          const msg = `Hello ${b.customer_name}, this is Vaidahi Tours & Travels regarding your booking request${b.package_title ? " for " + b.package_title : ""}.`;
          return (
            <div className="adm-card" key={b.id}>
              <div className="adm-row">
                <b>{b.customer_name}</b>
                <span className="badge-s" style={{ background: COLOR[b.status] || "#999" }}>{b.status.replace("_", " ")}</span>
              </div>
              <p className="adm-meta">{new Date(b.created_at).toLocaleString("en-IN")}</p>
              <p>📞 {b.phone}{b.email ? ` · ✉️ ${b.email}` : ""}</p>
              <p>🧳 {b.package_title || "Custom trip"}{b.travel_date ? ` · 📅 ${b.travel_date}` : ""}{b.travellers ? ` · 👥 ${b.travellers}` : ""}</p>
              {b.pickup && <p>📍 Pickup: {b.pickup}</p>}
              {b.notes && <p>📝 {b.notes}</p>}
              {["confirmed", "advance_paid"].includes(b.status) && (() => {
                const amt = adv[b.id] ?? b.advance_amount ?? "";
                const pay = `Hello ${b.customer_name}, ${SITE.owner} has confirmed your trip${b.package_title ? " (" + b.package_title + ")" : ""}.\nPlease pay the advance of Rs. ${amt} by UPI to: ${SITE.upiId}\nAfter paying, please send the payment screenshot here. Thank you!`;
                return (
                  <div className="adm-row" style={{ marginTop: 10, justifyContent: "flex-start" }}>
                    <label style={{ fontSize: ".85rem" }}>Advance ₹ <input type="number" min="1" style={{ width: 110, padding: 8, borderRadius: 10, border: "1px solid var(--line)", background: "var(--bg)", color: "var(--text)" }}
                      value={amt} onChange={(e) => setAdv({ ...adv, [b.id]: e.target.value })} onBlur={(e) => saveAdvance(b.id, e.target.value)} /></label>
                    {!SITE.upiId ? <span style={{ color: "#d33", fontSize: ".8rem" }}>Add your UPI ID in lib/site.js to send payment details</span>
                      : amt ? <a className="btn btn-y adm-btn" href={`https://wa.me/${num}?text=${encodeURIComponent(pay)}`} target="_blank" rel="noopener noreferrer">💸 Send UPI payment details</a> : null}
                  </div>
                );
              })()}
              {b.status === "completed" && (
                <div className="adm-row" style={{ marginTop: 10, justifyContent: "flex-start" }}>
                  {!b.review_token
                    ? <button className="btn btn-y adm-btn" onClick={() => makeLink(b.id)}>⭐ Create review link</button>
                    : <a className="btn btn-y adm-btn" target="_blank" rel="noopener noreferrer"
                        href={`https://wa.me/${num}?text=${encodeURIComponent(`Hello ${b.customer_name}, thank you for travelling with ${SITE.name}! We would love your feedback. Please leave a short review here: ${SITE.url}/review/${b.review_token}`)}`}>⭐ Send review link on WhatsApp</a>}
                </div>
              )}
              <div className="adm-row" style={{ marginTop: 10 }}>
                <select value={b.status} onChange={(e) => setStatus(b.id, e.target.value)}>
                  {STATUSES.map((s) => <option key={s} value={s}>{s.replace("_", " ")}</option>)}
                </select>
                <a className="btn btn-y adm-btn" href={`https://wa.me/${num}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener noreferrer">💬 WhatsApp</a>
                <a className="btn btn-o adm-btn" href={`tel:${b.phone}`}>Call</a>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
