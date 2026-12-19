"use client";
import { useState } from "react";
import { waLink } from "../lib/site";
import Icon from "./Icon";

export default function BookingForm({ packages, selected }) {
  const [state, setState] = useState({ status: "idle", error: "", summary: "" });

  async function submit(e) {
    e.preventDefault();
    setState({ status: "sending", error: "", summary: "" });
    const data = Object.fromEntries(new FormData(e.target));
    try {
      const res = await fetch("/api/booking", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const out = await res.json();
      if (!res.ok) return setState({ status: "error", error: out.error || "Something went wrong.", summary: "" });
      const summary = `Hello Vaidahi Tours & Travels, I just sent a booking request.\nName: ${data.name}\nTrip: ${data.package || "Custom trip"}\nDate: ${data.date || "Not decided"}\nTravellers: ${data.travellers || "-"}`;
      setState({ status: "done", error: "", summary });
    } catch {
      setState({ status: "error", error: "Network problem. Please try again or use WhatsApp.", summary: "" });
    }
  }

  if (state.status === "done")
    return (
      <div className="form">
        <h3><Icon name="check" size={22} /> Request received</h3>
        <p>Thank you! We will review your request and contact you to confirm the details and the advance amount.</p>
        <a className="btn btn-y" href={waLink(state.summary)} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} /> Also send details on WhatsApp</a>
      </div>
    );

  return (
    <form className="form" onSubmit={submit}>
      <h3>Booking request</h3>
      <div className="two">
        <label>Your name<input name="name" required autoComplete="name" /></label>
        <label>Phone number<input name="phone" type="tel" required autoComplete="tel" placeholder="10-digit mobile" /></label>
      </div>
      <div className="two">
        <label>Email (optional)<input name="email" type="email" autoComplete="email" /></label>
        <label>Package
          <input name="package" list="pkgs" defaultValue={selected || ""} placeholder="Choose or type a destination" />
          <datalist id="pkgs">{packages.map((p) => <option key={p.id} value={p.title} />)}</datalist>
        </label>
      </div>
      <div className="two">
        <label>Pickup location<input name="pickup" /></label>
        <label>Travel date<input name="date" type="date" /></label>
      </div>
      <label>Number of travellers<input name="travellers" type="number" min="1" /></label>
      <label>Notes (optional)<textarea name="notes" rows="3" /></label>
      <input name="website" tabIndex="-1" autoComplete="off" style={{ position: "absolute", left: "-9999px" }} aria-hidden="true" />
      {state.error && <p style={{ color: "#d33" }}>{state.error}</p>}
      <button className="btn btn-y" disabled={state.status === "sending"}>{state.status === "sending" ? "Sending..." : "Send Booking Request"}</button>
      <p style={{ fontSize: ".8rem", color: "var(--muted)" }}>This is a request, not a confirmed booking. We will contact you to confirm.</p>
    </form>
  );
}
