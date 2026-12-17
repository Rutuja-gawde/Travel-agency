"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "../../../lib/supabase";

// Shrinks a phone photo to max 1280px JPEG so uploads are fast and storage stays small
async function shrink(file) {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, 1280 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise((res) => c.toBlob(res, "image/jpeg", 0.8));
}

export default function ReviewPage() {
  const { token } = useParams();
  const [info, setInfo] = useState(undefined); // undefined = loading, null = invalid link
  const [stars, setStars] = useState(0);
  const [files, setFiles] = useState([]);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    if (!supabase) return setInfo(null);
    supabase.rpc("review_info", { t: token }).then(({ data, error }) => setInfo(error || !data?.length ? null : data[0]));
  }, [token]);

  async function submit(e) {
    e.preventDefault();
    if (!stars) return setErr("Please choose a star rating.");
    setBusy(true); setErr("");
    const text = new FormData(e.target).get("comment");
    const paths = [];
    try {
      for (const f of files.slice(0, 3)) {
        const blob = await shrink(f);
        const path = `${token}/${crypto.randomUUID()}.jpg`;
        const { error } = await supabase.storage.from("review-photos").upload(path, blob, { contentType: "image/jpeg" });
        if (error) throw error;
        paths.push(path);
      }
    } catch {
      setBusy(false);
      return setErr("A photo could not be uploaded. Try smaller or fewer photos, or send the review without photos.");
    }
    const { data, error } = await supabase.rpc("submit_review", { t: token, stars, txt: text, pics: paths });
    setBusy(false);
    if (error || !data) return setErr("Could not save your review. Please write at least a few words and try again.");
    setDone(true);
  }

  return (
    <>
      <section className="page-hero"><div className="wrap"><h1>Leave a <span>review</span></h1><p>Your honest feedback helps other travellers.</p></div></section>
      <section className="alt"><div className="wrap" style={{ maxWidth: 620 }}>
        {info === undefined ? <p>Loading...</p>
          : info === null ? <div className="form"><h3>Link not valid</h3><p>This review link is not valid or the trip is not marked completed yet. Please contact us on WhatsApp.</p></div>
          : info.already || done ? <div className="form"><h3>✅ Thank you!</h3><p>Your review has been received. It will appear on the website after the owner approves it.</p></div>
          : (
            <form className="form" onSubmit={submit}>
              <h3>Hi {info.customer_name.split(" ")[0]}, how was your trip{info.package_title ? ` (${info.package_title})` : ""}?</h3>
              <div className="starpick" role="radiogroup" aria-label="Rating">
                {[1, 2, 3, 4, 5].map((n) => <button type="button" key={n} className={n <= stars ? "on" : ""} onClick={() => setStars(n)} aria-label={`${n} star${n > 1 ? "s" : ""}`}>★</button>)}
              </div>
              <label>Your review<textarea name="comment" rows="5" required minLength={5} maxLength={800} placeholder="Tell us about your experience" /></label>
              <label>Photos from your trip (optional, up to 3)
                <input type="file" accept="image/*" multiple onChange={(e) => setFiles(Array.from(e.target.files).slice(0, 3))} />
              </label>
              {files.length > 0 && <p style={{ fontSize: ".8rem", color: "var(--muted)" }}>{files.length} photo{files.length > 1 ? "s" : ""} selected. Only share photos you are happy to show publicly.</p>}
              {err && <p style={{ color: "#d33" }}>{err}</p>}
              <button className="btn btn-y" disabled={busy}>{busy ? "Sending..." : "Submit review"}</button>
            </form>
          )}
      </div></section>
    </>
  );
}
