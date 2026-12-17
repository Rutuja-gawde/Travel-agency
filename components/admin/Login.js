"use client";
import { useState } from "react";
import { supabase } from "../../lib/supabase";

export default function Login() {
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function go(e) {
    e.preventDefault();
    setBusy(true); setErr("");
    const d = Object.fromEntries(new FormData(e.target));
    const { error } = await supabase.auth.signInWithPassword({ email: d.email, password: d.password });
    if (error) setErr("Wrong email or password.");
    setBusy(false);
  }

  return (
    <form className="form" onSubmit={go} style={{ maxWidth: 420, margin: "0 auto" }}>
      <h3>Admin login</h3>
      <label>Email<input name="email" type="email" required autoComplete="username" /></label>
      <label>Password<input name="password" type="password" required autoComplete="current-password" /></label>
      {err && <p style={{ color: "#d33" }}>{err}</p>}
      <button className="btn btn-y" disabled={busy}>{busy ? "Signing in..." : "Sign in"}</button>
    </form>
  );
}
