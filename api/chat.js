// Vercel serverless function: answers visitor questions about Adil through OpenRouter's
// free models. Needs OPENROUTER_API_KEY (a free OpenRouter account is enough). Without it
// the endpoint answers 503 and the site falls back to its built-in Q&A.
import { buildSystemPrompt, EMAIL } from "../src/data/profile.js";

const BASE = process.env.OPENROUTER_BASE_URL || "https://openrouter.ai/api/v1";
// "openrouter/free" picks whichever free model is available. The list after it is a fallback chain.
const PRIMARY = process.env.OPENROUTER_MODEL || "openrouter/free";
const FALLBACKS = (process.env.OPENROUTER_FALLBACKS || "google/gemma-4-31b-it:free,nvidia/nemotron-3.5-lightning:free")
  .split(",").map((s) => s.trim()).filter(Boolean);
const MAX_MESSAGES = 12;
const MAX_CHARS = 500;
const PER_MINUTE = 6;
const PER_HOUR = 30;

const hits = new Map(); // ip -> timestamps (best effort: each serverless instance keeps its own)

function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 3_600_000);
  if (list.filter((t) => now - t < 60_000).length >= PER_MINUTE || list.length >= PER_HOUR) {
    hits.set(ip, list);
    return true;
  }
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return false;
}

function allowedOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  const extra = (process.env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
  try {
    const host = new URL(origin).host;
    return host === req.headers.host || extra.includes(origin) || /^localhost(:\d+)?$/.test(host);
  } catch {
    return false;
  }
}

function clean(messages) {
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > MAX_MESSAGES) return null;
  const out = [];
  for (const m of messages) {
    if (!m || (m.role !== "user" && m.role !== "assistant") || typeof m.content !== "string") return null;
    const text = m.content.trim().slice(0, MAX_CHARS);
    if (!text) return null;
    out.push({ role: m.role, content: text });
  }
  while (out.length && out[0].role !== "user") out.shift();
  if (!out.length || out[out.length - 1].role !== "user") return null;
  return out;
}

async function callOpenRouter(messages, signal, only) {
  const body = { model: only || PRIMARY, max_tokens: 1200, temperature: 0.2, messages };
  if (!only && FALLBACKS.length) body.models = [PRIMARY, ...FALLBACKS];
  return fetch(`${BASE}/chat/completions`, {
    method: "POST",
    signal,
    headers: {
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
      "X-Title": "Adil Mubarak portfolio",
    },
    body: JSON.stringify(body),
  });
}

// Some free models reject a system role; fold the instructions into the first question then.
function foldSystem(system, messages) {
  const [first, ...rest] = messages;
  return [{ role: "user", content: `${system}\n\n---\nVisitor question:\n${first.content}` }, ...rest];
}

function extract(data) {
  const text = data?.choices?.[0]?.message?.content;
  if (typeof text !== "string") return "";
  return text.replace(/<think>[\s\S]*?<\/think>/gi, "").trim();
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "method_not_allowed" });
  }
  if (!allowedOrigin(req)) return res.status(403).json({ error: "forbidden" });
  if (!process.env.OPENROUTER_API_KEY) return res.status(503).json({ error: "not_configured" });

  const ip = String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "unknown").split(",")[0].trim();
  if (limited(ip)) {
    return res.status(429).json({ error: "rate_limited", message: "That's a lot of questions at once. Please wait a minute and try again." });
  }

  const body = typeof req.body === "string" ? safeParse(req.body) : req.body;
  const messages = clean(body?.messages);
  if (!messages) return res.status(400).json({ error: "bad_request", message: `Send up to ${MAX_MESSAGES} short messages, ending with your question.` });

  const system = buildSystemPrompt();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25_000);
  try {
    let folded = false;
    let r = await callOpenRouter([{ role: "system", content: system }, ...messages], controller.signal);
    if (r.status === 400) {
      folded = true;
      r = await callOpenRouter(foldSystem(system, messages), controller.signal);
    }

    if (r.status === 401 || r.status === 403) return res.status(503).json({ error: "not_configured" });
    if (r.status === 429) return res.status(429).json({ error: "rate_limited", message: "The free AI models are busy right now. Please try again in a minute." });
    if (!r.ok) return res.status(502).json({ error: "upstream", message: "The assistant could not answer just now." });

    let reply = extract(await r.json());
    // Reasoning models sometimes spend the whole budget thinking and return nothing: try each fallback once.
    for (const model of FALLBACKS) {
      if (reply) break;
      const again = await callOpenRouter(folded ? foldSystem(system, messages) : [{ role: "system", content: system }, ...messages], controller.signal, model);
      if (again.ok) reply = extract(await again.json());
    }
    if (!reply) return res.status(502).json({ error: "empty_reply" });
    return res.status(200).json({ reply: reply.slice(0, 2000) });
  } catch {
    return res.status(502).json({ error: "upstream", message: "The assistant could not answer just now." });
  } finally {
    clearTimeout(timer);
  }
}

function safeParse(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
