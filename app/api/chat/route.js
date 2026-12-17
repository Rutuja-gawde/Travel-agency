import { NextResponse } from "next/server";
import { getPackages } from "../../../lib/packages";
import { buildSystemPrompt } from "../../../lib/knowledge";
import { faqAnswer } from "../../../lib/faq";

export const dynamic = "force-dynamic";

const hits = new Map(); // simple per-visitor rate limit (best effort)
function limited(ip) {
  const now = Date.now();
  const a = (hits.get(ip) || []).filter((t) => now - t < 60000);
  a.push(now); hits.set(ip, a);
  if (hits.size > 5000) hits.clear();
  return a.length > 8; // max 8 messages per minute per visitor
}

async function askGemini(key, system, msgs) {
  const model = process.env.GEMINI_MODEL || "gemini-3.1-flash-lite";
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: msgs.map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })),
      generationConfig: { maxOutputTokens: 400, temperature: 0.4 },
    }),
  });
  if (!res.ok) return null;
  const d = await res.json();
  return (d.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("").trim();
}

async function askClaude(key, system, msgs) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model: process.env.CHAT_MODEL || "claude-haiku-5-5", max_tokens: 400, system, messages: msgs }),
  });
  if (!res.ok) return null;
  const d = await res.json();
  return (d.content || []).filter((c) => c.type === "text").map((c) => c.text).join("\n").trim();
}

const cache = new Map(); // remembers answers to repeated first questions (saves free quota)

export async function POST(req) {
  const gKey = process.env.GEMINI_API_KEY, aKey = process.env.ANTHROPIC_API_KEY;
  const ip = (req.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  if (limited(ip)) return NextResponse.json({ reply: "You are sending messages too fast. Please wait a minute." }, { status: 429 });

  let body;
  try { body = await req.json(); } catch { return NextResponse.json({ reply: "Invalid request." }, { status: 400 }); }
  const msgs = (Array.isArray(body.messages) ? body.messages : []).slice(-10)
    .map((m) => ({ role: m.role === "assistant" ? "assistant" : "user", content: String(m.content || "").slice(0, 500) }))
    .filter((m) => m.content.trim());
  while (msgs.length && msgs[0].role !== "user") msgs.shift();
  if (!msgs.length || msgs[msgs.length - 1].role !== "user") return NextResponse.json({ reply: "Please type a question." }, { status: 400 });

  const last = msgs[msgs.length - 1].content;
  if (!gKey && !aKey) return NextResponse.json({ reply: faqAnswer(last) }); // works even without any AI key

  const ck = msgs.length === 1 ? last.toLowerCase().replace(/\s+/g, " ").trim() : null;
  if (ck && cache.has(ck) && Date.now() - cache.get(ck).at < 30 * 60 * 1000) return NextResponse.json({ reply: cache.get(ck).reply });

  let reply = null;
  try {
    const system = buildSystemPrompt(await getPackages());
    reply = gKey ? await askGemini(gKey, system, msgs) : await askClaude(aKey, system, msgs);
  } catch {}
  if (!reply) return NextResponse.json({ reply: faqAnswer(last) }); // free quota used up or service down
  if (ck) { if (cache.size > 200) cache.clear(); cache.set(ck, { reply, at: Date.now() }); }
  return NextResponse.json({ reply });
}
