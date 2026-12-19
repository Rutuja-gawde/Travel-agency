"use client";
import { useEffect, useRef, useState } from "react";
import { SITE, waLink } from "../lib/site";
import Icon from "./Icon";

const HELLO = "Hi! 👋 I'm the Vaidahi Tours assistant. Ask me about booking, our vehicle or packages.";
const CHIPS = ["How do I book a trip?", "Which vehicle do you have?", "What packages are available?"];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState([{ role: "assistant", content: HELLO }]);
  const end = useRef(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, open]);

  async function send(text) {
    const t = text.trim();
    if (!t || busy) return;
    const next = [...msgs, { role: "user", content: t }];
    setMsgs(next); setInput(""); setBusy(true);
    try {
      const res = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: next.slice(1) }) });
      const out = await res.json();
      setMsgs([...next, { role: "assistant", content: out.reply || "Sorry, something went wrong." }]);
    } catch {
      setMsgs([...next, { role: "assistant", content: `Network problem. Please WhatsApp us on ${SITE.phone}.` }]);
    }
    setBusy(false);
  }

  return (
    <>
      {open && (
        <div className="chat" role="dialog" aria-label="Chat assistant">
          <div className="chat-h"><b>Vaidahi Assistant</b><button onClick={() => setOpen(false)} aria-label="Close chat">✕</button></div>
          <div className="chat-b">
            {msgs.map((m, i) => <div key={i} className={"msg " + m.role}>{m.content}</div>)}
            {msgs.length === 1 && <div className="chips">{CHIPS.map((c) => <button key={c} onClick={() => send(c)}>{c}</button>)}</div>}
            {busy && <div className="msg assistant">…</div>}
            <div ref={end} />
          </div>
          <form className="chat-f" onSubmit={(e) => { e.preventDefault(); send(input); }}>
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type your question" maxLength={500} aria-label="Your question" />
            <button disabled={busy}>Send</button>
          </form>
          <p className="chat-n">Automated assistant. The owner confirms all bookings and prices. Please do not share personal details here. <a href={waLink()} target="_blank" rel="noopener noreferrer">WhatsApp us</a></p>
        </div>
      )}
      <button className="chat-fab" onClick={() => setOpen(!open)} aria-label="Open chat">{open ? "✕" : <Icon name="chat" size={26} />}</button>
    </>
  );
}
