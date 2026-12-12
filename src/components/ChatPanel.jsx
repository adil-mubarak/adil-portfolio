import React, { useEffect, useRef, useState } from "react";
import { useChat } from "../hooks/useChat";
import { SUGGESTIONS } from "../data/profile";

/** The conversation UI. Used inline in the hero and inside the floating dialog. */
export default function ChatPanel({ id = "chat", autoFocus = false, onClose }) {
  const { messages, busy, send, reset } = useChat();
  const [draft, setDraft] = useState("");
  const log = useRef(null);
  const input = useRef(null);
  const fresh = messages.length === 1;

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, busy]);

  useEffect(() => {
    if (autoFocus) input.current?.focus();
  }, [autoFocus]);

  const submit = (e) => {
    e.preventDefault();
    if (!draft.trim() || busy) return;
    send(draft);
    setDraft("");
  };

  const onKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) submit(e);
  };

  return (
    <section className="chat" aria-label="Ask about Adil">
      <header className="chat-head">
        <span className="chat-avatar" aria-hidden="true">AI</span>
        <div>
          <h2>Ask about Adil</h2>
          <p>An AI assistant that answers from this site</p>
        </div>
        <div className="chat-actions">
          {!fresh && <button type="button" className="chat-action" onClick={reset}>New chat</button>}
          {onClose && <button type="button" className="chat-action" onClick={onClose} aria-label="Close chat">Close</button>}
        </div>
      </header>

      <div className="chat-log" ref={log} tabIndex={0} role="log" aria-live="polite" aria-relevant="additions">
        {messages.map((m) => (
          <div key={m.id} className={`msg msg-${m.role}`}>
            <p>{m.content}</p>
            {m.role === "assistant" && m.live === false && (
              <small>Live AI is not connected right now, so this came from a fixed Q&A about Adil.</small>
            )}
          </div>
        ))}
        {busy && (
          <div className="msg msg-assistant msg-typing" aria-label="Assistant is typing">
            <span /><span /><span />
          </div>
        )}
      </div>

      {fresh && (
        <ul className="chat-suggest" aria-label="Suggested questions">
          {SUGGESTIONS.map((s) => (
            <li key={s}><button type="button" onClick={() => send(s)} disabled={busy}>{s}</button></li>
          ))}
        </ul>
      )}

      <form className="chat-form" onSubmit={submit}>
        <label className="sr-only" htmlFor={`${id}-input`}>Your question about Adil</label>
        <textarea
          id={`${id}-input`}
          ref={input}
          rows={1}
          maxLength={500}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={onKey}
          placeholder="Ask about his projects, skills or availability"
        />
        <button type="submit" disabled={busy || !draft.trim()}>Send</button>
      </form>
      <p className="chat-note">AI can make mistakes. For anything important, email Adil.</p>
    </section>
  );
}
