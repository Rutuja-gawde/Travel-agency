"use client";
import { useCallback, useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { photoUrl } from "../../lib/reviews";

export default function Reviews() {
  const [rows, setRows] = useState(null);
  const [err, setErr] = useState("");
  const load = useCallback(async () => {
    const { data, error } = await supabase.from("reviews").select("*").order("approved").order("created_at", { ascending: false });
    if (error) setErr(error.message); else setRows(data);
  }, []);
  useEffect(() => { load(); }, [load]);

  async function setApproved(id, approved) {
    const { error } = await supabase.from("reviews").update({ approved }).eq("id", id);
    if (error) alert(error.message); else load();
  }
  async function remove(r) {
    if (!confirm("Delete this review and its photos?")) return;
    if (r.photos?.length) await supabase.storage.from("review-photos").remove(r.photos);
    const { error } = await supabase.from("reviews").delete().eq("id", r.id);
    if (error) alert(error.message); else load();
  }

  if (err) return <p style={{ color: "#d33" }}>Could not load reviews: {err}</p>;
  if (!rows) return <p>Loading...</p>;
  if (!rows.length) return <p style={{ color: "var(--muted)" }}>No reviews yet. After a trip, mark the booking completed and send the customer a review link from the Bookings tab.</p>;
  return (
    <div className="adm-list">
      {rows.map((r) => (
        <div className="adm-card" key={r.id}>
          <div className="adm-row"><b>{r.customer_name} · <span className="stars">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</span></b>
            <span className="badge-s" style={{ background: r.approved ? "#1f9d55" : "#e0a800" }}>{r.approved ? "published" : "waiting for approval"}</span></div>
          <p className="adm-meta">{r.trip || "Trip"} · {new Date(r.created_at).toLocaleDateString("en-IN")}</p>
          <p>{r.comment}</p>
          {r.photos?.length > 0 && <div className="rev-photos">{r.photos.map((p) => <a key={p} href={photoUrl(p)} target="_blank" rel="noopener noreferrer"><img src={photoUrl(p)} alt="Trip photo" /></a>)}</div>}
          <div className="adm-row" style={{ marginTop: 10, justifyContent: "flex-start" }}>
            {r.approved
              ? <button className="btn btn-o adm-btn" style={{ color: "var(--text)", borderColor: "var(--line)" }} onClick={() => setApproved(r.id, false)}>Hide</button>
              : <button className="btn btn-y adm-btn" onClick={() => setApproved(r.id, true)}>✔ Approve and publish</button>}
            <button className="btn adm-btn" style={{ background: "#d33", color: "#fff" }} onClick={() => remove(r)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
