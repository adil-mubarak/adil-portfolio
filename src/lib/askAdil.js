import { localAnswer } from "./localAnswer";

/**
 * Sends the conversation to /api/chat. If the live assistant is not available
 * (not deployed, no key, network error) it answers from the built-in profile
 * and flags the reply so the UI can say so.
 */
export async function askAdil(history, signal) {
  const messages = history.map(({ role, content }) => ({ role, content }));
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages }),
      signal,
    });
    if (res.ok) {
      const data = await res.json();
      if (data.reply) return { content: data.reply, live: true };
    }
    if (res.status === 429 || res.status === 400) {
      const data = await res.json().catch(() => ({}));
      if (data.message) return { content: data.message, live: true, notice: true };
    }
  } catch (error) {
    if (error.name === "AbortError") throw error;
  }
  const last = [...history].reverse().find((m) => m.role === "user");
  return { content: localAnswer(last?.content || ""), live: false };
}
