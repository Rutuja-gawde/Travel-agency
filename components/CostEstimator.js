"use client";
import { useState } from "react";
import { SITE } from "../lib/site";

const inr = (n) => "₹" + (Math.round(n / 50) * 50).toLocaleString("en-IN");

export default function CostEstimator() {
  const [oneWay, setOneWay] = useState("");
  const [local, setLocal] = useState("");
  const d = Number(oneWay), l = Number(local) || 0;
  const km = d > 0 ? (SITE.roundTrip ? d * 2 : d) + l : 0;
  return (
    <div className="est form">
      <h3>Estimate your trip cost</h3>
      <p className="est-sub">Enter the distance from your pickup place to the destination.</p>
      <div className="two">
        <label>One-way distance (km)<input type="number" inputMode="numeric" min="0" value={oneWay} onChange={(e) => setOneWay(e.target.value)} placeholder="e.g. 210" /></label>
        <label>Local sightseeing (km, optional)<input type="number" inputMode="numeric" min="0" value={local} onChange={(e) => setLocal(e.target.value)} placeholder="e.g. 30" /></label>
      </div>
      {km > 0 && (
        <div className="est-out">
          <b>Approx. {inr(km * SITE.rateMin)} – {inr(km * SITE.rateMax)}</b>
          <span>{km} km{SITE.roundTrip ? " (return journey counted)" : ""} × {SITE.rate}</span>
        </div>
      )}
      <p className="est-note">Toll charges are extra, as per actual. Food and stay are not included. This is only an estimate; {SITE.owner} confirms the final amount.</p>
    </div>
  );
}
