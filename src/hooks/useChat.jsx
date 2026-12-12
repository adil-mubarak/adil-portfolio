import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { askAdil } from "../lib/askAdil";
import { GREETING } from "../data/profile";

const ChatContext = createContext(null);
const greeting = { id: "greeting", role: "assistant", content: GREETING, local: true };
let counter = 0;

export function ChatProvider({ children }) {
  const [messages, setMessages] = useState([greeting]);
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(false);
  const abort = useRef(null);
  const history = useRef([]);

  const send = useCallback(async (text) => {
    const question = text.trim().slice(0, 500);
    if (!question || busy) return;
    const userMsg = { id: `u${++counter}`, role: "user", content: question };
    history.current = [...history.current, { role: "user", content: question }].slice(-10);
    setMessages((m) => [...m, userMsg]);
    setBusy(true);
    abort.current = new AbortController();
    try {
      const reply = await askAdil(history.current, abort.current.signal);
      history.current = [...history.current, { role: "assistant", content: reply.content }];
      setMessages((m) => [...m, { id: `a${++counter}`, role: "assistant", ...reply }]);
    } catch {
      /* aborted */
    } finally {
      setBusy(false);
    }
  }, [busy]);

  const reset = useCallback(() => {
    abort.current?.abort();
    history.current = [];
    setMessages([greeting]);
    setBusy(false);
  }, []);

  const openAsk = useCallback(() => setOpen(true), []);

  /** Opens the chat and asks a question straight away. */
  const askAbout = useCallback((question) => {
    setOpen(true);
    send(question);
  }, [send]);

  const value = useMemo(() => ({ messages, busy, send, reset, open, setOpen, openAsk, askAbout }), [messages, busy, send, reset, open, openAsk, askAbout]);
  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export const useChat = () => useContext(ChatContext);
