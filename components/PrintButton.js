"use client";
export default function PrintButton() {
  return <button type="button" className="btn adm-btn print-btn" onClick={() => window.print()} style={{ border: "2px solid var(--line)", color: "var(--text)", background: "transparent" }}>Download / Print as PDF</button>;
}
